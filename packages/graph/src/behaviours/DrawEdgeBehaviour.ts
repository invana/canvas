/**
 * `DrawEdgeBehaviour` — drag from a source node to a target node to create an
 * edge, with a dashed rubber-band preview that follows the cursor.
 *
 * Layer-scoped; mutates the store directly (like `DragNodeBehaviour`) and fires
 * an `onEdgeCreate` callback. A `createEdge` factory shapes the edge (id, style,
 * data) or vetoes by returning `null` (e.g. to reject duplicates).
 *
 * The preview is a **transient renderer connector** routed from the source
 * shape to a free `{ kind: 'point' }` endpoint updated on every pointermove —
 * no "cursor node", so hit-testing for the drop target is unaffected. The
 * target node under the cursor is found with `renderer.hitTest(...)`.
 *
 * Pointer-capture + `clientToScreen` lifecycle mirrors `DragNodeBehaviour`.
 *
 * Default `enabled: false`. Don't run this and `DragNodeBehaviour` enabled at
 * the same time — both start on `shape:pointerdown`. Enable it with
 * `modes: ['connect']` (and `DragNodeBehaviour` with `modes: ['select']`) so the
 * modeller tool picks exactly one.
 *
 * **Drag feedback** (all optional, none by default):
 *
 * | Option | While dragging |
 * |---|---|
 * | `sourceState` / `targetState` | a node state on the source, and on the valid target under the cursor (an outline) |
 * | `canDrop` | targets it refuses are no drop, and wear `dimState` (default `dimmed`) for the whole drag; a group frame holding members is never dimmed |
 * | `draftLabel` | a pill at the line's middle naming what the drop makes (`≡ tag = code`) |
 * | `describeDrop` | a tooltip by the cursor saying what releasing does |
 *
 * All of it is transient renderer state (the line and its pill are a
 * renderer-only connector and its label, the tooltip a renderer-only shape on
 * top of every node; states go through `store.internal`), so none of it
 * reaches history or an export.
 *
 * **Pending.** {@link DrawEdgeBehaviour.setPending} keeps a dashed line — with
 * its pill — between two nodes after the drop, both ends in their states, until
 * cleared: the line a host's form is about while it is open.
 */

import { Behaviour, type BehaviourOptions, type CanvasContext } from '@invana/canvas';
import type { BaseConnectorSpec, BaseShapeSpec } from '@invana/canvas';

import type { ConnectorLabelStyle } from '@invana/canvas';

import { GraphLayer } from '../layer/GraphLayer';
import { UNKNOWN_TYPE } from '../store';
import type {
  GraphEdge,
} from '../store/types';

/** Constructor options for `DrawEdgeBehaviour`. */
export interface DrawEdgeBehaviourOptions extends BehaviourOptions {
  /** Required — the `GraphLayer` id this behaviour draws edges in. */
  targetLayerId: string;

  /**
   * Allow releasing on the *source* node to create a self-loop. Default
   * `false` (releasing on the source cancels). When `true`, the default
   * `createEdge` factory styles a self-loop as `pathType: 'loop-curve'` with
   * `sourceAnchor`/`targetAnchor` set to `'center'` (a loop needs center
   * anchors — `'boundary'` collapses it onto a single silhouette point).
   */
  allowSelfLoop?: boolean;

  /**
   * Build the edge to insert from the endpoints. Return `null` to veto (e.g.
   * a duplicate or disallowed pair). Default: `{ id: <generated>, source, target }`,
   * or a loop-styled edge when `source === target` (see {@link allowSelfLoop}).
   */
  createEdge?: (source: string, target: string) => GraphEdge | null;

  /** Fired after an edge is added to the store. */
  onEdgeCreate?: (edge: GraphEdge) => void;

  /**
   * Rubber-band preview stroke. Defaults to a dashed light-blue line.
   * `colorRole` takes the colour from the layer's theme palette (`'accent'`)
   * and wins over `color`; the pill and the tooltip's border wear it too.
   */
  draftStyle?: Partial<{ color: number; colorRole: string; width: number; alpha: number; dash: [number, number] }>;

  /**
   * The pill on the line, at its middle, while the cursor is over a valid
   * target — what releasing makes (`≡ tag = code`, `POSTED →`). `null`: no pill.
   * Also labels a {@link DrawEdgeBehaviour.setPending} line that names none.
   */
  draftLabel?: (source: string, target: string) => string | null;

  /**
   * The tooltip by the cursor while it is over a valid target — what releasing
   * does: a sentence, or a bold title over one. `null`: no tooltip.
   */
  describeDrop?: (source: string, target: string) => string | DrawEdgeDropDescription | null;

  /** A node state the source wears while the line is drawn (and while it is pending). */
  sourceState?: string;

  /** A node state the valid target under the cursor wears (and a pending line's target). */
  targetState?: string;

  /**
   * Whether `target` takes a drop from `source`. A refused target is no drop
   * (releasing on it cancels) and wears {@link dimState} for the whole drag.
   * Left out, every node but the source (unless {@link allowSelfLoop}) takes one.
   */
  canDrop?: (source: string, target: string) => boolean;

  /** The state refused targets wear while a line is drawn (with {@link canDrop}). Default `'dimmed'`; `null` dims none. */
  dimState?: string | null;
}

/** A drop described in two parts: a bold title (what is under the cursor) over a sentence. */
export interface DrawEdgeDropDescription {
  title?: string;
  text: string;
}

/** A line kept between two nodes after a drop (see {@link DrawEdgeBehaviour.setPending}). */
export interface DrawEdgePending {
  source: string;
  target: string;
  /** The pill's text; left out, `draftLabel(source, target)`; `null`: no pill. */
  label?: string | null;
}

/** Renderer id of the transient preview connector — never a real edge id. */
const DRAFT_ID = '__draw_edge__';
/** Renderer id of the drop tooltip — a transient shape over every node. */
const TIP_ID = '__draw_edge_tip__';
/** Renderer id of the line kept after a drop while the host's form is open. */
const PENDING_ID = '__draw_edge_pending__';
/** Exclude the preview from hit-testing so it can't mask the drop target. */
const DRAFT_EXCLUDE: ReadonlySet<string> = new Set([DRAFT_ID, PENDING_ID, TIP_ID]);
/** Decoration slot of the pill on the transient connectors. */
const PILL_SLOT = 'label';
/** Screen px from the cursor to the tooltip's top-left corner. */
const TIP_GAP = 16;

let drawEdgeSeq = 0;

export class DrawEdgeBehaviour extends Behaviour<DrawEdgeBehaviourOptions> {
  override readonly kind = 'draw-edge';
  private layer: GraphLayer | null = null;
  private ctxRef: CanvasContext | null = null;
  private canvasEl: HTMLCanvasElement | null = null;

  // All live-read from `_options` (consumed at draw-time) so `setOptions`
  // applies. `makeEdge` falls back to the built-in id / self-loop factory.
  private get allowSelfLoop(): boolean { return this._options.allowSelfLoop ?? false; }
  private get onEdgeCreate(): ((edge: GraphEdge) => void) | undefined {
    return this._options.onEdgeCreate;
  }
  private get makeEdge(): (source: string, target: string) => GraphEdge | null {
    return (
      this._options.createEdge ??
      ((source, target) => {
        const id = `e-${Date.now().toString(36)}-${(drawEdgeSeq++).toString(36)}`;
        // No domain knowledge here — supply `createEdge` for a real predicate.
        const type = UNKNOWN_TYPE;
        if (source === target) {
          // A loop needs center anchors — boundary anchors collapse it onto a
          // single silhouette point.
          return {
            id,
            type,
            source,
            target,
            style: {
              shape: { pathType: 'loop-curve', sourceAnchor: 'center', targetAnchor: 'center' },
            },
          };
        }
        return { id, type, source, target };
      })
    );
  }
  private get draft(): { color: number; width: number; alpha: number; dash: [number, number] } {
    const s = this._options.draftStyle;
    const themed = s?.colorRole !== undefined ? this.layer?.roleColor(s.colorRole) : undefined;
    return {
      color: themed ?? s?.color ?? 0x60a5fa,
      width: s?.width ?? 2,
      alpha: s?.alpha ?? 0.9,
      dash: s?.dash ?? [6, 4],
    };
  }

  private offShapeDown: (() => void) | null = null;
  private sourceId: string | null = null;
  private candidateTarget: string | null = null;
  private capturedPointerId: number | null = null;
  /** The line kept after a drop, if any. */
  private pending: DrawEdgePending | null = null;
  /** Unsubscribes the pending line's re-route on the layer's flushes. */
  private offPendingFlush: (() => void) | null = null;
  /** States this behaviour put on, `id → names`, so it removes only its own. */
  private readonly applied = new Map<string, Set<string>>();
  /** Nodes dimmed for this drag. */
  private dimmed: string[] = [];
  /** The cursor, in world units — where the tooltip hangs. */
  private cursor = { x: 0, y: 0 };

  constructor(opts: DrawEdgeBehaviourOptions) {
    super({ ...opts, shortcuts: opts.shortcuts ?? ['shape+drag'] });
  }

  // ─── Lifecycle ──────────────────────────────────────────────────────────

  protected override onRegister(ctx: CanvasContext): void {
    const layer = ctx.layers.get<GraphLayer>(this.targetLayerId!);
    if (!layer) {
      throw new Error(`DrawEdgeBehaviour "${this.id}": layer "${this.targetLayerId}" not found.`);
    }
    this.layer = layer;
    this.ctxRef = ctx;
    this.canvasEl = ctx.canvasElement ?? null;

    const renderer = layer.getRenderer();
    if (!renderer) {
      throw new Error(`DrawEdgeBehaviour "${this.id}": target layer is not mounted.`);
    }

    const onShapeDown = (e: {
      id: string;
      worldX: number;
      worldY: number;
      button: number;
      pointerId: number;
    }): void => {
      if (!this.isEnabled || e.button !== 0) return;
      this.capturedPointerId = e.pointerId;
      this.startDraw(e.id, e.worldX, e.worldY);
    };
    renderer.events.on('shape:pointerdown', onShapeDown);
    this.offShapeDown = () => renderer.events.off('shape:pointerdown', onShapeDown);
  }

  protected override onDestroy(): void {
    this.endDraw(false);
    this.setPending(null);
    this.offShapeDown?.();
    this.offShapeDown = null;
    this.layer = null;
    this.ctxRef = null;
    this.canvasEl = null;
  }

  protected override onDisable(): void {
    if (this.sourceId !== null) this.endDraw(false);
  }

  // ─── Pending ──────────────────────────────────────────────────────────────

  /**
   * Keep a dashed line from `pending.source` to `pending.target` — with its
   * pill, both ends in `sourceState` / `targetState` — until `null` clears it:
   * the drop a host's form is still about. Replaces any line kept before. Not
   * gated by `enabled` / `modes`: the form may outlive the tool. A missing end
   * draws nothing.
   */
  setPending(pending: DrawEdgePending | null): void {
    const renderer = this.layer?.getRenderer();
    const prev = this.pending;
    if (prev) {
      if (renderer?.hasConnector(PENDING_ID)) renderer.removeConnector(PENDING_ID);
      if (this.sourceId === null || prev.source !== this.sourceId) this.unmark(prev.source, this._options.sourceState);
      if (prev.target !== this.candidateTarget) this.unmark(prev.target, this._options.targetState);
    }
    this.pending = null;
    if (!pending) {
      this.offPendingFlush?.();
      this.offPendingFlush = null;
    }
    if (!pending || !renderer || !this.layer) return;
    if (!renderer.hasShape(pending.source) || !renderer.hasShape(pending.target)) return;
    this.pending = pending;
    // A renderer-only line is not re-routed by the layer: follow its ends
    // through every flush (a layout run, a drag).
    if (!this.offPendingFlush) {
      const layer = this.layer;
      this.offPendingFlush = layer.events.on('data:changed', () => {
        const r = layer.getRenderer();
        if (r?.hasConnector(PENDING_ID)) r.updateConnector(PENDING_ID, {});
      });
    }
    renderer.addConnector(PENDING_ID, {
      kind: 'connector',
      source: { kind: 'shape', shapeId: pending.source },
      target: { kind: 'shape', shapeId: pending.target },
      router: 'straight',
      stroke: this.draftStroke(),
      zIndex: 10_000,
    } as BaseConnectorSpec);
    const label = pending.label !== undefined ? pending.label : (this._options.draftLabel?.(pending.source, pending.target) ?? null);
    this.setPill(PENDING_ID, label);
    this.mark(pending.source, this._options.sourceState);
    this.mark(pending.target, this._options.targetState);
  }

  /** The line kept after a drop, or `null`. */
  getPending(): DrawEdgePending | null {
    return this.pending;
  }

  // ─── States ───────────────────────────────────────────────────────────────

  /**
   * Put `state` on node `id`, held as this behaviour's own (owner = its id), so
   * taking it off never clears the same state another writer holds (a filter's
   * or a focus's `dimmed`).
   */
  private mark(id: string, state: string | null | undefined): void {
    const store = this.layer?.store;
    if (!state || !store?.getNode(id)) return;
    store.internal.setNodeState(id, state, true, { owner: this.id });
    let names = this.applied.get(id);
    if (!names) this.applied.set(id, (names = new Set()));
    names.add(state);
  }

  /** Take `state` off node `id` if this behaviour put it on. */
  private unmark(id: string, state: string | null | undefined): void {
    const names = state ? this.applied.get(id) : undefined;
    if (!state || !names?.has(state)) return;
    names.delete(state);
    if (names.size === 0) this.applied.delete(id);
    if (this.layer?.store.getNode(id)) this.layer.store.internal.setNodeState(id, state, false, { owner: this.id });
  }

  /** Whether `target` takes a drop from `source` now. */
  private accepts(source: string, target: string): boolean {
    if (target === source && !this.allowSelfLoop) return false;
    return this._options.canDrop?.(source, target) ?? true;
  }

  // ─── Pill + tooltip ───────────────────────────────────────────────────────

  private draftStroke(): BaseConnectorSpec['stroke'] {
    return { color: this.draft.color, width: this.draft.width, alpha: this.draft.alpha, dashArray: this.draft.dash };
  }

  /**
   * World units per screen px for transient chrome: zoomed out it keeps its
   * screen size; zoomed in it keeps its world size (text drawn smaller than
   * its world size and scaled up by the camera would blur).
   */
  private perPx(): number {
    const zoom = this.ctxRef?.camera.scale ?? 1;
    return zoom > 0 && zoom < 1 ? 1 / zoom : 1;
  }

  /** The pill on connector `id` at its middle, or none. */
  private setPill(id: string, text: string | null): void {
    const renderer = this.layer?.getRenderer();
    if (!renderer?.hasConnector(id)) return;
    if (!text) {
      renderer.setDecoration(id, PILL_SLOT, null);
      return;
    }
    const k = this.perPx();
    const style: ConnectorLabelStyle = {
      content: {
        kind: 'text',
        text,
        fontSize: 11 * k,
        fontWeight: 700,
        fill: this.layer?.roleColor('surface') ?? 0xffffff,
      },
      background: { fill: this.draft.color, radius: 10 * k, padding: [2 * k, 8 * k] },
      placement: 'center',
      autoRotate: false,
      forceShow: true,
    };
    renderer.setDecoration(id, PILL_SLOT, { kind: 'label-connector', style });
  }

  /**
   * The tooltip by the cursor, or none: a transient renderer shape (a card —
   * an accent title over the sentence) on top of every node, since the cursor
   * is over the target it describes. Re-placed on every move by {@link placeTip}.
   */
  private setTip(description: string | DrawEdgeDropDescription | null): void {
    const renderer = this.layer?.getRenderer();
    if (!renderer) return;
    if (renderer.hasShape(TIP_ID)) renderer.removeShape(TIP_ID);
    const d = typeof description === 'string' ? { text: description } : description;
    if (!d || !d.text) return;
    const k = this.perPx();
    const pad = { x: 10 * k, y: 7 * k };
    const lineGap = 3 * k;
    const lines: { text: string; fontSize: number; fontWeight: number; fill: number }[] = [
      ...(d.title ? [{ text: d.title, fontSize: 12 * k, fontWeight: 600, fill: this.draft.color }] : []),
      { text: d.text, fontSize: 12 * k, fontWeight: 400, fill: this.layer?.roleColor('foreground') ?? 0xe5e7eb },
    ];
    const sizes = lines.map(
      (l) => renderer.measureLabel({ kind: 'text', text: l.text, fontSize: l.fontSize, fontWeight: l.fontWeight }) ?? { width: l.text.length * 6.5 * k, height: 16 * k },
    );
    const width = Math.max(...sizes.map((z) => z.width)) + pad.x * 2;
    const height = sizes.reduce((h, z) => h + z.height, 0) + lineGap * (lines.length - 1) + pad.y * 2;
    let y = pad.y;
    const parts = lines.map((l, i) => {
      const part = { part: 'label' as const, x: pad.x, y, text: l.text, fontSize: l.fontSize, fontWeight: l.fontWeight, fill: l.fill };
      y += sizes[i]!.height + lineGap;
      return part;
    });
    renderer.addShape(TIP_ID, {
      kind: 'composite',
      x: this.cursor.x + TIP_GAP * k,
      y: this.cursor.y + TIP_GAP * k,
      width,
      height,
      cornerRadius: 6 * k,
      fill: this.layer?.roleColor('cardBg') ?? 0x222425,
      stroke: { color: this.draft.color, width: k },
      parts,
      zIndex: 1_000_000,
    } as BaseShapeSpec);
  }

  /** Keep the tooltip `TIP_GAP` px below-right of the cursor. */
  private placeTip(): void {
    const renderer = this.layer?.getRenderer();
    if (!renderer?.hasShape(TIP_ID)) return;
    const k = this.perPx();
    renderer.moveShape(TIP_ID, this.cursor.x + TIP_GAP * k, this.cursor.y + TIP_GAP * k);
  }

  /** The cursor moved onto `next` (or off every target): swap the target state, the pill and the tooltip. */
  private retarget(next: string | null): void {
    const prev = this.candidateTarget;
    if (prev === next) return;
    const source = this.sourceId;
    this.candidateTarget = next;
    const keep = (id: string) => id === source || id === this.pending?.target;
    if (prev !== null && !keep(prev)) this.unmark(prev, this._options.targetState);
    if (next !== null && next !== source) this.mark(next, this._options.targetState);
    if (source === null) return;
    const { draftLabel, describeDrop } = this._options;
    if (draftLabel) this.setPill(DRAFT_ID, next !== null ? draftLabel(source, next) : null);
    if (describeDrop) this.setTip(next !== null ? describeDrop(source, next) : null);
  }

  // ─── Draw flow ────────────────────────────────────────────────────────────

  private startDraw(sourceId: string, worldX: number, worldY: number): void {
    const renderer = this.layer?.getRenderer();
    if (!renderer) return;

    // Take the pointer: stops the camera panning while drawing, and refuses if
    // another behaviour (a node drag, a resize) already owns this press — the
    // two must not run on the same gesture.
    if (!this.claimGesture()) return;

    this.sourceId = sourceId;
    this.candidateTarget = null;
    this.cursor = { x: worldX, y: worldY };

    const spec: BaseConnectorSpec = {
      kind: 'connector',
      source: { kind: 'shape', shapeId: sourceId },
      target: { kind: 'point', x: worldX, y: worldY },
      router: 'straight',
      stroke: this.draftStroke(),
      zIndex: 10_000,
    };
    renderer.addConnector(DRAFT_ID, spec);

    this.mark(sourceId, this._options.sourceState);
    // Refused targets dim for the whole drag. A group frame holding members is
    // left lit: the types it holds are judged one by one.
    const dim = this._options.dimState === undefined ? 'dimmed' : this._options.dimState;
    const canDrop = this._options.canDrop;
    this.dimmed = [];
    if (canDrop && dim && this.layer) {
      const store = this.layer.store;
      for (const node of store.nodes()) {
        if (node.id === sourceId || canDrop(sourceId, node.id)) continue;
        if (!store.childrenOf(node.id).next().done) continue;
        if (store.hasNodeState(node.id, dim)) continue;
        this.mark(node.id, dim);
        this.dimmed.push(node.id);
      }
    }

    window.addEventListener('pointermove', this.onWindowPointerMove);
    window.addEventListener('pointerup', this.onWindowPointerUp);
    window.addEventListener('pointercancel', this.onWindowPointerUp);

    if (this.canvasEl && this.capturedPointerId !== null) {
      try {
        this.canvasEl.setPointerCapture(this.capturedPointerId);
      } catch {
        // Pointer already released — endDraw handles the missing capture.
      }
    }
  }

  private endDraw(finalize: boolean): void {
    if (this.sourceId === null) return;
    const source = this.sourceId;
    const target = this.candidateTarget;
    this.sourceId = null;
    this.candidateTarget = null;

    window.removeEventListener('pointermove', this.onWindowPointerMove);
    window.removeEventListener('pointerup', this.onWindowPointerUp);
    window.removeEventListener('pointercancel', this.onWindowPointerUp);

    const renderer = this.layer?.getRenderer();
    if (renderer?.hasConnector(DRAFT_ID)) renderer.removeConnector(DRAFT_ID);
    if (renderer?.hasShape(TIP_ID)) renderer.removeShape(TIP_ID);

    // Hand back the states this drag put on — a pending line's ends keep theirs.
    const dim = this._options.dimState === undefined ? 'dimmed' : this._options.dimState;
    for (const id of this.dimmed) this.unmark(id, dim);
    this.dimmed = [];
    if (target !== null && target !== this.pending?.target && target !== this.pending?.source) {
      this.unmark(target, this._options.targetState);
    }
    if (source !== this.pending?.source) this.unmark(source, this._options.sourceState);

    if (this.canvasEl && this.capturedPointerId !== null) {
      try {
        this.canvasEl.releasePointerCapture(this.capturedPointerId);
      } catch {
        // Already released by the browser.
      }
    }
    this.capturedPointerId = null;
    // Hand the pointer back — camera panning resumes here.
    this.releaseGesture();

    // `candidateTarget` already enforced the self-loop rule, so a non-null
    // target is valid to connect (including target === source when allowed).
    if (finalize && target !== null && this.layer) {
      const edge = this.makeEdge(source, target);
      if (edge) {
        this.layer.store.addEdge(edge);
        // The *stored* record — see the note in `CreateNodeBehaviour`. The
        // fallback covers an edge parked awaiting a missing endpoint, which
        // can't happen here (both ends are picked from existing nodes) but
        // shouldn't silently drop the callback if that ever changes.
        this.onEdgeCreate?.(
          this.layer.store.getEdge(edge.id) ?? { ...edge, type: edge.type || UNKNOWN_TYPE },
        );
      }
    }
  }

  private readonly onWindowPointerMove = (e: PointerEvent): void => {
    if (this.sourceId === null || !this.ctxRef || !this.layer) return;
    const renderer = this.layer.getRenderer();
    if (!renderer) return;
    const { screenX, screenY } = this.clientToScreen(e.clientX, e.clientY);
    const world = this.ctxRef.camera.toWorld(screenX, screenY);

    renderer.updateConnector(DRAFT_ID, { target: { kind: 'point', x: world.x, y: world.y } });
    this.cursor = { x: world.x, y: world.y };
    this.placeTip();

    const hit = renderer.hitTest(world.x, world.y, DRAFT_EXCLUDE);
    const onNode = hit !== null && hit.kind === 'shape';
    // Releasing on the source is allowed only when self-loops are enabled; a
    // target `canDrop` refuses is no target.
    this.retarget(onNode && this.accepts(this.sourceId, hit.id) ? hit.id : null);
  };

  private readonly onWindowPointerUp = (): void => {
    this.endDraw(true);
  };

  private clientToScreen(clientX: number, clientY: number): { screenX: number; screenY: number } {
    if (!this.canvasEl) return { screenX: clientX, screenY: clientY };
    const rect = this.canvasEl.getBoundingClientRect();
    return { screenX: clientX - rect.left, screenY: clientY - rect.top };
  }
}
