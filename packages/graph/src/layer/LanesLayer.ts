/**
 * `LanesLayer` — a `WorldLayer` that paints one titled **band** per lane behind
 * a `GraphLayer`'s nodes: the columns of a swimlane diagram, read left to right.
 *
 * Which lane a node sits in is data: {@link LanesLayerOptions.laneBy} names a
 * dotted path on the record (`'data.lane'`), and the value there is a
 * {@link Lane.key}. A node whose value names no lane is left out of every band.
 * The layer never places a node — pair it with a layout that keeps each lane's
 * nodes in one column (`ElkLayout`'s `partition` over the same field).
 *
 * | Band | Spans |
 * |---|---|
 * | across | its nodes' horizontal extent; neighbouring bands meet halfway between their nodes, so they tile with no gap and no overlap |
 * | down | the whole graph's vertical extent plus a header, so every band is the same height and every title sits on one line |
 * | an empty lane | the gap the layout left between its neighbours, or {@link LanesLayerOptions.emptyWidth} before the first or after the last filled lane, so its title still shows |
 *
 * Every other band carries the wash ({@link LanesLayerOptions.fillAlpha}), so
 * neighbours read apart without a rule between them.
 *
 * **Cost.** Each frame the layer compares the graph store's `version` with the
 * last one it painted; unchanged, it does nothing. Changed — data landing, a
 * layout run, a drag — it reads every node's position once and republishes only
 * a band whose rectangle moved by more than half a pixel.
 *
 * Passive scenery: not hittable, never data (export, counts, undo). Add it
 * **below** the graph layer (`zIndex` under the graph's) so nodes paint on top.
 *
 * ```ts
 * canvas.layers.add(
 *   new LanesLayer({
 *     id: 'lanes',
 *     zIndex: -1,
 *     options: {
 *       graphLayerId: 'graph',
 *       laneBy: 'data.lane',
 *       lanes: [{ key: 'source', title: 'SOURCES' }, { key: 'sink', title: 'SINKS' }],
 *     },
 *   }),
 * );
 * ```
 */

import { SpecProjector, WorldLayer } from '@invana/canvas';
import type { BaseShapeSpec, CanvasContext, CompositeSpec, LayerOptions, RectSpec, SpecStore } from '@invana/canvas';

import { GraphLayer } from './GraphLayer';
import { resolvePath } from '../template/bindings';

/** One lane: the value a node's {@link LanesLayerOptions.laneBy} field holds, and its title. */
export interface Lane {
  readonly key: string;
  readonly title: string;
}

/** Constructor options for {@link LanesLayer}. All but `graphLayerId` change live through `setOptions`. */
export interface LanesLayerOptions {
  /** The `GraphLayer` whose nodes the lanes hold. */
  readonly graphLayerId: string;
  /** The lanes, left to right. */
  readonly lanes: readonly Lane[];
  /** Dotted path on a node to its lane's {@link Lane.key} — `'data.lane'`, `'type'`. */
  readonly laneBy: string;
  /** Space between the outermost nodes and the bands' outer edges. Default `32`. */
  readonly padding?: number;
  /** Height of the title strip above the nodes. Default `36`. */
  readonly headerHeight?: number;
  /** Width of an empty lane before the first or after the last filled one. Default `160`. */
  readonly emptyWidth?: number;
  /** Wash and title colour, `0xRRGGBB`. Default `0x8a8f98`. */
  readonly color?: number;
  /** Wash alpha on every other band. Default `0.05`. */
  readonly fillAlpha?: number;
}

interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

const FONT_SIZE = 11;
/** Rough title width per character, for the header box. */
const CHAR_W = 7;
const DEFAULT_COLOR = 0x8a8f98;

export class LanesLayer extends WorldLayer<LanesLayerOptions> {
  override readonly kind = 'lanes-layer';
  private readonly graphLayerId: string;
  private opts: LanesLayerOptions;
  private specs: SpecStore<BaseShapeSpec> | null = null;
  private projector: SpecProjector<BaseShapeSpec> | null = null;
  /** The rectangle each band was last painted at, by lane key. */
  private painted = new Map<string, Box>();
  /** Store version last painted; `-1` forces the next frame to paint. */
  private seen = -1;
  private seenStore: object | null = null;
  /** The zoom tier the titles were last rastered at. */
  private labelTier = 0;

  constructor(opts: LayerOptions<LanesLayerOptions>) {
    // Bands span the whole graph, so culling against a node AABB would clip them.
    super({ ...opts, cullable: opts.cullable ?? false, hittable: opts.hittable ?? false });
    this.graphLayerId = opts.options.graphLayerId;
    this.opts = { ...opts.options, lanes: [...opts.options.lanes] };
  }

  protected createState(): object {
    return {};
  }

  protected override onMount(ctx: CanvasContext): void {
    this.specs = ctx.store.specsFor<BaseShapeSpec>(this.id);
    this.projector = new SpecProjector(this.specs, this.surface.primitives);
    this.seen = -1;
  }

  protected override onUnmount(): void {
    this.labelTier = 0;
    this.projector?.destroy();
    this.projector = null;
    this.specs?.clear();
    this.specs = null;
    this.painted.clear();
  }

  /** Passive: a click falls through to the graph. */
  hitTest(): null {
    return null;
  }

  /** Change any option but `graphLayerId`; the bands repaint on the next frame. */
  setOptions(patch: Partial<Omit<LanesLayerOptions, 'graphLayerId'>>): void {
    this.opts = { ...this.opts, ...patch, graphLayerId: this.graphLayerId };
    const keep = new Set(this.opts.lanes.map((l) => l.key));
    for (const key of [...this.painted.keys()]) if (!keep.has(key)) this.retire(key);
    // A changed title, colour or padding repaints even at the same place.
    this.painted.clear();
    this.seen = -1;
  }

  /** The options as last set. */
  getOptions(): LanesLayerOptions {
    return this.opts;
  }

  /** A lane's band in world space as last painted. */
  laneBounds(key: string): { x: number; y: number; width: number; height: number } | null {
    const b = this.painted.get(key);
    return b ? { x: b.x, y: b.y, width: b.w, height: b.h } : null;
  }

  /** Called by the canvas every frame, after the data flush. */
  tickAnimations(dt: number): void {
    this.surface.primitives.tickAnimations?.(dt);
    if (this.opts.lanes.length === 0) return;
    this.crispLabels();
    // Looked up each frame: a host that replaces its graph layer is followed.
    const graph = this.ctx?.layers.get<GraphLayer>(this.graphLayerId);
    if (!(graph instanceof GraphLayer)) return;
    const version = graph.store.version;
    if (version === this.seen && graph.store === this.seenStore) return;
    this.seen = version;
    this.seenStore = graph.store;
    const bands = this.bands(graph);
    if (!bands) {
      for (const key of [...this.painted.keys()]) this.retire(key);
      return;
    }
    this.opts.lanes.forEach((lane, i) => this.paint(lane, i, bands.get(lane.key)!));
  }

  /** Re-raster the titles when the zoom crosses a tier (DPR × 1, 2, 4, 8). */
  private crispLabels(): void {
    const scale = this.ctx?.camera.scale ?? 1;
    const tier = Math.min(8, 2 ** Math.max(0, Math.ceil(Math.log2(scale))));
    if (tier === this.labelTier) return;
    this.labelTier = tier;
    const dpr = typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1;
    this.surface.primitives.setLabelsResolution(dpr * tier);
  }

  /** Every lane's band, or `null` when no visible node sits in any lane. */
  private bands(graph: GraphLayer): Map<string, Box> | null {
    const { lanes, laneBy } = this.opts;
    const pad = this.opts.padding ?? 32;
    const head = this.opts.headerHeight ?? 36;
    const empty = this.opts.emptyWidth ?? 160;
    const index = new Map(lanes.map((l, i) => [l.key, i]));
    const spans: ({ x0: number; x1: number } | null)[] = lanes.map(() => null);
    let y0 = Infinity;
    let y1 = -Infinity;
    for (const n of graph.store.nodes()) {
      if (n.hidden || graph.collapsedAncestor(n.id) !== undefined) continue;
      const value = resolvePath(n, laneBy);
      const i = value === undefined || value === null ? undefined : index.get(String(value));
      const p = i === undefined ? undefined : graph.store.getPosition(n.id);
      if (i === undefined || !p) continue;
      const w = n.boundingBox?.width ?? 20;
      const h = n.boundingBox?.height ?? 20;
      const span = (spans[i] ??= { x0: Infinity, x1: -Infinity });
      span.x0 = Math.min(span.x0, p.x - w / 2);
      span.x1 = Math.max(span.x1, p.x + w / 2);
      y0 = Math.min(y0, p.y - h / 2);
      y1 = Math.max(y1, p.y + h / 2);
    }
    if (y0 === Infinity) return null;

    // An empty lane between two filled ones shares the gap the layout left
    // between them; one before the first or after the last takes `emptyWidth`.
    const filled: { x0: number; x1: number }[] = [];
    for (let i = 0; i < spans.length; ) {
      const span = spans[i];
      if (span) {
        filled.push(span);
        i++;
        continue;
      }
      let end = i;
      while (end < spans.length && !spans[end]) end++;
      const run = end - i;
      const before = filled[filled.length - 1];
      const after = spans[end];
      const from = before ? before.x1 + pad : after!.x0 - pad - run * empty;
      const to = before && after ? after.x0 - pad : from + run * empty;
      const step = (to - from) / run;
      for (let k = 0; k < run; k++) filled.push({ x0: from + k * step + pad / 2, x1: from + (k + 1) * step - pad / 2 });
      i = end;
    }

    const top = y0 - pad - head;
    const height = y1 + pad - top;
    const out = new Map<string, Box>();
    filled.forEach((s, i) => {
      const prev = filled[i - 1];
      const next = filled[i + 1];
      const left = prev ? (prev.x1 + s.x0) / 2 : s.x0 - pad;
      const right = next ? (s.x1 + next.x0) / 2 : s.x1 + pad;
      out.set(lanes[i]!.key, { x: left, y: top, w: right - left, h: height });
    });
    return out;
  }

  private paint(lane: Lane, i: number, next: Box): void {
    const prev = this.painted.get(lane.key);
    if (prev && near(prev, next)) return;
    this.painted.set(lane.key, next);
    const specs = this.specs!;
    const color = this.opts.color ?? DEFAULT_COLOR;
    const head = this.opts.headerHeight ?? 36;
    const bodyId = `${this.id}:band:${lane.key}`;
    const titleId = `${this.id}:title:${lane.key}`;
    const body: RectSpec = {
      kind: 'rect',
      x: next.x,
      y: next.y,
      width: next.w,
      height: next.h,
      fill: [{ kind: 'solid', color, alpha: i % 2 === 0 ? (this.opts.fillAlpha ?? 0.05) : 0 }],
    };
    specs.set(bodyId, body);
    this.projector?.project(bodyId);
    const title: CompositeSpec = {
      kind: 'composite',
      x: next.x,
      y: next.y,
      width: Math.max(40, 24 + lane.title.length * CHAR_W),
      height: head,
      parts: [{ part: 'label', x: 16, y: head / 2, vAnchor: 'middle', text: lane.title, fontSize: FONT_SIZE, fontWeight: 600, fill: color }],
    };
    specs.set(titleId, title);
    this.projector?.project(titleId);
  }

  private retire(key: string): void {
    this.painted.delete(key);
    for (const sid of [`${this.id}:band:${key}`, `${this.id}:title:${key}`]) {
      if (!this.specs?.get(sid)) continue;
      this.specs.delete(sid);
      this.projector?.unproject(sid);
    }
  }
}

function near(a: Box, b: Box): boolean {
  return Math.abs(a.x - b.x) <= 0.5 && Math.abs(a.y - b.y) <= 0.5 && Math.abs(a.w - b.w) <= 0.5 && Math.abs(a.h - b.h) <= 0.5;
}
