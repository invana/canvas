/**
 * `HoverActivateBehaviour` — toggles a named visual state on hovered nodes /
 * edges (and optionally their N-hop neighbours), with optional dimming of
 * everything else.
 *
 * Layer-scoped: constructed with a `targetLayerId` referencing a
 * {@link GraphLayer}. Subscribes to that layer's renderer pointer events
 * (`shape:pointerover` / `connector:pointerover`) and drives layer state via
 * `layer.store.setNodeState` / `layer.store.setEdgeState`.
 *
 * Default `enabled: false` — register, then explicitly enable. Matches the
 * project rule that no behaviour auto-activates.
 *
 * Defaults align with the canonical state catalogue auto-merged into
 * every `GraphLayer`: `state: 'hovered'` for the focal (and N-hop
 * neighbours when `degree > 0`), and optional `inactiveState: 'dimmed'`
 * for everything else. Override these when the project's state
 * vocabulary diverges.
 *
 * @example
 * ```ts
 * // Layer defaults already include `hovered`, `highlighted`, `dimmed` —
 * // no setup needed beyond registering the behaviour.
 *
 * canvas.behaviours.register(
 *   new HoverActivateBehaviour({
 *     id: 'hover',
 *     targetLayerId: 'graph',
 *     enabled: true,
 *     // state defaults to 'hovered'
 *     inactiveState: 'dimmed',
 *     degree: 1,
 *   }),
 * );
 * ```
 */

import { Behaviour, type BehaviourOptions, type CanvasContext } from '@invana/canvas';

import { GraphLayer } from '../layer/GraphLayer';
import { COLLAPSED_STATE } from '../layer/types';

/** Element kind for hover targets. */
export type HoverableElementType = 'shape' | 'connector';

/** Edge-traversal direction filter for neighbour expansion. */
export type HoverDirection = 'in' | 'out' | 'both';

/**
 * Which group frames a pointer behaviour declines to act on, keyed on what a
 * frame *is* rather than on what its `GraphNode.type` is called.
 *
 * - `'expanded'` — **the default.** An expanded frame is scenery: it is drawn,
 *   it is picked (drag / resize / collapse all need that), but hover and
 *   click-select pass it by. A *collapsed* frame stays interactive — it is the
 *   only visible stand-in for the members it hides, so making it inert would
 *   leave a collapsed group with no interaction at all.
 * - `'always'` — every frame, open or closed.
 * - `'never'` — no structural exclusion; a frame hovers and selects like any
 *   other node. This is the pre-2026-09-22 behaviour, and what a graph that
 *   *uses* frame interaction (e.g. hovering a frame to raise its contents)
 *   asks for.
 *
 * Resolved through {@link GraphLayer.getGroupRole}, so it needs nothing from
 * the data: a group is a node whose resolved style carries `group`.
 *
 * Orthogonal to {@link HoverActivateBehaviourOptions.excludeNodeTypes}, which
 * stays the answer for scenery that isn't a group — either list vetoes.
 */
export type GroupExclusion = 'expanded' | 'always' | 'never';

/** Element handed to hover callbacks. */
export interface HoverableElement {
  readonly id: string;
  readonly type: HoverableElementType;
  /** Arbitrary user payload from `node.data` or `edge.data`. */
  readonly data: unknown;
}

/** Constructor options for `HoverActivateBehaviour`. */
export interface HoverActivateBehaviourOptions extends BehaviourOptions {
  /** Required — the `GraphLayer` id this behaviour drives. */
  targetLayerId: string;

  /**
   * Per-target enable predicate. `boolean` is a global on/off; a function
   * runs per pointer-over and may veto activation. Default `true`.
   */
  enable?: boolean | ((element: HoverableElement) => boolean);

  /**
   * Whether hovering **directly** over an edge activates it. When `false` (the
   * default) the behaviour ignores `connector:pointerover` entirely, so only
   * nodes drive the hover. Neighbour-edge highlighting is unaffected: a hovered
   * node's connecting edges still light up when `degree > 0` (that path is
   * governed by `degree`, not this flag). Set `true` to also activate edges
   * under the pointer.
   *
   * Equivalent to `enable: (el) => el.type !== 'connector'`, but a discoverable
   * first-class flag (and surfaced in the settings editor). Toggling it off
   * while an edge is hovered releases that edge immediately.
   */
  hoverEdges?: boolean;

  /**
   * Node types that never become the focal hover. A node whose
   * `GraphNode.type` appears here is ignored on `shape:pointerover` — the
   * pointer passes over it without activating anything, and without dimming
   * the rest of the graph.
   *
   * The serialisable counterpart of {@link enable}: same veto, expressed as
   * data so it round-trips through a saved `CanvasConfig` and shows up in the
   * settings editor. Prefer it; reach for `enable` only when the predicate
   * needs something no list can say.
   *
   * The motivating case is **scenery** — a node that is drawn but isn't
   * content. An expanded group frame is the archetype: it is picked like any
   * other shape (`plane: 'backdrop'` moves only where it *paints*), and with
   * `autoFit` it is mostly uncovered area, so grazing its padding hovers the
   * frame and — since a frame carries no edges for `degree` to expand into —
   * an `inactiveState` dims the entire graph.
   *
   * Scoped to the **focal** element only, exactly like {@link hoverEdges}.
   * Neighbour highlighting is untouched: if a hovered node's `degree`
   * expansion reaches an excluded node, that node still lights up as a
   * neighbour. This option says "don't hover *at* me", not "never show me as
   * related".
   *
   * Matching is by exact string, and applies whatever the node's condition —
   * a collapsed group frame of an excluded type is excluded too. Default `[]`
   * (nothing excluded). Removing a type while its node is hovered does not
   * retro-activate it; adding one releases an in-flight hover immediately.
   *
   * @example `excludeNodeTypes: ['package']` — package frames are scenery.
   */
  excludeNodeTypes?: string[];

  /**
   * Which group frames never become the focal hover — the **structural**
   * counterpart of {@link excludeNodeTypes}, which keys on a domain string.
   *
   * Default `'expanded'`: an expanded frame is inert, a collapsed one behaves
   * like an ordinary node. That is a change of behaviour from before
   * 2026-09-22, when a frame hovered like any other shape unless the graph
   * named its type — see `rfc:feat-2026-09-22-a-group-frame-is-scenery-but-every-graph-must-say-so`.
   *
   * Why a default rather than a recipe: a frame is scenery in *every* graph
   * that draws one, the property is structural (`style.group`), and with
   * `autoFit` most of a frame's area is uncovered — so grazing its padding
   * hovers the frame, and since a frame carries no edges for `degree` to
   * expand into, an {@link inactiveState} then dims the entire graph.
   *
   * Scoped to the **focal** element, exactly like {@link excludeNodeTypes}: a
   * frame reached by `degree` expansion still highlights as a neighbour. Set
   * `'never'` to opt a graph back in — {@link raiseActive} on an expanded
   * frame lifts its members and their internal edges, which is a real design
   * and the reason `'never'` exists.
   *
   * @example `excludeGroups: 'never'` — this diagram hovers its frames on purpose.
   */
  excludeGroups?: GroupExclusion;

  /**
   * Edge types that never become the focal hover. The {@link excludeNodeTypes}
   * sibling, keyed on `GraphEdge.type`.
   *
   * Only meaningful when {@link hoverEdges} is `true` — with edge hover off,
   * no edge is ever focal and this list has nothing to veto. As with nodes,
   * the veto is focal-only: an excluded edge still highlights as a hovered
   * node's neighbour when `degree > 0`. Default `[]`.
   */
  excludeEdgeTypes?: string[];

  /**
   * State name applied to the hovered focal element (and its N-hop
   * neighbours when `degree > 0`). Default `'hovered'` — matches the
   * canonical state catalogue auto-merged into every `GraphLayer`. Pass
   * a custom name when the behaviour should write a project-specific
   * state instead (e.g. `'focal'`).
   */
  state?: string;

  /**
   * State name applied to every element *not* in the active set. Leave
   * `undefined` to skip inactive dimming. Default `undefined`.
   */
  inactiveState?: string;

  /**
   * Lift the active set (the hovered focal element + its N-hop neighbours)
   * above the rest within its render layer for the duration of the hover, so
   * unrelated nodes / edges don't paint over the highlighted data. Edges raise
   * above other edges (still below all nodes); neighbour nodes raise above
   * other nodes. Reset when the hover clears. Visual-only — restacking doesn't
   * affect hit-testing. Default `true`.
   */
  raiseActive?: boolean;

  /**
   * N-hop neighbour radius. `0` = hovered element only; `1` = direct
   * neighbours + connecting edges; `N` = N-hop. Default `0`.
   */
  degree?: number;

  /** Direction for neighbour traversal. Default `'both'`. */
  direction?: HoverDirection;

  /**
   * Camera scale at or below which the behaviour swaps `state` for
   * `zoomedOutState` (and `zoomedOutEdgeState` for edges). The hovered set
   * gets re-painted through the swapped state names whenever the camera
   * crosses this threshold mid-hover. Omit (or leave both zoomed-out names
   * undefined) and the behaviour is identical to today.
   *
   * Typical use: at world-level zoom every node collapses to ~1 anti-aliased
   * pixel, so the normal `active` state is invisible against background
   * dots. A bigger `active-far` config (size + strokeWidth bumped) makes
   * the hovered node pop.
   */
  zoomThreshold?: number;

  /**
   * State name applied to the hovered node + N-hop neighbour nodes when
   * `camera.scale <= zoomThreshold`. Falls back to `state` when undefined
   * (no node-side zoom swap, but edges may still swap via
   * `zoomedOutEdgeState`).
   */
  zoomedOutState?: string;

  /**
   * State name applied to connecting edges when
   * `camera.scale <= zoomThreshold` AND `degree > 0`. Falls back to `state`
   * when undefined.
   */
  zoomedOutEdgeState?: string;

  /**
   * Gfx-transform scale multiplier applied to each hovered node (and the
   * N-hop neighbour nodes) when `camera.scale <= zoomThreshold`. Pure
   * transform write via {@link PrimitivesRenderer.scaleShape} — no geometry
   * rebuild, no styling change. Use this when you want the hovered node to
   * just *grow visually* at low zoom (so it stands out against ~1 px
   * background dots) while keeping its original colour, stroke, and label.
   *
   * Multiplies the existing `gfx.scale`, so if `NodeScaleLODBehaviour` is
   * also active it will overwrite the multiplier on the next zoom frame —
   * prefer `zoomedOutState` with a bigger `size` in that case. For stories
   * without an LOD behaviour, this is the cleanest "scale on hover" knob.
   *
   * Only nodes are scaled — connectors don't compose cleanly with
   * `gfx.scale` (the polyline would shift, not just thicken). The hovered
   * node's outgoing edges still anchor to its geometric position, which
   * sits inside the now-bigger silhouette — visually acceptable.
   *
   * `undefined` (default) and `1` both disable the multiplier.
   */
  zoomedOutScale?: number;

  /** Fired when an element first becomes hovered. */
  onHover?: (element: HoverableElement) => void;
  /** Fired when hover ends on a previously hovered element. */
  onHoverEnd?: (element: HoverableElement) => void;
}

interface ResolvedOptions {
  enable: boolean | ((element: HoverableElement) => boolean);
  hoverEdges: boolean;
  excludeNodeTypes: readonly string[];
  excludeGroups: GroupExclusion;
  excludeEdgeTypes: readonly string[];
  state: string;
  inactiveState: string | undefined;
  raiseActive: boolean;
  degree: number;
  direction: HoverDirection;
  zoomThreshold: number | undefined;
  zoomedOutState: string | undefined;
  zoomedOutEdgeState: string | undefined;
  zoomedOutScale: number | undefined;
  onHover: ((element: HoverableElement) => void) | undefined;
  onHoverEnd: ((element: HoverableElement) => void) | undefined;
}

function resolveOptions(
  prev: ResolvedOptions | null,
  patch: Partial<HoverActivateBehaviourOptions>,
): ResolvedOptions {
  const base: ResolvedOptions = prev ?? {
    enable: true,
    hoverEdges: false,
    excludeNodeTypes: [],
    excludeGroups: 'expanded',
    excludeEdgeTypes: [],
    state: 'hovered',
    inactiveState: undefined,
    raiseActive: true,
    degree: 0,
    direction: 'both',
    zoomThreshold: undefined,
    zoomedOutState: undefined,
    zoomedOutEdgeState: undefined,
    zoomedOutScale: undefined,
    onHover: undefined,
    onHoverEnd: undefined,
  };
  return {
    enable: patch.enable ?? base.enable,
    hoverEdges: patch.hoverEdges ?? base.hoverEdges,
    excludeNodeTypes: patch.excludeNodeTypes ?? base.excludeNodeTypes,
    excludeGroups: patch.excludeGroups ?? base.excludeGroups,
    excludeEdgeTypes: patch.excludeEdgeTypes ?? base.excludeEdgeTypes,
    state: patch.state ?? base.state,
    inactiveState: 'inactiveState' in patch ? patch.inactiveState : base.inactiveState,
    raiseActive: patch.raiseActive ?? base.raiseActive,
    degree: patch.degree ?? base.degree,
    direction: patch.direction ?? base.direction,
    zoomThreshold:
      'zoomThreshold' in patch ? patch.zoomThreshold : base.zoomThreshold,
    zoomedOutState:
      'zoomedOutState' in patch ? patch.zoomedOutState : base.zoomedOutState,
    zoomedOutEdgeState:
      'zoomedOutEdgeState' in patch
        ? patch.zoomedOutEdgeState
        : base.zoomedOutEdgeState,
    zoomedOutScale:
      'zoomedOutScale' in patch ? patch.zoomedOutScale : base.zoomedOutScale,
    onHover: 'onHover' in patch ? patch.onHover : base.onHover,
    onHoverEnd: 'onHoverEnd' in patch ? patch.onHoverEnd : base.onHoverEnd,
  };
}

export class HoverActivateBehaviour extends Behaviour {
  override readonly kind = 'hover-activate';
  /** Bound target layer — resolved in `onRegister`. */
  private layer: GraphLayer | null = null;

  private opts: ResolvedOptions;

  /** Subscription disposers, called in `onDestroy`. */
  private subs: Array<() => void> = [];

  /** Currently hovered element, or `null`. */
  private current: HoverableElement | null = null;

  /**
   * Kernel store — the focal hover id is mirrored into `view.interaction.hover`
   * so it's observable (`useStore`), tap-able, and syncable (Awareness) without
   * readers touching this behaviour. The behaviour keeps owning the hover
   * machinery + render visuals (`GraphStore` runtime states).
   */
  private _canvasStore?: CanvasContext['store'];
  /** Neighbour ids that received the active state (excluding `current`). */
  private activeIds = new Set<string>();
  /** Element ids that received the inactive state. */
  private inactiveIds = new Set<string>();

  /**
   * State name actually applied to nodes for the current hover — equals
   * `opts.state` normally, `opts.zoomedOutState` when the camera was below
   * `opts.zoomThreshold` at activation (or after a mid-hover swap). Tracked
   * so `clearHover` / `swapStates` remove whatever was actually applied,
   * not just whatever the current `opts.state` is now.
   */
  private appliedNodeState: string | null = null;
  /** Sibling of {@link appliedNodeState} for edges. */
  private appliedEdgeState: string | null = null;

  /**
   * Gfx-transform multiplier currently applied to the hovered node set.
   * `1` (or `null`) means no multiplier is active. Tracked so a threshold
   * cross or clear can reset only the ids we actually scaled.
   */
  private appliedScale: number = 1;
  /** Node ids currently scaled via `renderer.scaleShape` — reset on clear. */
  private readonly scaledNodeIds = new Set<string>();


  constructor(opts: HoverActivateBehaviourOptions) {
    super({ ...opts, shortcuts: opts.shortcuts ?? ['pointer+hover'] });
    this.opts = resolveOptions(null, opts);
  }

  // ─── Lifecycle ──────────────────────────────────────────────────────────

  protected override onRegister(ctx: CanvasContext): void {
    const layer = ctx.layers.get<GraphLayer>(this.targetLayerId!);
    if (!layer) {
      throw new Error(
        `HoverActivateBehaviour "${this.id}": layer "${this.targetLayerId}" not found. ` +
          `Add the GraphLayer before registering this behaviour.`,
      );
    }
    this.layer = layer;
    this._canvasStore = ctx.store;

    const renderer = layer.getRenderer();
    if (!renderer) {
      throw new Error(
        `HoverActivateBehaviour "${this.id}": target layer "${this.targetLayerId}" is not mounted. ` +
          `Add the GraphLayer to the canvas before registering this behaviour.`,
      );
    }

    const onShapeOver = (e: { id: string }) => this.handlePointerOver(e.id, 'shape');
    const onShapeOut = (e: { id: string }) => this.handlePointerOut(e.id, 'shape');
    const onConnOver = (e: { id: string }) => this.handlePointerOver(e.id, 'connector');
    const onConnOut = (e: { id: string }) => this.handlePointerOut(e.id, 'connector');

    renderer.events.on('shape:pointerover', onShapeOver);
    renderer.events.on('shape:pointerout', onShapeOut);
    renderer.events.on('connector:pointerover', onConnOver);
    renderer.events.on('connector:pointerout', onConnOut);

    this.subs.push(
      () => renderer.events.off('shape:pointerover', onShapeOver),
      () => renderer.events.off('shape:pointerout', onShapeOut),
      () => renderer.events.off('connector:pointerover', onConnOver),
      () => renderer.events.off('connector:pointerout', onConnOut),
      // A frame opening or closing changes what a hover over it should lift
      // (itself vs its contents), and the pointer doesn't have to move for that
      // to happen — a collapse toggle fires under a stationary cursor. Re-resolve.
      layer.store.events.on('node:state', ({ name }) => {
        if (name === COLLAPSED_STATE && this.opts.raiseActive && this.current) this.applyRaise();
      }),
      // Project the *shared* lift state onto the renderer: every source's ids,
      // not just this behaviour's. Reconciling the union in one call is what
      // lets hover and selection lift overlapping sets without lowering each
      // other's elements. Idempotent, so it's harmless that a sibling
      // behaviour projects the same state too — whichever is registered keeps
      // the renderer honest.
      ctx.store.view.subscribe((state, prev) => {
        if (state.interaction.raised === prev.interaction.raised) return;
        const union = new Set<string>();
        for (const ids of Object.values(state.interaction.raised)) {
          for (const id of ids) union.add(id);
        }
        layer.getRenderer()?.setRaised(union);
      }),
    );

    // When the pointer leaves the canvas entirely (onto a toolbar/panel or out
    // of the window), the renderer's `globalpointermove` stream stops, so no
    // `pointerout` fires for the element still under the cursor and the hover
    // states would stick. Clear on the canvas element's `pointerleave`.
    const el = ctx.canvasElement;
    if (el) {
      const onLeave = (): void => {
        if (!this.current) return;
        this.opts.onHoverEnd?.(this.current);
        this.clearHover();
      };
      el.addEventListener('pointerleave', onLeave);
      this.subs.push(() => el.removeEventListener('pointerleave', onLeave));
    }

    // Camera-zoom subscription is **conditional** — only wired when a
    // `zoomThreshold` is configured. Stories that don't use the zoom-tier
    // pay zero per-zoom cost.
    if (this.opts.zoomThreshold !== undefined) {
      const onZoom = (): void => this.handleCameraZoom();
      ctx.events.on('input:camera:zoom', onZoom);
      this.subs.push(() => ctx.events.off('input:camera:zoom', onZoom));
    }
  }

  protected override onDestroy(): void {
    this.clearHover();
    for (const off of this.subs) off();
    this.subs.length = 0;
    this.layer = null;
  }

  protected override onDisable(): void {
    this.clearHover();
  }

  // ─── Public API ─────────────────────────────────────────────────────────

  /** The element currently driving the hover effect, or `null`. */
  get hoveredElement(): HoverableElement | null {
    return this.current;
  }

  /** Read-only snapshot of resolved options. */
  get options(): Readonly<ResolvedOptions> {
    return this.opts;
  }

  /**
   * Runtime option update. State-affecting changes clear any in-flight hover
   * so the next hover applies the new visuals cleanly.
   */
  setOptions(patch: Partial<HoverActivateBehaviourOptions>): void {
    // Keep `getOptions()` current (settings-editor seed, undo baseline).
    this.recordOptions(patch);
    const stateChanged =
      (patch.state !== undefined && patch.state !== this.opts.state) ||
      ('inactiveState' in patch && patch.inactiveState !== this.opts.inactiveState) ||
      ('zoomedOutState' in patch &&
        patch.zoomedOutState !== this.opts.zoomedOutState) ||
      ('zoomedOutEdgeState' in patch &&
        patch.zoomedOutEdgeState !== this.opts.zoomedOutEdgeState);
    const raiseChanged =
      patch.raiseActive !== undefined && patch.raiseActive !== this.opts.raiseActive;
    if (stateChanged) this.clearHover();
    this.opts = resolveOptions(this.opts, patch);
    // Turning edge-hover off mid-hover on an edge releases it right away; the
    // guards below then see no `current` and no-op.
    if (!this.opts.hoverEdges && this.current?.type === 'connector') this.clearHover();
    // Same for a type list that grew to cover whatever is hovered right now —
    // a settings-panel edit should take effect on the live hover, not only on
    // the next one.
    if (this.current && this.isExcluded(this.current.id, this.current.type)) this.clearHover();
    // Re-pick states / scale if the threshold or scale moved while a hover
    // is active — runtime knob changes (GUI sliders) should swap immediately.
    if (this.current) this.handleCameraZoom();
    // Toggle raise on/off live for the in-flight hover (e.g. a GUI checkbox).
    if (this.current && raiseChanged) {
      if (this.opts.raiseActive) this.applyRaise();
      else this.resetRaise();
    }
  }

  /** Mirror the focal hover id into `view.interaction.hover` (D11). */
  private mirrorHover(id: string | null): void {
    if (id === null) this._canvasStore?.actions.hover.clear();
    else this._canvasStore?.actions.hover.set(id);
  }

  /** Clear all states applied by the current hover. */
  clearHover(): void {
    if (!this.layer) {
      this.current = null;
      this.mirrorHover(null);
      this.activeIds.clear();
      this.inactiveIds.clear();
      this.scaledNodeIds.clear();
      this.resetRaise();
      this.appliedNodeState = null;
      this.appliedEdgeState = null;
      this.appliedScale = 1;
      return;
    }
    // Use the state names that were *actually* applied — they may differ
    // from `opts.state` when a zoom-tier swap happened mid-hover, or when
    // the user changed `state` via `setOptions` after the hover started.
    const nodeState = this.appliedNodeState ?? this.opts.state;
    const edgeState = this.appliedEdgeState ?? this.opts.state;
    if (this.current) {
      if (this.current.type === 'shape') {
        this.layer.store.setNodeState(this.current.id, nodeState, false);
      } else {
        this.layer.store.setEdgeState(this.current.id, edgeState, false);
      }
    }
    for (const id of this.activeIds) {
      // Active ids can be either nodes or edges; try both.
      this.layer.store.setNodeState(id, nodeState, false);
      this.layer.store.setEdgeState(id, edgeState, false);
    }
    this.activeIds.clear();

    const inactive = this.opts.inactiveState;
    if (inactive) {
      for (const id of this.inactiveIds) {
        // Held as this behaviour's own, so it never clears another writer's dim.
        this.layer.store.setNodeState(id, inactive, false, { owner: this.id });
        this.layer.store.setEdgeState(id, inactive, false, { owner: this.id });
      }
    }
    this.inactiveIds.clear();

    // Reset any gfx.scale bumps we applied during this hover.
    if (this.scaledNodeIds.size > 0) {
      const renderer = this.layer.getRenderer();
      if (renderer) {
        for (const id of this.scaledNodeIds) renderer.scaleShape(id, 1);
      }
      this.scaledNodeIds.clear();
    }
    this.appliedScale = 1;

    // Drop the active set back to its natural stacking.
    this.resetRaise();

    this.current = null;
    this.mirrorHover(null);
    this.appliedNodeState = null;
    this.appliedEdgeState = null;
  }

  // ─── Pointer handlers ───────────────────────────────────────────────────

  private handlePointerOver(id: string, type: HoverableElementType): void {
    if (!this._enabled) return;
    // Edge hover can be switched off wholesale — ignore connector pointer-overs
    // before any resolution work. Node hover (and neighbour-edge highlighting
    // via `degree`) is untouched.
    if (type === 'connector' && !this.opts.hoverEdges) return;
    // Scenery opt-out — cheap string check before any resolution work, same
    // position in the pipeline as the `hoverEdges` gate above.
    if (this.isExcluded(id, type)) return;
    const target = this.resolveElement(id, type);
    if (!target) return;

    const { enable } = this.opts;
    if (enable === false) return;
    if (typeof enable === 'function' && !enable(target)) return;

    if (this.current && this.current.id !== id) {
      this.clearHover();
    } else if (this.current && this.current.id === id) {
      return;
    }
    this.activate(target);
  }

  private handlePointerOut(id: string, _type: HoverableElementType): void {
    if (!this.current || this.current.id !== id) return;
    const ending = this.current;
    this.opts.onHoverEnd?.(ending);
    this.clearHover();
  }

  private activate(target: HoverableElement): void {
    const layer = this.layer;
    if (!layer) return;

    this.current = target;
    this.mirrorHover(target.id);
    const picked = this.pickTier();
    this.appliedNodeState = picked.node;
    this.appliedEdgeState = picked.edge;

    if (target.type === 'shape') layer.store.setNodeState(target.id, picked.node, true);
    else layer.store.setEdgeState(target.id, picked.edge, true);

    if (this.opts.degree > 0 && target.type === 'shape') {
      const { nodeIds, edgeIds } = this.collectNeighbours(target.id, this.opts.degree);
      for (const nid of nodeIds) {
        layer.store.setNodeState(nid, picked.node, true);
        this.activeIds.add(nid);
      }
      for (const eid of edgeIds) {
        layer.store.setEdgeState(eid, picked.edge, true);
        this.activeIds.add(eid);
      }
    }

    if (this.opts.inactiveState) this.applyInactive(target.id);

    // Visual scale-up bump must run AFTER the active set is finalised
    // (so neighbour shapes are included). State+scale are independent
    // dimensions of the zoom-tier — either, both, or neither may activate.
    if (picked.scale !== 1) this.applyScale(picked.scale);

    // Lift the finalised active set above the rest so unrelated nodes / edges
    // don't paint over the highlighted data.
    if (this.opts.raiseActive) this.applyRaise();

    this.opts.onHover?.(target);
  }

  /**
   * Choose which node + edge state names AND gfx scale to apply right now,
   * based on `camera.scale` vs. `opts.zoomThreshold`.
   *
   * - `node` / `edge`: `opts.state` (or `opts.zoomedOutState` /
   *   `opts.zoomedOutEdgeState` at far zoom). Each role falls back to
   *   `opts.state` independently.
   * - `scale`: `1` (or `opts.zoomedOutScale` at far zoom). The scale
   *   multiplier is independent of the state-name swap — a story can
   *   configure either, both, or neither.
   */
  private pickTier(): { node: string; edge: string; scale: number } {
    const o = this.opts;
    const scale = this.ctx?.camera.scale ?? Infinity;
    const usingZoomed =
      o.zoomThreshold !== undefined && scale <= o.zoomThreshold;
    return {
      node: usingZoomed && o.zoomedOutState ? o.zoomedOutState : o.state,
      edge: usingZoomed && o.zoomedOutEdgeState ? o.zoomedOutEdgeState : o.state,
      scale:
        usingZoomed && o.zoomedOutScale !== undefined && o.zoomedOutScale > 0
          ? o.zoomedOutScale
          : 1,
    };
  }

  /**
   * Handle a `camera:zoom` event while a hover is active. Two independent
   * dimensions may change as the camera crosses the threshold:
   *
   * - State names — swap via {@link swapStates} (state-config-driven
   *   restyle, composes with `NodeScaleLODBehaviour`).
   * - Scale multiplier — re-apply via {@link applyScale} (`gfx.scale`
   *   write, does NOT compose with LOD).
   *
   * Idempotent: a zoom that doesn't cross the threshold leaves both
   * dimensions unchanged and exits cheaply.
   */
  private handleCameraZoom(): void {
    if (!this.current || !this.layer) return;
    const picked = this.pickTier();
    const statesChanged =
      picked.node !== this.appliedNodeState ||
      picked.edge !== this.appliedEdgeState;
    const scaleChanged = picked.scale !== this.appliedScale;
    if (!statesChanged && !scaleChanged) return;
    if (statesChanged) {
      this.swapStates({ node: picked.node, edge: picked.edge });
    }
    if (scaleChanged) {
      this.applyScale(picked.scale);
    }
  }

  /**
   * Set / reset `gfx.scale` on the hovered node set. Pure transform write
   * via {@link PrimitivesRenderer.scaleShape} — no geometry rebuild,
   * preserves the node's spec-driven colour, stroke, label, etc.
   *
   * Resets any previously-scaled ids first so `applyScale(1)` is a clean
   * teardown. Only ids that resolve to shapes (not connectors) are
   * touched — `activeIds` is a flat set of mixed kinds; `renderer.hasShape`
   * filters out edge ids cheaply.
   */
  private applyScale(scale: number): void {
    const renderer = this.layer?.getRenderer();
    if (!renderer) {
      this.scaledNodeIds.clear();
      this.appliedScale = 1;
      return;
    }
    for (const id of this.scaledNodeIds) renderer.scaleShape(id, 1);
    this.scaledNodeIds.clear();
    this.appliedScale = 1;

    if (scale === 1) return;

    if (this.current?.type === 'shape') {
      renderer.scaleShape(this.current.id, scale);
      this.scaledNodeIds.add(this.current.id);
    }
    for (const id of this.activeIds) {
      if (!renderer.hasShape(id)) continue;
      renderer.scaleShape(id, scale);
      this.scaledNodeIds.add(id);
    }
    this.appliedScale = scale;
  }

  /**
   * Publish what this hover should lift, under this behaviour's own id in
   * `view.interaction.raised`.
   *
   * This is where the *policy* lives: the hovered set (`current` +
   * `activeIds`) is resolved through {@link collectRaiseTargets} into the
   * elements that actually rise. The layer's projection is mechanical — it
   * lifts exactly the ids published here and lowers the rest — so anything
   * clever about *what* rises has to be decided before it's written to state.
   */
  private applyRaise(): void {
    const store = this._canvasStore;
    if (!store) return;
    const ids = new Set<string>();
    if (this.current) this.collectRaiseTargets(this.current.id, ids);
    for (const id of this.activeIds) this.collectRaiseTargets(id, ids);
    store.actions.raise.set(this.id, ids);
  }

  /**
   * Resolve one hovered id into the elements that should rise with it,
   * accumulating into `out`.
   *
   * Everything lifts itself, except an **expanded group frame**, which lifts
   * what it *contains* — its whole subtree plus the edges with both ends
   * inside it. Two reasons the frame stays put:
   *
   * - **It can't be lifted correctly.** The renderer's overlay sorts every
   *   raised shape above every raised connector, so a lifted frame paints over
   *   its own members' edges — the arrows inside it vanish. No z-index avoids
   *   that; the bands are fixed.
   * - **Lifting a backdrop is meaningless.** A frame is the container behind
   *   its members; floating it above unrelated content while its contents stay
   *   behind isn't what "raise this element" means for a group.
   *
   * Left alone, the frame keeps its `behindChildren` z in the shape layer, so
   * the lifted members and their lifted edges both sit above it. A *collapsed*
   * frame is an ordinary node with nothing inside to cover, so it lifts itself
   * — which is why {@link onCollapseFlip} re-runs this: a lifted collapsed
   * frame that opens must re-resolve to "lift its contents", or it stays
   * stranded on top of the children it just revealed.
   */
  private collectRaiseTargets(id: string, out: Set<string>): void {
    const layer = this.layer;
    if (!layer) return;
    const node = layer.store.getNode(id);
    if (!node || !layer.isGroupNode(node) || layer.isCollapsedGroup(node)) {
      out.add(id);
      return;
    }
    const memberIds = new Set<string>([id, ...layer.store.descendantsOf(id)]);
    for (const memberId of memberIds) {
      if (memberId === id) continue;
      out.add(memberId);
      // Only the group's *internal* wiring — an edge leaving the group belongs
      // as much to the other end, and lifting it would drag half of an
      // unrelated stage's arrow over the top.
      for (const edge of layer.store.edgesOf(memberId, 'both')) {
        if (memberIds.has(edge.source) && memberIds.has(edge.target)) out.add(edge.id);
      }
    }
  }

  /**
   * Lift what an expanded group *contains* — its descendants (recursive, so a
   * nested group brings its whole subtree) plus the edges with both ends inside
   * it — rather than the frame itself.
   *
   * Two reasons the frame stays put:
   *
   * - **It can't be lifted correctly.** The renderer's overlay sorts every
   *   raised shape far above every raised connector, so a lifted frame paints
   *   over its own members' edges — the arrows inside it vanish. No z-index
   *   avoids that; the bands are fixed.
   * - **Lifting a backdrop is meaningless.** A frame is the container behind
   *   its members; floating it above unrelated content while its contents stay
   *   behind isn't what "raise this element" means for a group.
   *
   * Left alone, the frame keeps its `behindChildren` z in the shape layer, so
   * the lifted members and their lifted edges both sit above it. A *collapsed*
   * group never reaches here — it renders as an ordinary node with nothing
   * inside to cover, and raises normally.
   */
  /** Drop this behaviour's paint-order lift; other sources keep theirs. */
  private resetRaise(): void {
    this._canvasStore?.actions.raise.clear(this.id);
  }

  /**
   * Walk the current hovered set (`current` + `activeIds`) and replace the
   * previously-applied state names with `picked.node` / `picked.edge`.
   * Skips work per-role when the state name didn't change for that role
   * (e.g. only the edge state swapped while the node state stayed put).
   *
   * `activeIds` is a flat set containing both node and edge ids — we don't
   * track type per id, so we call `setNodeState` / `setEdgeState` for both;
   * mismatched calls (an id that doesn't exist in that store) no-op
   * gracefully. Matches the existing pattern in {@link clearHover}.
   */
  private swapStates(picked: { node: string; edge: string }): void {
    const layer = this.layer;
    if (!layer) return;
    const prevNode = this.appliedNodeState ?? this.opts.state;
    const prevEdge = this.appliedEdgeState ?? this.opts.state;
    const nodeChanged = prevNode !== picked.node;
    const edgeChanged = prevEdge !== picked.edge;
    if (!nodeChanged && !edgeChanged) return;

    if (this.current) {
      if (this.current.type === 'shape' && nodeChanged) {
        layer.store.setNodeState(this.current.id, prevNode, false);
        layer.store.setNodeState(this.current.id, picked.node, true);
      } else if (this.current.type === 'connector' && edgeChanged) {
        layer.store.setEdgeState(this.current.id, prevEdge, false);
        layer.store.setEdgeState(this.current.id, picked.edge, true);
      }
    }
    for (const id of this.activeIds) {
      if (nodeChanged) {
        layer.store.setNodeState(id, prevNode, false);
        layer.store.setNodeState(id, picked.node, true);
      }
      if (edgeChanged) {
        layer.store.setEdgeState(id, prevEdge, false);
        layer.store.setEdgeState(id, picked.edge, true);
      }
    }

    this.appliedNodeState = picked.node;
    this.appliedEdgeState = picked.edge;
  }

  /** BFS neighbourhood expansion using the store's adjacency index. */
  private collectNeighbours(
    rootId: string,
    degree: number,
  ): { nodeIds: Set<string>; edgeIds: Set<string> } {
    const nodeIds = new Set<string>();
    const edgeIds = new Set<string>();
    const layer = this.layer;
    if (!layer) return { nodeIds, edgeIds };
    const store = layer.store;

    let frontier: string[] = [rootId];
    const visited = new Set<string>([rootId]);
    for (let hop = 0; hop < degree; hop++) {
      const next: string[] = [];
      for (const u of frontier) {
        for (const e of store.edgesOf(u, this.opts.direction)) {
          edgeIds.add(e.id);
          const otherId = e.source === u ? e.target : e.source;
          if (!visited.has(otherId)) {
            visited.add(otherId);
            nodeIds.add(otherId);
            next.push(otherId);
          }
        }
      }
      frontier = next;
      if (frontier.length === 0) break;
    }
    return { nodeIds, edgeIds };
  }

  private applyInactive(hoveredId: string): void {
    const inactive = this.opts.inactiveState;
    if (!inactive) return;
    const layer = this.layer;
    if (!layer) return;

    const activeIds = new Set<string>([hoveredId, ...this.activeIds]);
    for (const node of layer.store.nodes()) {
      if (activeIds.has(node.id)) continue;
      layer.store.setNodeState(node.id, inactive, true, { owner: this.id });
      this.inactiveIds.add(node.id);
    }
    for (const edge of layer.store.edges()) {
      if (activeIds.has(edge.id)) continue;
      layer.store.setEdgeState(edge.id, inactive, true, { owner: this.id });
      this.inactiveIds.add(edge.id);
    }
  }

  /**
   * Is this element's `type` on the matching exclusion list?
   *
   * Reads `GraphNode.type` / `GraphEdge.type` off the store rather than the
   * {@link HoverableElement} payload, because that struct carries the *render*
   * kind (`'shape'` / `'connector'`), not the record's domain type. An id the
   * store no longer knows is not excluded — the `resolveElement` call that
   * follows will drop it anyway.
   */
  private isExcluded(id: string, type: HoverableElementType): boolean {
    const layer = this.layer;
    if (!layer) return false;
    if (type === 'shape') {
      // Structural veto first — it is the one with a non-empty default, so the
      // type-list check below stays a no-op in the common case. `getGroupRole`
      // costs one `resolveNodeStyle` merge, paid once per `pointerover`.
      if (this.opts.excludeGroups !== 'never') {
        const role = layer.getGroupRole(id);
        if (role === 'expanded') return true;
        if (role === 'collapsed' && this.opts.excludeGroups === 'always') return true;
      }
      if (this.opts.excludeNodeTypes.length === 0) return false;
      const node = layer.store.getNode(id);
      return node ? this.opts.excludeNodeTypes.includes(node.type) : false;
    }
    if (this.opts.excludeEdgeTypes.length === 0) return false;
    const edge = layer.store.getEdge(id);
    return edge ? this.opts.excludeEdgeTypes.includes(edge.type) : false;
  }

  private resolveElement(id: string, type: HoverableElementType): HoverableElement | null {
    const layer = this.layer;
    if (!layer) return null;
    if (type === 'shape') {
      const node = layer.store.getNode(id);
      return node ? { id, type, data: node.data } : null;
    }
    const edge = layer.store.getEdge(id);
    return edge ? { id, type, data: edge.data } : null;
  }
}
