/**
 * `GraphLayer` — `WorldLayer` subclass that renders a `GraphStore` via a
 * `PrimitivesRenderer`. Subscribes to store events and projects them into
 * `addShape` / `addConnector` / `updateShape` / `updateConnector` /
 * `removeShape` / `removeConnector` calls.
 *
 * The store is the source of truth. The layer is a thin projection — no
 * domain data lives here. Re-emits aggregated `data:changed` and
 * `positions:updated` events at the layer level for application code that
 * only cares about visible-graph changes.
 *
 * See `apps/docs/graph/data-model.md` for the data model and
 * `apps/docs/graph/events.md` for the event model.
 */

import { SpecProjector } from '@invana/canvas';
import type { SpecStore } from '@invana/canvas';
import { WorldLayer, jsonSafe, type IElementRenderer, type SurfaceOptions } from '@invana/canvas';
import type { CanvasContext, LayerOptions, WorldLayerHit } from '@invana/canvas';
import type { BaseConnectorSpec, BaseShapeSpec, ConnectorLabelStyle, LabelContent, MarkerShapeSpec, ShapeLabelStyle } from '@invana/canvas';
import type { BadgeOptions } from '@invana/canvas';
import type { DecorationSpec, EffectSpec, Rect, ShapeFillLayer } from '@invana/canvas';

import { GraphStore } from '../store/GraphStore';
import type { EdgeDirection, GraphEdge, GraphNode, Vec2 } from '../store/types';
import type { HistoryOp } from '../history/types';
import type { GraphSchema } from '../schema/types';
import { isAnnotationElement } from '../annotations/annotations';
import { compileFilter, type FilterPredicate } from '../filter/compile';
import type { FilterResult, GraphFilter } from '../filter/types';

import {
  COLLAPSED_STATE,
  PINNED_STATE,
  DEFAULT_EDGE_STATES,
  DEFAULT_NODE_STATES,
  resolveField,
  type EdgeAnchor,
  type EdgeBadge,
  type EdgeDecorationSpec,
  type EdgeOption,
  type ArrowShape,
  type EdgePathType,
  type EdgeShapeOptions,
  type EdgeColorField,
  type EdgeStyle,
  type GraphData,
  type GraphLayerEvents,
  type GraphLayerOptions,
  type GroupOptions,
  type LayoutGeometry,
  type NodeBadge,
  type NodeIcon,
  type NodeDecorationSpec,
  type NodeOption,
  type NodeShapeOptions,
  type NodeStyle,
  type ArcShapeOption,
  type CircleShapeOption,
  type RectShapeOption,
  type TabbedRectShapeOption,
  type RegularPolygonShapeOption,
  type StarShapeOption,
  type ResolvableEdgeStyle,
  type ResolvableNodeStyle,
} from './types';
import {
  hasAny,
  paletteToEdgeDefaults,
  paletteToGroupStyle,
  paletteToNodeDefaults,
  type RolePalette,
} from '../theme/roles';
import { DEFAULT_THEME } from '../theme/themes';
import {
  compileBadges,
  compileCard,
  compileFreeform,
  compileSimple,
  compileSize,
  categoricalPaletteKeys,
  interpolate,
} from '../template/compile';
import { BUILT_IN_STRUCTURES, BUILT_IN_STYLINGS } from '../template/structures';
import type {
  NodeStructureRegistry,
  NodeStylingRegistry,
  NodeTypeBinding,
  NodeTypeRegistry,
} from '../template/types';

/** Fallback palette (default theme, light) used before any theme is published,
 * so role-based node templates always resolve to concrete numbers. */
const { categorical: FALLBACK_CATEGORICAL, ...FALLBACK_ROLES } = DEFAULT_THEME.light;
const FALLBACK_PALETTE: RolePalette = { ...FALLBACK_ROLES, ...categoricalPaletteKeys(FALLBACK_CATEGORICAL) };

/**
 * Translate a {@link EdgePathType} shortcut into the canvas `router` +
 * `pathStyle` pair the renderer understands.
 */
function pathTypeToRouterPathStyle(t: EdgePathType): { router: string; pathStyle: string } {
  switch (t) {
    case 'straight':
      return { router: 'straight', pathStyle: 'normal' };
    case 'bezier':
      return { router: 'straight', pathStyle: 'bezier' };
    case 'quadratic':
      return { router: 'straight', pathStyle: 'quadratic' };
    case 'bump-radial':
      return { router: 'straight', pathStyle: 'bump-radial' };
    case 'bump-horizontal':
      return { router: 'straight', pathStyle: 'bump-horizontal' };
    case 'bump-vertical':
      return { router: 'straight', pathStyle: 'bump-vertical' };
    case 'spline':
      // The waypoints are the curve's control points, so they must reach the
      // pathStyle untouched — `straight` is the router that passes them through.
      return { router: 'straight', pathStyle: 'spline' };
    case 'step-radial':
      return { router: 'straight', pathStyle: 'step-radial' };
    case 'orth':
      return { router: 'orth', pathStyle: 'normal' };
    case 'manhattan':
      return { router: 'manhattan', pathStyle: 'normal' };
    case 'rounded':
      return { router: 'orth', pathStyle: 'rounded' };
    case 'smooth':
      return { router: 'orth', pathStyle: 'smooth' };
    case 'bundle':
      // The bundle curve consumes the polyline literally — including all
      // intermediate `waypoints` — so it has to pair with `straight`, the
      // only router that passes waypoints through unaltered.
      return { router: 'straight', pathStyle: 'bundle' };
    case 'loop-curve':
    case 'loop-polyline':
      // Self-loop styles: source and target reference the same shape, so
      // the anchor/router stage emits a degenerate two-coincident-point
      // polyline. The pathStyle generates the loop geometry from its own
      // opts; `straight` is the cheapest pass-through router.
      return { router: 'straight', pathStyle: t };
  }
}

/**
 * The Edges option's three families. A layout's route is honoured only by a
 * path type of its own family — an orthogonal route never draws under
 * *Straight*. Types with no family (`step-radial`, `bundle`, the loops) take
 * no route.
 */
type EdgeFamily = 'straight' | 'curved' | 'orthogonal';
const EDGE_FAMILY: Partial<Record<EdgePathType, EdgeFamily>> = {
  straight: 'straight',
  bezier: 'curved',
  quadratic: 'curved',
  'bump-horizontal': 'curved',
  'bump-vertical': 'curved',
  'bump-radial': 'curved',
  spline: 'curved',
  orth: 'orthogonal',
  rounded: 'orthogonal',
  smooth: 'orthogonal',
  manhattan: 'orthogonal',
};

/**
 * Path types whose router + pathStyle draw *through* `waypoints`. Under a route,
 * one of these keeps itself; the rest (`bezier`, `bump-*`, …) ignore waypoints,
 * so they yield to the route's own type.
 */
const DRAWS_THROUGH_WAYPOINTS: ReadonlySet<EdgePathType> = new Set<EdgePathType>([
  'straight',
  'orth',
  'rounded',
  'smooth',
  'manhattan',
  'spline',
]);

/** Path types that curve around a polar origin, filled from the layout frame. */
const POLAR_PATH_TYPES: ReadonlySet<EdgePathType> = new Set<EdgePathType>(['bump-radial', 'step-radial']);

type MutableEdgeShape = { -readonly [K in keyof EdgeShapeOptions]: EdgeShapeOptions[K] };

// ─── State (none for now) ──────────────────────────────────────────────────

interface GraphLayerState {
  /** Reserved for hover / selection / decoration state in later phases. */
  readonly _placeholder?: never;
}

// ─── GraphLayer ────────────────────────────────────────────────────────────

export class GraphLayer extends WorldLayer<
  GraphLayerOptions,
  GraphLayerState,
  GraphLayerEvents,
  never,
  WorldLayerHit
> {
  /**
   * Pixi-backed primitives renderer; created in `onMount`.
   *
   * Public so behaviours can subscribe to `shape:*` / `connector:*` pointer
   * events on `graph.getRenderer().events`. Returns `undefined` before mount.
   */
  private _renderer?: IElementRenderer;
  /** Durable spec collection for this layer — see `docs/renderer-split-design.md` §2. */
  private specStore?: SpecStore<BaseShapeSpec | BaseConnectorSpec>;
  private projector?: SpecProjector<BaseShapeSpec | BaseConnectorSpec>;

  /** Renderer accessor for behaviours. Undefined before `onMount`. */
  getRenderer(): IElementRenderer | undefined {
    return this._renderer;
  }

  /**
   * Vector-SVG projection of this layer's nodes + edges — delegates to the
   * internal `PrimitivesRenderer.toSVG()`. Consumed by `Canvas.exportSVG`
   * (duck-typed via the engine's `SvgExportableLayer` contract). Returns `''`
   * before mount. Coverage caveats (raster-only fills, non-label decorations,
   * effects) are documented on `PrimitivesRenderer.toSVG`.
   */
  toSVG(): string {
    return this._renderer?.toSVG() ?? '';
  }

  /**
   * Per-frame tick — delegated to `PrimitivesRenderer.tickAnimations` so
   * animated decorations (`pulse-ring`, `marching-ants`, …) and the
   * viewport-clipped label-resolution sweep advance every frame.
   *
   * `Canvas.tickOnce` duck-types this hook on each layer; without it the
   * renderer would never tick for graph layers because the field that
   * holds it (`_renderer`) is private and the alternative fallback path
   * looks for a public `renderer` property.
   */
  tickAnimations(deltaMs: number): void {
    this._renderer?.tickAnimations(deltaMs);
  }

  /** Data source. Either supplied by the caller or self-created. */
  readonly store: GraphStore;

  /**
   * The **authoritative** schema for this graph, if a data source declared one
   * (delegates to {@link GraphStore.schema}) — typically the full DB schema behind
   * a connected canvas, a superset of what's loaded. `undefined` when none is set;
   * resolve `layer.schema ?? deriveSchema(layer.store)` for authoritative-else-observed.
   */
  /**
   * A colour of the layer's active theme palette, by role (`'accent'`,
   * `'cardBg'`, `'surface'`, …) or categorical key (`'categorical.3'`) —
   * `undefined` for a key the palette lacks. Before any theme is published it
   * answers from the default theme. What a behaviour reads to draw its
   * transient chrome (a connect drag's line and pill) in the board's colours.
   */
  roleColor(role: string): number | undefined {
    return (this.themePalette as Readonly<Record<string, number>>)[role];
  }

  /**
   * The canvas viewport's width ÷ height in CSS pixels, or `undefined` before
   * the layer mounts (or while the viewport has no height). Lets a layout shape
   * its result to the screen it opens on (`ElkLayoutOptions.packToViewport`).
   */
  viewportAspectRatio(): number | undefined {
    const camera = this.ctx?.camera;
    return camera && camera.screenHeight > 0 ? camera.screenWidth / camera.screenHeight : undefined;
  }

  get schema(): GraphSchema | undefined {
    return this.store.schema;
  }

  /** Set/clear the authoritative schema (delegates to {@link GraphStore.setSchema}). */
  setSchema(schema: GraphSchema | undefined): void {
    this.store.setSchema(schema);
  }

  /** Subscription disposers, called in `onUnmount`. */
  private subs: Array<() => void> = [];

  /**
   * True once the canvas's active layout has reported a run for this canvas.
   * Latches: a layout only owns "nothing has been placed yet" once, at the
   * start of a canvas's life.
   */
  private layoutHasRun = false;

  /** Edge geometry of the last layout run — see {@link setLayoutGeometry}. */
  private layoutGeometry: LayoutGeometry = {};
  /** The layout instance that wrote {@link layoutGeometry}; `null` when empty. */
  private layoutGeometryOwner: { readonly id: string } | null = null;
  /** `activeLayout` as last seen, to clear geometry when it changes. */
  private seenActiveLayoutId: string | null | undefined;
  /** Pending {@link PLACEMENT_GRACE_MS} timer — see {@link evaluatePlacementPending}. */
  private placementGrace: ReturnType<typeof setTimeout> | undefined;

  /**
   * Edge ids whose endpoint moved since last flush. The connector path is
   * pinned to shape positions via the `boundary` anchor, but PixiJS doesn't
   * auto-reroute connectors when an anchored shape moves — we drain this set
   * on each store flush and call `updateConnector(eid, {})` to force re-route.
   */
  private dirtyConnectors: Set<string> = new Set();

  /**
   * Last-projected collapsed flag per group node id. Read by the
   * `node:update` handler so it can detect a collapse → expand (or
   * expand → collapse) flip — the patch itself doesn't carry the
   * previous style, and the store has already overwritten it by the
   * time the event fires. Updated by {@link syncGroupSyntheticDecorations}
   * on every group render.
   */
  private readonly lastCollapsedByGroup: Map<string, boolean> = new Map();

  /**
   * Group node ids whose visible frame may need re-projection (auto-fit
   * recompute, descendant visibility change, collapse / expand toggle).
   * Drained per flush in deepest-first order — see {@link drainDirtyGroups}.
   *
   * Populated by store subscriptions when:
   * - a group's own spec changes (add / update with `style.group` patch),
   * - a child's position changes and its parent is a group with `autoFit`,
   * - a child is added / removed from a group.
   *
   * Holding ids (not full snapshots) keeps the bucket idempotent — multiple
   * mutations within a single batch coalesce to one rerender per group.
   */
  private dirtyGroups: Set<string> = new Set();

  /** Types {@link exportData} leaves out ({@link GraphLayerOptions.exportSkipTypes}). */
  private exportSkip: ReadonlySet<string> = new Set();

  /**
   * Nodes / edges whose active-state set changed since the last flush — drained
   * once per flush into `rerenderNode` / `rerenderEdge`. Populated from the
   * store's `node:state` / `edge:state` events; the dedup + once-per-flush drain
   * keeps an N-item highlight to ≤1 rebuild per item (mirrors
   * {@link dirtyConnectors}). State itself is owned by the `GraphStore` (presence
   * compartment) — the layer holds none, just reads `store.nodeStatesOf` at
   * render. See `store-owns-state-plan.md` § 0 / § 2.5.
   */
  private readonly dirtyStateNodes: Set<string> = new Set();
  private readonly dirtyStateEdges: Set<string> = new Set();

  /**
   * Edges whose install was deferred because an endpoint shape wasn't on the
   * renderer yet — see {@link endpointShapesInstalled}. Retried on the next
   * flush (after node adds / re-renders have installed the shapes) and re-
   * deferred if the endpoint is still missing, so an install can never throw
   * and can never be silently lost.
   */
  private readonly deferredEdgeInstalls: Set<string> = new Set();

  /**
   * Currently-mounted decoration slot ids per node / edge, so the resolver
   * can diff (mount new / dispose removed / replace changed) against the
   * previous render's set. Slot ids are synthesized from `spec.id` or
   * `${kind}#<index>`. The `'label'` slot is managed separately by
   * `syncNodeLabel` / `syncEdgeLabel` and never appears in these maps.
   */
  private readonly nodeDecorationSlots: Map<string, Set<string>> = new Map();
  private readonly edgeDecorationSlots: Map<string, Set<string>> = new Map();

  /**
   * Currently-mounted **effect** slots per node / edge, and the style each was
   * mounted with. Effects are keyed by kind (one spec per kind), so the slot id
   * *is* the kind.
   *
   * Unlike {@link nodeDecorationSlots} this tracks the *value*, not just the
   * key, because the effect sync must skip slots whose spec is unchanged:
   * `PrimitivesRenderer.setEffect` disposes and reconstructs the effect on
   * every write, so re-setting an unchanged slot restarts a running animation
   * from its first frame. Harmless for a decoration, fatal for a one-shot fade
   * — any re-render mid-entrance (hover, state toggle, LOD tier change) would
   * reset that node to alpha 0 and fade it in again.
   */
  private readonly nodeEffectSlots: Map<string, Map<string, unknown>> = new Map();
  private readonly edgeEffectSlots: Map<string, Map<string, unknown>> = new Map();

  /**
   * Currently-mounted badge slot ids per node, mirroring
   * {@link nodeDecorationSlots} for badge diffing. Slot id falls back to
   * `${badge.placement-name}#<index>` when `NodeBadge.id` is absent so
   * id-less badges stack rather than collapse.
   */
  private readonly nodeBadgeSlots: Map<string, Set<string>> = new Map();

  /** Edge-side counterpart of {@link nodeBadgeSlots}. */
  private readonly edgeBadgeSlots: Map<string, Set<string>> = new Map();

  // ─── v3 G6-aligned layer template ────────────────────────────────────
  // `options.node` and `options.edge` carry layer-level NodeOption /
  // EdgeOption templates (style + state catalogue, resolver-aware).
  private nodeOption: NodeOption | undefined;
  private edgeOption: EdgeOption | undefined;

  // ─── Per-type structure / styling templates (built-ins ∪ consumer) ────
  private nodeStructures: NodeStructureRegistry;
  private nodeStylings: NodeStylingRegistry;
  private nodeTypes: NodeTypeRegistry | undefined;
  /** Per-edge-type styles — see {@link GraphLayerOptions.edgeTypes}. */
  private edgeTypes: Readonly<Record<string, Partial<EdgeStyle>>> = {};
  /** Icons by name (name → SVG markup) — see {@link GraphLayerOptions.iconSet}. */
  private iconSet: Readonly<Record<string, string>> = {};
  /** `data:` URL per icon name, built lazily; cleared when {@link iconSet} changes. */
  private iconUrls = new Map<string, string>();
  /** Icon names already warned about, so an unknown name warns once. */
  private readonly warnedIcons = new Set<string>();
  /** Current resolved palette (role → number), used to resolve per-type
   * templates. Seeded from the default theme until a theme is published. */
  private themePalette: RolePalette = FALLBACK_PALETTE;
  /**
   * Group-frame fill and border from the active theme. Resolved under a frame's
   * type binding and its own `style`, so an authored frame colour survives a
   * theme switch and a frame with none follows the theme.
   */
  private groupThemeStyle: Partial<NodeStyle> = {};
  /**
   * The theme's node and edge colours — labels, borders, edge strokes. Resolved
   * under the layer template, so a colour the template sets (a config, a
   * per-type resolver) survives a theme switch and one it leaves unset follows
   * the theme.
   */
  private themeNodeDefaults: Partial<NodeStyle> = {};
  private themeEdgeDefaults: Partial<EdgeStyle> = {};

  /** Detaches the store from the canvas's operation log; set on mount. */
  private detachLog: (() => void) | undefined;

  /** Initial data from `options.initData`, applied once in `onMount`. */
  private readonly initialData: GraphData | undefined;

  constructor(opts: LayerOptions<GraphLayerOptions>) {
    super(opts);
    this.initialData = opts.options.initData;
    // Stamp the store's telemetry source id with the layer id so multiple
    // graphs are distinguishable on the tap channel (§ 6).
    // Frame-coalesced flush (F): a rendered graph doesn't need a synchronous
    // paint per mutation — during drag / streaming, 120 Hz pointermove churn
    // would otherwise trigger 120 flush+paints/sec. `'frame'` collapses them to
    // one flush per rAF. (GraphStore's own default stays `'sync'` — direct-
    // construction unit tests are unaffected; a caller can still pass their own
    // `store`.) Trade-off: graph updates land on the next frame, not synchronously.
    this.store = opts.options.store ?? new GraphStore({ id: this.id, flushMode: 'frame' });
    if (opts.options.hiddenTypes) this.setHiddenTypes(opts.options.hiddenTypes);
    if (opts.options.filter) this.filterOption = opts.options.filter;
    if (opts.options.exportSkipTypes) this.exportSkip = new Set(opts.options.exportSkipTypes);
    // v3 G6-aligned layer template — single source of truth for style /
    // state catalogue. Both fields are resolver-aware via the
    // `ResolvableNodeStyle` / `ResolvableEdgeStyle` shape. The canonical
    // state defaults are auto-merged underneath so a layer that touches
    // no state code still renders distinct hover / select / error / etc.
    // visuals. Opt out with `useDefaultStates: false`.
    const useDefaults = opts.options.useDefaultStates !== false;
    this.nodeOption = mergeNodeOptionWithDefaults(opts.options.node, useDefaults);
    this.edgeOption = mergeEdgeOptionWithDefaults(opts.options.edge, useDefaults);

    // Per-type templates: built-ins first, consumer overrides on top.
    this.nodeStructures = { ...BUILT_IN_STRUCTURES, ...opts.options.nodeStructureTemplates };
    this.nodeStylings = { ...BUILT_IN_STYLINGS, ...opts.options.nodeStylingTemplates };
    this.nodeTypes = opts.options.nodeTypes;
    if (opts.options.edgeTypes) this.edgeTypes = { ...opts.options.edgeTypes };
    if (opts.options.iconSet) this.iconSet = { ...opts.options.iconSet };
  }

  protected createState(): GraphLayerState {
    return {};
  }

  /**
   * Hand the layer's hit floor to the device the surface builds. Graph nodes
   * can be small at low zoom, so this layer raises the pick tolerance above the
   * renderer-wide default.
   */
  protected override surfaceOptions(): SurfaceOptions | undefined {
    return this.options.hitFloorPx !== undefined
      ? { hitFloorPx: this.options.hitFloorPx }
      : undefined;
  }

  /**
   * The ids of this layer's entry in the board's pinned set
   * (`CanvasView.definition.pinned[this.id]`), as last projected onto the
   * {@link PINNED_STATE} state. Ids whose node is absent stay here and are
   * pinned when the node arrives.
   */
  private pinnedIds: ReadonlySet<string> = new Set();
  /** The set array last projected — skips the diff when the view changed elsewhere. */
  private pinnedSource: readonly string[] | undefined;

  /**
   * Project the board's pinned set onto the {@link PINNED_STATE} runtime state:
   * add it to every present node in the set, remove it from every node that
   * left the set. Presence only — not recorded in the history (the set's own
   * `edit:pinned:*` action is the undo step).
   */
  // ─── Filter (GraphLayerOptions.filter) ──────────────────────────────────
  /** The filter option as last set. */
  private filterOption: GraphFilter | undefined;
  /** `filterOption` compiled; recompiled when the option object changes. */
  private filterCompiled: { from: GraphFilter | undefined; predicate: FilterPredicate | null } | undefined;
  /** The nodes / edges the filter holds `dimmed` on (owner {@link FILTER_OWNER}). */
  private filterDimmedNodes: ReadonlySet<string> = new Set();
  private filterDimmedEdges: ReadonlySet<string> = new Set();
  private _filterResult: FilterResult | null = null;
  /** A pass is queued for the end of this task. */
  private filterQueued = false;
  /**
   * Elements shown again since the last pass: hiding drops an element's
   * runtime states, so the filter's dim must be put back on these. Every other
   * held dim is left as it is — the pass writes only differences.
   */
  private filterReshownNodes = new Set<string>();
  private filterReshownEdges = new Set<string>();

  /**
   * Set the filter ({@link GraphLayerOptions.filter}) and apply it now. Prefer
   * writing the option through `canvas.update` (or the `graph.filter` command),
   * which records it as one undo step; this applies it to the store.
   */
  setFilter(filter: GraphFilter | undefined): void {
    this.filterOption = filter;
    this.applyFilter();
  }

  /** The filter as last set, or `undefined`. */
  get filter(): GraphFilter | undefined {
    return this.filterOption;
  }

  /**
   * The filter's last pass: matched of total (the nodes drawn apart from the
   * filter), and the mode. `null` when the filter has no rules.
   */
  get filterResult(): FilterResult | null {
    return this._filterResult;
  }

  /** Re-run the filter once at the end of this task — data and visibility changes come in bursts. */
  private queueFilter(): void {
    if (this.filterQueued) return;
    if (!this.filterOption && this._filterResult === null && this.filterDimmedNodes.size === 0) return;
    this.filterQueued = true;
    queueMicrotask(() => {
      this.filterQueued = false;
      this.applyFilter();
    });
  }

  /**
   * One pass of the filter: evaluate every node drawn apart from the filter,
   * then write only the difference from the last pass — `dimmed` held as owner
   * {@link FILTER_OWNER} (nodes that do not match, and edges with such an end),
   * or the store's derived filter-hidden set. Presence only, never recorded:
   * the option's own `edit:filter:*` write is the undo step.
   */
  private applyFilter(): void {
    const filter = this.filterOption;
    let compiled = this.filterCompiled;
    if (compiled?.from !== filter || !compiled) this.filterCompiled = compiled = { from: filter, predicate: compileFilter(filter) };
    const predicate = compiled.predicate;
    const mode = filter?.mode ?? 'dim';
    const store = this.store;
    const dimNodes = new Set<string>();
    const hide = new Set<string>();
    let matched = 0;
    let total = 0;
    if (predicate) {
      const hiddenTypes = store.hiddenTypes().node;
      const out = mode === 'hide' ? hide : dimNodes;
      const subject: { type?: string; data?: unknown } = {};
      // Copy-free scan: a pass is O(nodes × rules applying) with no allocation per node.
      store.forEachNodeRecord((id, type, data) => {
        if (isAnnotationElement({ type })) return;
        if (hiddenTypes.has(type) || store.isNodeHidden(id) || store.isCollapseHidden(id)) return;
        total += 1;
        subject.type = type;
        subject.data = data;
        if (predicate(subject)) matched += 1;
        else out.add(id);
      });
    }
    const dimEdges = new Set<string>();
    if (dimNodes.size > 0) {
      store.forEachEdgeEnds((id, source, target) => {
        if (dimNodes.has(source) || dimNodes.has(target)) dimEdges.add(id);
      });
    }
    const reshownNodes = this.filterReshownNodes;
    const reshownEdges = this.filterReshownEdges;
    this.filterReshownNodes = new Set();
    this.filterReshownEdges = new Set();
    const hadNodes = this.filterDimmedNodes;
    const hadEdges = this.filterDimmedEdges;
    this.filterDimmedNodes = dimNodes;
    this.filterDimmedEdges = dimEdges;
    store.batch(() => {
      for (const id of hadNodes) if (!dimNodes.has(id)) store.internal.setNodeState(id, DIMMED_STATE, false, FILTER_OWNER);
      for (const id of hadEdges) if (!dimEdges.has(id)) store.internal.setEdgeState(id, DIMMED_STATE, false, FILTER_OWNER);
      // New dims, and held dims on elements shown again (hiding dropped them).
      for (const id of dimNodes) {
        if (!hadNodes.has(id) || reshownNodes.has(id)) store.internal.setNodeState(id, DIMMED_STATE, true, FILTER_OWNER);
      }
      for (const id of dimEdges) {
        if (!hadEdges.has(id) || reshownEdges.has(id)) store.internal.setEdgeState(id, DIMMED_STATE, true, FILTER_OWNER);
      }
      store.setFilterHidden(hide);
    });
    const result: FilterResult | null = predicate ? { matched, total, mode } : null;
    const prev = this._filterResult;
    this._filterResult = result;
    if (prev?.matched !== result?.matched || prev?.total !== result?.total || prev?.mode !== result?.mode) {
      this.events.emit('filter:changed', { result });
    }
  }

  private syncPinned(): void {
    const source = this.ctx?.store.view.getState().definition.pinned?.[this.id];
    if (source === this.pinnedSource) return;
    this.pinnedSource = source;
    const want = new Set(source ?? []);
    const had = this.pinnedIds;
    this.pinnedIds = want;
    this.store.batch(() => {
      for (const id of had) if (!want.has(id)) this.store.removeNodeState(id, PINNED_STATE);
      for (const id of want) if (!had.has(id) || !this.store.hasNodeState(id, PINNED_STATE)) this.store.addNodeState(id, PINNED_STATE);
    });
  }

  protected override onMount(ctx: CanvasContext): void {
    // Route the store's events onto the canvas tap channel so telemetry sees
    // every data + interaction-state mutation (§ 6). Detached in onUnmount.
    this.store.bindBus(ctx.events);

    // ── Placement gate ───────────────────────────────────────────────────
    // A layout that owns placement has not placed anything yet at mount, and a
    // node with no authored `position` reads (0, 0) — so without this every
    // unplaced node paints stacked at the origin until the solve lands. The
    // store owns the rule (`isNodeVisible`); this supplies the fact.
    //
    // Both signals are re-read rather than latched at mount: a React root
    // applies `activeLayout` in a later `update()` than the one that mounts the
    // layer, which is the same ordering trap the auto-fitter hit.
    const liftGate = (id: string): void => {
      if (id !== this.activeLayoutId()) return;
      this.layoutHasRun = true;
      this.evaluatePlacementPending();
    };
    this.subs.push(ctx.events.on('layout:run:tick', ({ id }) => liftGate(id)));
    // Any ending lifts it — a superseded run ends 'stopped', and waiting for a
    // 'settled' that never comes would strand the graph behind the grace timer.
    this.subs.push(ctx.events.on('layout:run:end', ({ id }) => liftGate(id)));
    // `activeLayout` can be assigned after mount; re-evaluate when it changes.
    // An `activeLayout` change also retires the geometry of a layout that is
    // no longer the active one.
    this.seenActiveLayoutId = this.activeLayoutId();
    this.subs.push(
      ctx.store.view.subscribe(() => {
        this.syncPinned();
        this.evaluatePlacementPending();
        const active = this.activeLayoutId();
        if (active === this.seenActiveLayoutId) return;
        this.seenActiveLayoutId = active;
        if (this.layoutGeometryOwner && this.layoutGeometryOwner.id !== active) {
          this.clearLayoutGeometry();
        }
      }),
    );
    this.evaluatePlacementPending();
    // The board's pinned set → the `pinned` state. A node added or shown again
    // takes it back (adding skips unknown ids; hiding drops runtime states).
    const repin = (id: string): void => {
      if (this.pinnedIds.has(id)) this.store.addNodeState(id, PINNED_STATE);
    };
    this.subs.push(this.store.events.on('node:add', ({ nodeId }) => repin(nodeId)));
    this.subs.push(
      this.store.events.on('node:visibility', ({ nodeId, hidden }) => {
        if (!hidden) repin(nodeId);
      }),
    );
    this.syncPinned();
    // The filter re-runs when the data or what is drawn changes (a hand hide
    // drops a node's states and changes the count; a hidden type changes the count).
    this.subs.push(this.events.on('data:changed', () => this.queueFilter()));
    this.subs.push(
      this.store.events.on('node:visibility', ({ nodeId, hidden }) => {
        if (!hidden && this.filterDimmedNodes.has(nodeId)) {
          this.filterReshownNodes.add(nodeId);
          for (const e of this.store.edgesOf(nodeId)) if (this.filterDimmedEdges.has(e.id)) this.filterReshownEdges.add(e.id);
        }
        this.queueFilter();
      }),
    );
    this.subs.push(
      this.store.events.on('edge:visibility', ({ edgeId, hidden }) => {
        if (!hidden && this.filterDimmedEdges.has(edgeId)) {
          this.filterReshownEdges.add(edgeId);
          this.queueFilter();
        }
      }),
    );
    this.applyFilter();
    // Register the store as this source on the kernel (D13, Phase 3.2). The store
    // (which `implements DataSource`) becomes `CanvasStore.data[this.id]`, so the
    // kernel bridges its `onFlush` onto `data:flush` and a single rAF loop can
    // drive it. The layer still owns the reference + renders from its granular
    // events — registration is additive.
    ctx.store.setSource(this.id, this.store);
    // P1/P2 — the durable visual description. Every spec this layer resolves is
    // published here, and the projector below turns the store into pixels.
    this.specStore = ctx.store.specsFor<BaseShapeSpec | BaseConnectorSpec>(this.id);
    // The surface *is* this layer's slice of the renderer — it already owns a
    // drawing device bound to this layer's root. Constructing a second one here
    // (as this did until P6) meant two renderers per graph layer drawing into
    // the same container, and it made `@invana/graph` import the pixi backend
    // by name. Now the backend is whatever the canvas mounted.
    this._renderer = this.surface.primitives;
    // P2 — the store drives the renderer. Specs this layer publishes project
    // synchronously (the label / decoration syncs that follow need the element
    // mounted); the projector's flush subscription catches every *other* writer.
    this.projector = new SpecProjector(this.specStore, this._renderer, {
      onKindChange: (changed) => {
        // `removeShape` disposes attached decorations + badges + effects — drop
        // our tracking so the next sync treats it as a fresh mount, not a diff
        // against ghosts.
        this.nodeDecorationSlots.delete(changed);
        this.nodeBadgeSlots.delete(changed);
        this.nodeEffectSlots.delete(changed);
      },
    });

    // Initial sync — render anything the store already has. Document `states`
    // fold into the resolved style via `store.nodeStatesOf` at render time, so
    // there's no separate state-mirror step.
    for (const node of this.store.nodes()) {
      this.installNodeShape(node);
      if (this.isGroupNode(node)) this.dirtyGroups.add(node.id);
    }
    for (const edge of this.store.edges()) {
      this.installEdgeConnector(edge);
    }
    // Settle every group's auto-fit frame and visibility state in one pass
    // before the first user input — `installNodeShape` iterated linearly,
    // so a parent inserted before its children rendered against zero
    // children. Drain now to re-fit those frames against the freshly-mounted
    // descendants.
    this.drainDirtyGroups();
    // A group authored closed (`states: ['collapsed']`) hides its members from
    // the first paint.
    for (const node of this.store.nodes()) {
      if (this.isGroupNode(node)) this.syncGroupCollapse(node);
    }

    // Subscribe to fine-grained store events.
    const s = this.store.events;
    this.subs.push(
      s.on('node:add', ({ nodeId }) => {
        const node = this.store.getNode(nodeId);
        if (!node) return;
        // Frame-coalesced flush (`flushMode: 'frame'`) buffers the initial
        // data's `node:add` events and replays them on the first post-mount
        // flush — *after* onMount's initial-sync loop already installed those
        // nodes. Skip the duplicate so `addShape` doesn't throw on the re-add.
        if (this._renderer?.hasShape(nodeId)) {
          console.debug(
            `[graph] node:add for "${nodeId}" skipped — shape already installed (expected once per node on the initial frame-flush replay; a later duplicate may indicate a double add).`,
          );
          return;
        }
        this.installNodeShape(node);
        // Document states (`node.states`) are folded in by `resolveNodeStyle`
        // via `store.nodeStatesOf` at render — no mirror step needed.
        // Inserting a child node may extend an ancestor group's auto-fit
        // bbox; mark the parent chain for recompute. Also re-mark this
        // node if it is itself a group, so its initial frame projects with
        // whatever children landed first.
        if (this.isGroupNode(node)) {
          this.dirtyGroups.add(node.id);
          // A group added closed hides its members. The store already holds
          // the whole batch, so members added in the same flush are covered.
          this.syncGroupCollapse(node);
        }
        if (node.parentId) this.markGroupAncestorsDirty(node.parentId);
      }),
      s.on('node:update', ({ nodeId, patch }) => {
        const node = this.store.getNode(nodeId);
        if (!node) return;
        // `updateNodeShape` re-resolves the style (incl. document `states` via
        // `store.nodeStatesOf`), so a `states` patch repaints with no mirror.
        this.updateNodeShape(node, patch);
        // A position patch on a child propagates up to any auto-fit group
        // ancestor; their frames re-shrink / grow on the next flush.
        if (patch.position && node.parentId) {
          this.markGroupAncestorsDirty(node.parentId);
        }
        // A re-parent triggers a recompute on the *new* parent chain. We
        // can't reach the *previous* parent through the patch alone (the
        // store has already mutated the index), so old-parent shrinkage
        // mirrors the `node:remove` limitation: explicit `recomputeGroup`
        // is the escape hatch when the feed re-parents individually.
        if ('parentId' in patch && node.parentId) {
          this.markGroupAncestorsDirty(node.parentId);
        }
        // A group's own style patch (padding change, size change, a document
        // `states` patch that opens or closes it) re-projects this group.
        // `syncGroupCollapse` catches the open/closed flip in either path.
        if (this.isGroupNode(node)) {
          this.dirtyGroups.add(node.id);
          this.syncGroupCollapse(node);
        }
      }),
      s.on('node:remove', ({ nodeId }) => {
        this.dirtyStateNodes.delete(nodeId);
        this.nodeDecorationSlots.delete(nodeId);
        this.nodeBadgeSlots.delete(nodeId);
        this.nodeEffectSlots.delete(nodeId);
        this.unpublishSpec(nodeId);
        this._renderer?.removeShape(nodeId);
        this.dirtyGroups.delete(nodeId);
        this.lastCollapsedByGroup.delete(nodeId);
        // We can't infer the removed node's parentId from the event payload
        // (the store has already cleaned it up). For an auto-fit group whose
        // child was just removed, the frame will not auto-shrink on its own
        // — call `recomputeGroup(parentId)` explicitly if your feed removes
        // children individually and you want the frame to track. Frames
        // grow / shrink correctly on add and on every position change.
      }),
      s.on('edge:add', ({ edgeId }) => {
        const edge = this.store.getEdge(edgeId);
        if (!edge) return;
        // See the `node:add` guard: frame-flush replays the initial data's
        // buffered `edge:add`s after onMount already installed them.
        if (this._renderer?.hasConnector(edgeId)) {
          console.debug(
            `[graph] edge:add for "${edgeId}" skipped — connector already installed (expected once per edge on the initial frame-flush replay; a later duplicate may indicate a double add).`,
          );
          return;
        }
        this.installEdgeConnector(edge);
      }),
      s.on('edge:update', ({ edgeId, patch }) => {
        const edge = this.store.getEdge(edgeId);
        if (!edge) return;
        this.updateEdgeConnector(edge, patch);
      }),
      s.on('edge:remove', ({ edgeId }) => {
        this.dirtyStateEdges.delete(edgeId);
        this.deferredEdgeInstalls.delete(edgeId);
        this.edgeDecorationSlots.delete(edgeId);
        this.edgeBadgeSlots.delete(edgeId);
        this.edgeEffectSlots.delete(edgeId);
        this.unpublishSpec(edgeId);
        this._renderer?.removeConnector(edgeId);
      }),
      // Runtime (presence) state toggles — mark dirty; the flush handler drains
      // them once each (dedup), keeping an N-item highlight to one paint (§2.5).
      s.on('node:state', ({ nodeId, name }) => {
        this.dirtyStateNodes.add(nodeId);
        // Collapse is a state like any other visually, but it also changes the
        // *structure* of what's rendered: descendants appear / disappear and
        // incident edges re-route. Route it through the group machinery.
        if (name !== COLLAPSED_STATE) return;
        const node = this.store.getNode(nodeId);
        if (!node || !this.isGroupNode(node)) return;
        if (this.isCollapsedGroup(node)) this.centreCollapsedFrame(node);
        else if (this.lastCollapsedByGroup.get(nodeId) === true) this.centreOpeningMembers(node);
        this.dirtyGroups.add(nodeId);
        this.syncGroupCollapse(node);
      }),
      s.on('edge:state', ({ edgeId }) => {
        this.dirtyStateEdges.add(edgeId);
      }),
      // Explicit per-element visibility. Re-render the node (its spec now
      // carries `visible: false`) and cascade to every incident edge, whose
      // *effective* visibility follows this endpoint (derived — the store fires
      // no per-edge event). Both drain once via the `flush` handler below.
      s.on('node:visibility', ({ nodeId }) => {
        this.dirtyStateNodes.add(nodeId);
        for (const edge of this.store.edgesOf(nodeId, 'both')) {
          this.dirtyStateEdges.add(edge.id);
        }
      }),
      s.on('edge:visibility', ({ edgeId }) => {
        this.dirtyStateEdges.add(edgeId);
      }),
      s.on('flush', (counters) => {
        // Groups first — their frames may grow / shrink based on freshly-
        // mutated child positions, which in turn shifts the anchor points
        // every incident connector sees on the next route.
        this.drainDirtyGroups();
        // Then state-driven re-renders (selected/highlighted/… overlays, which
        // may change node size) — drained once per dirty id before connectors
        // reroute, so anchors see the updated geometry.
        if (this.dirtyStateNodes.size > 0) {
          for (const nodeId of this.dirtyStateNodes) this.rerenderNode(nodeId);
          this.dirtyStateNodes.clear();
        }
        if (this.dirtyStateEdges.size > 0) {
          // State-only re-render (hover / select) — enables the stroke fast-path.
          for (const edgeId of this.dirtyStateEdges) this.rerenderEdge(edgeId, true);
          this.dirtyStateEdges.clear();
        }
        // Edges deferred because an endpoint shape was missing — by now the
        // node adds / re-renders above have installed the shapes, so retry.
        // Iterate a snapshot (and clear first) so a still-missing endpoint
        // re-defers to the *next* flush instead of spinning in this loop.
        if (this.deferredEdgeInstalls.size > 0) {
          const retry = [...this.deferredEdgeInstalls];
          this.deferredEdgeInstalls.clear();
          for (const edgeId of retry) this.rerenderEdge(edgeId);
        }
        if (this.dirtyConnectors.size > 0 && this._renderer) {
          for (const edgeId of this.dirtyConnectors) {
            // Empty partial — triggers recomputeConnectorPath which re-runs
            // anchors against the current shape positions.
            this._renderer.updateConnector(edgeId, {});
          }
          this.dirtyConnectors.clear();
        }
        this.events.emit('data:changed', { ...counters });
      }),
    );

    // Recolour from the active theme. The `ThemeBehaviour` is the sole
    // publisher; we re-resolve the base node/edge defaults + group frames from
    // its palette so the whole graph stays in sync on every theme switch.
    this.subs.push(ctx.events.on('theme:change', (theme) => this.applyTheme(theme.palette, theme.categorical)));
    // Adopt any theme already published before this layer mounted.
    const currentTheme = ctx.theme.current();
    if (currentTheme) this.applyTheme(currentTheme.palette, currentTheme.categorical);

    // A drag writes positions every frame, unrecorded; journal the gesture
    // once, on release, as one "move" entry.
    this.subs.push(this.journalNodeDrags());

    // Load initial data now that the renderer + subscriptions are live — this
    // fires `data:changed`, which auto-triggers the active layout.
    //
    // Flush it synchronously: the store is frame-coalesced, so without this the
    // `node:add` / `edge:add` events sit buffered until the next rAF and the
    // renderer holds *nothing* when `onMount` returns. `Canvas._activate` applies
    // the init config immediately after mounting, and a config carrying only
    // `edge.style` (no `node.style`) would then re-render every edge against
    // shapes that don't exist yet. Flushing here installs nodes-then-edges (the
    // store emits every `node:add` before any `edge:add`) so the config always
    // lands on a fully-painted layer.
    //
    // `initData` is configuration — the starting state, not a change anyone
    // made — so it loads unrecorded, before the store joins the canvas's log.
    if (this.initialData) {
      const initial = this.initialData;
      this.store.internal.run(() => this.setData(initial));
      this.store.flush();
    }

    // From here on every content write to the store is recorded into the
    // canvas's one operation log, as source `this.id` (RFC F5).
    if (ctx.log) this.detachLog = this.store.attachLog(ctx.log, this.id);
  }

  /**
   * Apply a resolved theme palette to the layer's base look: node label +
   * border, edge stroke + arrowheads + labels, and group-frame fills. Only
   * roles present in the palette are written, so the single-layer shorthand's
   * empty palette is a no-op. Per-type styling templates (Phase B) layer their
   * role-based styling on top of this base.
   */
  private applyTheme(palette: Readonly<Record<string, number>>, categorical?: readonly number[]): void {
    // Keep a complete palette (published over the default fallback) so per-type
    // templates always resolve every role to a number, even from a partial /
    // empty (shorthand) publish. Set before any re-render reads it. The
    // categorical ramp rides along as `categorical.N`, for slot lookups.
    this.themePalette = {
      ...FALLBACK_PALETTE,
      ...palette,
      ...(categorical && categorical.length > 0 ? categoricalPaletteKeys(categorical) : {}),
    };

    // Group frames read this at resolve time — set before any re-render below.
    // Never written into a node's own `style`: that is authored data, and the
    // theme's colour would overwrite the author's and travel with an export.
    const groupPatch = paletteToGroupStyle(palette);
    if (hasAny(groupPatch)) this.groupThemeStyle = groupPatch;

    const nodePatch = paletteToNodeDefaults(palette);
    if (hasAny(nodePatch)) this.themeNodeDefaults = nodePatch;
    const edgePatch = paletteToEdgeDefaults(palette);
    if (hasAny(edgePatch)) this.themeEdgeDefaults = edgePatch;

    // Theme colours, per-type templates (roles → numbers) and group frames all
    // resolve at render time, so a theme switch re-renders.
    if (hasAny(nodePatch) || hasAny(edgePatch) || hasAny(groupPatch) || this.nodeTypes) {
      this.redraw();
      this.events.emit('style:changed', { scope: 'node' });
      this.events.emit('style:changed', { scope: 'edge' });
    }
  }

  /**
   * The `data:` URL an icon of {@link iconSet} is drawn from, built once per name;
   * `undefined` when the set has no such icon. Templates look icons up through it
   * (`IconLookup`), so a card or a bound icon draws the layer's own set with no network.
   */
  private readonly iconUrl = (name: string): string | undefined => {
    let url = this.iconUrls.get(name);
    if (url === undefined) {
      const markup = this.iconSet[name];
      if (markup === undefined) return undefined;
      url = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`;
      this.iconUrls.set(name, url);
    }
    return url;
  };

  /**
   * A {@link NodeIcon} as a drawable fill layer. `glyph` / `svg` / `svg-url`
   * pass through; `named` is looked up in {@link iconSet} and becomes an
   * `svg-url` over a `data:` URL (built once per name), keeping every other
   * field — colour, size, anchor, stroke, rotation. An unknown name returns
   * `undefined` and warns once per name.
   */
  private resolveIconLayer(icon: NodeIcon): ShapeFillLayer | undefined {
    if (icon.kind !== 'named') return icon as ShapeFillLayer;
    const url = this.iconUrl(icon.name);
    if (url === undefined) {
      if (!this.warnedIcons.has(icon.name)) {
        this.warnedIcons.add(icon.name);
        console.warn(`GraphLayer "${this.id}": no icon named "${icon.name}" in iconSet.`);
      }
      return undefined;
    }
    // Every field of the named icon carries over except its name; `kind` and `url` become the layer's.
    const layer: Record<string, unknown> = { ...icon, kind: 'svg-url', url };
    delete layer.name;
    return layer as unknown as ShapeFillLayer;
  }

  /**
   * Resolve a per-type binding into a `NodeStyle` fragment. Card structures
   * compile to a `composite` shape; simple structures to shape + label fields.
   * All colour roles are resolved against the current palette here, so nothing
   * role-shaped reaches the renderer. A missing structure yields no fragment.
   */
  private resolveTypeBinding(node: GraphNode, binding: NodeTypeBinding): Partial<NodeStyle> {
    const struct = this.nodeStructures[binding.structure];
    if (!struct) return {};
    const styling = this.nodeStylings[binding.styling];
    // `group` is applied here rather than inside a compiler so it reaches every
    // structure kind on the same terms — a frame may be a plain rect, a card, or
    // a designer-authored freeform, and none of that changes what it means to be
    // a container. (Freeform templates are otherwise self-contained: own
    // bindings, own colour roles, no styling/binding split.)
    const frag: Partial<NodeStyle> =
      struct.kind === 'freeform'
        ? compileFreeform(struct, node, this.themePalette, this.iconUrl)
        : struct.kind === 'card'
          ? compileCard(struct, styling, binding.bindings, node, this.themePalette)
          : compileSimple(struct, styling, binding.bindings, node, this.themePalette, this.iconUrl);
    // `badges` joins `group` here for the same reason: it is per-type
    // presentation that any structure kind can carry, and compiling it against
    // the live record + palette is what lets a badge be *bound* to a field
    // instead of being decided in advance (see `compileBadges`).
    const badges = compileBadges(styling, node, this.themePalette);
    // `size` joins them: resolved here, applied by `resolveNodeStyle` *after*
    // the whole merge, so a second field can drive the radius while this
    // binding's structure still supplies the skeleton and the label.
    const size = compileSize(styling?.size, node);
    if (!styling?.group && badges === undefined && size === undefined) return frag;
    return {
      ...frag,
      ...(styling?.group ? { group: styling.group } : {}),
      ...(badges !== undefined ? { badges } : {}),
      ...(size !== undefined ? { size } : {}),
    };
  }

  /**
   * Journal node drags as one `'move'` history entry per gesture: every
   * dragged primary (a multi-selection drag moves them all) plus each one's
   * descendants (a group drag) is snapshot at `node:drag-start`, and the net
   * change is recorded at `node:drag-end` through {@link GraphStore.recordApplied}.
   * Nothing per frame, so layout writes and programmatic moves stay out of
   * history. A drag-end inside an open log group (`DragNodeBehaviour`'s
   * pin-on-release) joins that entry. Returns the unsubscribe.
   */
  private journalNodeDrags(): () => void {
    const store = this.store;
    let before: Map<string, Vec2> | null = null;
    const offStart = this.events.on('node:drag-start', ({ nodeId, nodeIds }) => {
      const ids = new Set<string>();
      for (const primary of nodeIds ?? [nodeId]) {
        ids.add(primary);
        for (const desc of store.descendantsOf(primary)) ids.add(desc);
      }
      before = new Map();
      for (const id of ids) {
        const p = store.getPosition(id);
        if (p) before.set(id, { x: p.x, y: p.y });
      }
    });
    const offEnd = this.events.on('node:drag-end', () => {
      const snap = before;
      before = null;
      if (!snap) return;
      const ops: HistoryOp[] = [];
      for (const [id, from] of snap) {
        const to = store.getPosition(id);
        if (to && (to.x !== from.x || to.y !== from.y)) {
          ops.push({ kind: 'moveNode', id, before: from, after: { x: to.x, y: to.y } });
        }
      }
      store.recordApplied(ops, { title: 'move' });
    });
    return () => {
      offStart();
      offEnd();
    };
  }

  protected override onUnmount(): void {
    // A remount projects the pinned set afresh.
    this.pinnedSource = undefined;
    this.pinnedIds = new Set();
    for (const off of this.subs) off();
    this.subs.length = 0;
    if (this.placementGrace !== undefined) {
      clearTimeout(this.placementGrace);
      this.placementGrace = undefined;
    }
    this.store.setPlacementPending(false);
    this.projector?.destroy();
    this.projector = undefined;
    this.store.bindBus(undefined);
    this.detachLog?.();
    this.detachLog = undefined;
    // Not ours to destroy: the renderer belongs to the surface, which tears it
    // down in its own `destroy()` when the layer unmounts. Releasing the
    // reference is all this layer owes.
    this._renderer = undefined;
  }

  // ─── Bulk loading ────────────────────────────────────────────────────────

  /**
   * Bulk-load nodes + edges, **replacing** any prior data. Wraps the
   * underlying store inserts in a single `batch()` so subscribers see one
   * flush.
   *
   * For streaming consumers (constantly arriving data), use the store
   * directly: `graph.store.addData({ nodes, edges })` appends without
   * clearing, and `graph.store.applyDelta({ added, updated, removed })`
   * applies an incremental change in one batch. All other per-id CRUD
   * (`upsertNode`, `updateNode`, `removeNode`, edge equivalents, `batch`,
   * `flush`, `clear`) lives on `graph.store` — the store is the single
   * source of truth and the layer just orchestrates store → renderer.
   */
  setData(data: GraphData): void {
    // Pure wipe — delegate to `clear()` so the renderer teardown, store reset,
    // and `data:changed` notification all live in one place.
    if (data.nodes.length === 0 && data.edges.length === 0) {
      this.clear();
      return;
    }
    // Replace: `store.clear()` is a silent fast-wipe — it emits no per-node
    // `node:remove` events, so the renderer (which projects those events into
    // `removeShape` / `removeConnector`) would keep the old shapes painted.
    // Detach them explicitly first; the new data's `node:add` / `edge:add`
    // events then repaint on the batch's flush.
    this.detachAllFromRenderer();
    this.store.batch(() => {
      this.store.clear();
      this.store.addNodesBulk(data.nodes);
      this.store.addEdgesBulk(data.edges);
    });
  }

  /**
   * Load `data` as the **baseline** — the starting state, not a change anyone
   * made. Replaces the graph like {@link setData}, but unrecorded, and clears
   * the canvas's history: entries recorded against the previous data can't be
   * replayed over this one, and Undo right after a load must not empty the
   * graph. What a React root's `data` prop and `options.initData` do (RFC
   * `feat-2026-09-28-an-analysis-cannot-be-recorded-or-replayed`, D-16 / F24).
   *
   * Call {@link setData} instead when the replacement is an edit the user
   * should be able to undo.
   */
  loadData(data: GraphData): void {
    this.store.internal.run(() => this.setData(data));
    this.ctx?.log?.clear();
  }

  /**
   * Serialise this layer's graph data — every node (with its live position,
   * `locked` flag, style, states and payload) and every edge — to a plain
   * {@link GraphData} object safe to `JSON.stringify`.
   *
   * Implements the engine's structural `DataSerializableLayer` contract, so
   * `Canvas.exportState()` picks this layer's data up automatically. Round-trips
   * through {@link importData}.
   */
  exportData(): GraphData {
    const skip = this.exportSkip;
    if (skip.size === 0) return { nodes: [...this.store.nodes()], edges: [...this.store.edges()] };
    return {
      nodes: [...this.store.nodes()].filter((n) => !n.type || !skip.has(n.type)),
      edges: [...this.store.edges()].filter((e) => !e.type || !skip.has(e.type)),
    };
  }

  /**
   * Replace this layer's data from a {@link GraphData} snapshot produced by
   * {@link exportData} — the import half of the `DataSerializableLayer`
   * contract. Delegates to {@link setData}, so the renderer teardown/repaint and
   * dependent-layer notifications all run.
   */
  importData(data: GraphData): void {
    this.setData(data);
  }

  /**
   * Contribute this layer's **serialisable config** to a canvas-state snapshot —
   * the layer-level styling template (`node` / `edge`), the card/structure/
   * styling template registries, and a couple of scalar options. Implements the
   * engine's `DefinitionSerializable` contract, so `Canvas.exportState()` picks
   * it up into `definition.layers[id]` even on a declarative canvas whose options
   * were passed to the constructor.
   *
   * Excludes `store` (a live instance) and `initData` (data is captured
   * separately, positions and all). The result is passed through {@link jsonSafe},
   * so **function-valued style resolvers** (e.g. `labelText: (n) => …`) are
   * dropped — they can't serialise. On import, `setOptions` shallow-merges this
   * slice, preserving any live resolver the serialised template omitted.
   */
  serializeDefinition(): Record<string, unknown> | undefined {
    return jsonSafe({
      // Whole-layer visibility so a hidden layer restores hidden. Only emitted
      // when hidden (default is visible) to keep the definition slice lean.
      ...(this.visible === false ? { visible: false } : {}),
      ...(this.nodeOption ? { node: this.nodeOption } : {}),
      ...(this.edgeOption ? { edge: this.edgeOption } : {}),
      ...(this.options.useDefaultStates !== undefined
        ? { useDefaultStates: this.options.useDefaultStates }
        : {}),
      ...(this.options.hitFloorPx !== undefined ? { hitFloorPx: this.options.hitFloorPx } : {}),
      nodeStructureTemplates: this.nodeStructures,
      nodeStylingTemplates: this.nodeStylings,
      nodeTypes: this.nodeTypes,
    });
  }

  /**
   * Remove every node and edge — tearing down their rendered shapes /
   * connectors and notifying full-repaint consumers (e.g. `MiniMapLayer`). The
   * canonical way to empty the graph; prefer it over
   * `setData({ nodes: [], edges: [] })`.
   *
   * Note the difference from the low-level `graph.store.clear()`: that is a
   * silent fast-wipe (no events, drops the pending queues), so on its own it
   * would leave the canvas painted and dependent layers stale. This method
   * keeps the renderer and store in sync and fires a single `data:changed`
   * (which `store.clear()` alone never produces, since `doFlush` skips an empty
   * flush) so consumers update immediately rather than on some later event.
   */
  clear(): void {
    const removedNodes = this.store.nodeCount();
    const removedEdges = this.store.edgeCount();
    this.detachAllFromRenderer();
    this.store.clear();
    this.events.emit('data:changed', {
      addedNodes: 0,
      updatedNodes: 0,
      removedNodes,
      addedEdges: 0,
      updatedEdges: 0,
      removedEdges,
      hiddenNodes: 0,
      shownNodes: 0,
    });
  }

  /**
   * Force a full re-render of every node and edge from current store state +
   * active states. Does **not** mutate data and is **not** undoable — it is a
   * pure render pass. Use it after an external style/theme change that bypassed
   * the store (e.g. swapping the renderer's palette) or to recover from a
   * suspected render desync. For data edits prefer the store mutators, which
   * re-render the affected items automatically.
   */
  override redraw(): void {
    for (const node of this.store.nodes()) this.rerenderNode(node.id);
    for (const edge of this.store.edges()) this.rerenderEdge(edge.id);
  }

  /**
   * Keep hit-testing in step with whole-layer visibility. `WorldLayer` hides the
   * pixi container; graph picking runs through the renderer's own pointer router
   * (not `layer.hitTest`), so a hidden layer would otherwise stay clickable. Gate
   * the renderer's `hitTest` so a hidden layer's nodes/edges are non-interactive
   * too (decision 11 of the visibility plan).
   */
  protected override onVisibleChange(value: boolean): void {
    super.onVisibleChange(value);
    this._renderer?.setHitTestEnabled(value);
  }

  /**
   * Drop every shape / connector this layer has mounted on the renderer and
   * reset transient routing state. Shared by `clear` / `setData`: `store.clear()`
   * is silent, so it never drives the renderer's event-based removal path —
   * the layer must detach explicitly.
   */
  private detachAllFromRenderer(): void {
    const renderer = this._renderer;
    if (!renderer) return;
    this.specStore?.clear();
    for (const node of this.store.nodes()) renderer.removeShape(node.id);
    for (const edge of this.store.edges()) renderer.removeConnector(edge.id);
    this.dirtyConnectors.clear();
    // Pending retries refer to the data being detached — the incoming payload's
    // own `edge:add`s install its edges.
    this.deferredEdgeInstalls.clear();
  }

  // ─── Layer-level template (defaults) ──────────────────────────────────────

  /**
   * Patch the layer-level node template (`options.node.style`) and re-render
   * every node so the change takes effect immediately. Use this for global
   * "apply to all nodes" changes (e.g. a toolbar default-fill picker) instead
   * of looping `store.updateNode` per node.
   *
   * Merge is shallow (top-level): structured fields (`shape`, `decorations`,
   * `badges`, `effects`) are replaced wholesale — spread the prior value if you
   * mean to patch a single sub-field. Per-node `style`, active states, and
   * resolver functions still win over the template at resolve time (see
   * {@link resolveNodeStyle}). No-op visually if the layer isn't mounted yet,
   * but the template is still updated so later mounts pick it up.
   */
  setNodeDefaults(patch: Partial<NodeStyle>): void {
    this.nodeOption = {
      ...this.nodeOption,
      style: {
        ...(this.nodeOption?.style ?? {}),
        ...patch,
      } as ResolvableNodeStyle<GraphNode>,
    };
    for (const node of this.store.nodes()) this.rerenderNode(node.id);
    // Notify mirrors (minimap, etc.) at the *setter* level so direct calls,
    // `applyOptions` patches, and behaviours that write the template all fire.
    this.events.emit('style:changed', { scope: 'node' });
  }

  /**
   * Sibling of {@link setNodeDefaults} for the edge template
   * (`options.edge.style`). Patches the shared edge styling and re-renders
   * every edge. Same shallow-merge contract — e.g. changing edge "type" means
   * `setEdgeDefaults({ shape: { ...prevShape, pathType: 'bezier' } })`.
   */
  setEdgeDefaults(patch: Partial<EdgeStyle>): void {
    this.edgeOption = {
      ...this.edgeOption,
      style: {
        ...(this.edgeOption?.style ?? {}),
        ...patch,
      } as ResolvableEdgeStyle<GraphEdge>,
    };
    for (const edge of this.store.edges()) this.rerenderEdge(edge.id);
    this.events.emit('style:changed', { scope: 'edge' });
  }

  /**
   * Announce that `layout` is starting a run on this layer. Every layout that
   * places this layer's nodes calls it first thing in `apply` — the run may
   * not come through `Canvas.runLayout` (`useLayout` and the React layout
   * wrappers call `apply` directly), so the layer can't learn it from the bus.
   *
   * A run by any instance other than the one that wrote the current
   * {@link setLayoutGeometry} clears that geometry: routes are computed for
   * positions the new layout is about to move. A re-run of the same instance
   * keeps its routes until it writes new ones, so a re-flow doesn't flash
   * straight edges mid-glide.
   */
  beginLayoutRun(layout: { readonly id: string }): void {
    if (this.layoutGeometryOwner !== null && this.layoutGeometryOwner !== layout) {
      this.clearLayoutGeometry();
    }
  }

  /**
   * Replace the layout geometry — routes by edge id and the frame — with what
   * `layout`'s run just computed, and redraw the edges it touches.
   *
   * Layout geometry is **not edge data**: it never reaches the store, an
   * export or a snapshot, and it is cleared when another layout runs
   * ({@link beginLayoutRun}) or `activeLayout` moves to another id. It sits
   * between the layer template and each edge's own style in
   * {@link resolveEdgeStyle}, and a route is honoured only by a path type of
   * its own family (Straight · Curved · Orthogonal) — so the layer's edge
   * type still decides the shape, and an edge's own `shape` still wins.
   *
   * Call it once positions have settled. Pass `{}` to drop this layout's
   * geometry (a run that routed nothing).
   */
  setLayoutGeometry(layout: { readonly id: string }, geometry: LayoutGeometry): void {
    const touched = this.layoutGeometryEdgeIds();
    this.layoutGeometry = geometry;
    this.layoutGeometryOwner = geometry.routes || geometry.frame ? layout : null;
    this.rerenderLayoutGeometry(touched);
  }

  /** Drop the layout geometry, whoever wrote it, and redraw the edges it touched. */
  clearLayoutGeometry(): void {
    if (this.layoutGeometryOwner === null) return;
    const touched = this.layoutGeometryEdgeIds();
    this.layoutGeometry = {};
    this.layoutGeometryOwner = null;
    this.rerenderLayoutGeometry(touched);
  }

  /** Edges the current geometry affects: the routed ones, or all of them under a frame. */
  private layoutGeometryEdgeIds(): Iterable<string> | 'all' {
    if (this.layoutGeometry.frame) return 'all';
    return this.layoutGeometry.routes ? [...this.layoutGeometry.routes.keys()] : [];
  }

  private rerenderLayoutGeometry(before: Iterable<string> | 'all'): void {
    const after = this.layoutGeometryEdgeIds();
    if (before === 'all' || after === 'all') {
      for (const edge of this.store.edges()) this.rerenderEdge(edge.id);
    } else {
      const ids = new Set(before);
      for (const id of after) ids.add(id);
      for (const id of ids) this.rerenderEdge(id);
    }
    this.events.emit('style:changed', { scope: 'edge' });
  }

  /**
   * Patch the layer-level state *catalogues* (`options.node.state` /
   * `options.edge.state`) — the named overlays applied while a state is active
   * (`hover`, `selected`, …). Entries are merged by name (shallow, per the
   * `setNodeDefaults` contract: declare a full `NodeStyle` / `EdgeStyle` to
   * replace an entry; spread the prior value to patch one field). Re-renders
   * every node/edge so active states pick up the new appearance immediately.
   *
   * This is the runtime counterpart to the construction-time
   * `DEFAULT_NODE_STATES` / `DEFAULT_EDGE_STATES` merge — there was no setter
   * for state overlays before. Used by `GraphCanvas.update()` to live-patch
   * the state catalogue (e.g. theme the `selected` ring colour).
   */
  setStateConfigs(patch: {
    node?: Record<string, NodeStyle>;
    edge?: Record<string, EdgeStyle>;
  }): void {
    if (patch.node) {
      this.nodeOption = {
        ...this.nodeOption,
        state: { ...(this.nodeOption?.state ?? {}), ...patch.node },
      };
    }
    if (patch.edge) {
      this.edgeOption = {
        ...this.edgeOption,
        state: { ...(this.edgeOption?.state ?? {}), ...patch.edge },
      };
    }
    this.redraw();
    this.events.emit('style:changed', { scope: 'state' });
  }

  /**
   * Live-update entry point. Dispatches a `GraphLayerOptions` slice to the
   * concrete setters: `node.style` → {@link setNodeDefaults}, `edge.style` →
   * {@link setEdgeDefaults}, `node.state` / `edge.state` →
   * {@link setStateConfigs}. Called by `GraphCanvas.update()` per id.
   */
  setOptions(patch: Partial<GraphLayerOptions>): void {
    // A key present but `undefined` is an undo back to before the first hide.
    if ('hiddenTypes' in patch) this.setHiddenTypes(patch.hiddenTypes ?? { node: [], edge: [] });
    if ('filter' in patch) this.setFilter(patch.filter);
    if ('exportSkipTypes' in patch) this.exportSkip = new Set(patch.exportSkipTypes ?? []);
    if (patch.node?.style) this.setNodeDefaults(patch.node.style as Partial<NodeStyle>);
    if (patch.edge?.style) this.setEdgeDefaults(patch.edge.style as Partial<EdgeStyle>);
    if (patch.node?.state || patch.edge?.state) {
      this.setStateConfigs({
        node: patch.node?.state as Record<string, NodeStyle> | undefined,
        edge: patch.edge?.state as Record<string, EdgeStyle> | undefined,
      });
    }

    // Per-type structure / styling templates + bindings — merge and re-render.
    let templatesChanged = false;
    if (patch.nodeStructureTemplates) {
      this.nodeStructures = { ...this.nodeStructures, ...patch.nodeStructureTemplates };
      templatesChanged = true;
    }
    if (patch.nodeStylingTemplates) {
      this.nodeStylings = { ...this.nodeStylings, ...patch.nodeStylingTemplates };
      templatesChanged = true;
    }
    if (patch.nodeTypes) {
      this.nodeTypes = { ...this.nodeTypes, ...patch.nodeTypes };
      templatesChanged = true;
    }
    if (patch.edgeTypes) {
      this.edgeTypes = { ...this.edgeTypes, ...patch.edgeTypes };
      templatesChanged = true;
    }
    if (patch.iconSet) {
      this.iconSet = { ...this.iconSet, ...patch.iconSet };
      this.iconUrls.clear();
      this.warnedIcons.clear();
      templatesChanged = true;
    }
    if (templatesChanged && this.mounted) this.redraw();
  }

  /**
   * Hide whole node / edge types ({@link GraphLayerOptions.hiddenTypes}). A list
   * left out keeps its current value. Prefer writing the option through
   * `canvas.update`, which records it; this applies it to the store.
   */
  setHiddenTypes(types: { node?: readonly string[]; edge?: readonly string[] }): void {
    const current = this.store.hiddenTypes();
    this.store.setTypesHidden(types.node ?? current.node, types.edge ?? current.edge);
  }

  /** The node and edge types currently hidden whole. */
  get hiddenTypes(): { node: string[]; edge: string[] } {
    const { node, edge } = this.store.hiddenTypes();
    return { node: [...node], edge: [...edge] };
  }

  /** Read-only snapshot of the current node template style (resolved per node at render). */
  get nodeDefaults(): ResolvableNodeStyle<GraphNode> | undefined {
    return this.nodeOption?.style;
  }

  /** Read-only snapshot of the current edge template style. */
  get edgeDefaults(): ResolvableEdgeStyle<GraphEdge> | undefined {
    return this.edgeOption?.style;
  }

  // ─── State sugar ──────────────────────────────────────────────────────────
  //
  // Interaction state is owned by the `GraphStore` (presence compartment) — set
  // it via `layer.store.addNodeState` / `removeNodeState` / `clearNodeState`
  // (+ edge variants). The layer only adds graph-domain *sugar* that composes
  // several store writes; the layer itself holds no state.

  /**
   * Highlight a node together with its neighbours (in `dir`) and incident edges
   * — adds the runtime state `state` to all of them in a single
   * {@link GraphStore.batch}, so the whole neighbourhood repaints in one flush.
   * No-op if the seed id is unknown. Clear with `store.clearNodeState(state)` +
   * `store.clearEdgeState(state)`.
   *
   * @param id    Seed node id.
   * @param dir   Adjacency direction for neighbours + incident edges. Default `'both'`.
   * @param state Runtime state name to apply. Default `'highlighted'`.
   */
  highlightNeighbourhood(
    id: string,
    dir: EdgeDirection = 'both',
    state = 'highlighted',
  ): void {
    if (!this.store.hasNode(id)) return;
    this.store.batch(() => {
      this.store.addNodeState(id, state);
      for (const nb of this.store.neighborsOf(id, dir)) this.store.addNodeState(nb, state);
      for (const e of this.store.edgesOf(id, dir)) this.store.addEdgeState(e.id, state);
    });
  }

  // ─── Hit testing (placeholder) ───────────────────────────────────────────

  /**
   * Placeholder hit test — returns `null` until proper hit testing wires up
   * in a later phase (likely via the canvas hit-test pipeline reading the
   * renderer's shape registry).
   */
  hitTest(_worldX: number, _worldY: number): WorldLayerHit | null {
    return null;
  }

  // ─── Internals: data → spec translation ─────────────────────────────────

  /**
   * Resolve the active node hints — merges base `node.data` hints (legacy)
   * and v3 `node.style` with each active state's overlay (legacy + v3),
   * resolving layer-side resolver functions against the current node.
   *
   * Precedence (lowest → highest):
   * 1. layer `node.style` (resolved against GraphNode, adapted)
   * 2. `node.data` (legacy hints)
   * 3. per-node `node.style` (concrete NodeStyle, adapted)
   * 4. For each active state name in `node.states[]`:
   *    a. layer legacy `nodeStateConfigs[name]` (resolved)
   *    b. layer v3 `node.state[name]` (resolved against GraphNode, adapted)
   *    c. per-node `node.state[name]` (concrete NodeStyle, adapted)
   */
  /**
   * Resolve the final flat NodeStyle for a node by merging contributions from
   * the layer-level template (`options.node.style`), the per-node `style`,
   * and every active state's layer + per-node overlay. Object.assign order
   * encodes precedence (later wins).
   *
   * Exposed publicly so behaviours (NodeScaleLODBehaviour, label collision,
   * minimap, etc.) can read the same effective style the renderer sees,
   * without duplicating the merge logic.
   */
  resolveNodeStyle(node: GraphNode): Partial<NodeStyle> {
    const merged: Partial<NodeStyle> = {};
    assignNodeStyle(merged, this.themeNodeDefaults);
    if (this.nodeOption?.style) {
      assignNodeStyle(merged, resolveNodeStyleFields(this.nodeOption.style, node));
    }
    // Per-type template (structure + styling + bindings) sits above the layer
    // template and below per-node style: a node of a bound `type` gets its
    // card/simple skeleton + role-resolved colours, still overridable per node.
    const binding = this.nodeTypes && node.type ? this.nodeTypes[node.type] : undefined;
    const typed = binding ? this.resolveTypeBinding(node, binding) : undefined;
    // A group frame's theme colours sit above the layer template and below its
    // type binding and its own `style`, so either of those can colour a frame.
    // Not `isGroupNode`: that resolves through here.
    const own = (node.style as Partial<NodeStyle> | undefined) ?? {};
    if ((own.group ?? typed?.group ?? merged.group) !== undefined) {
      assignNodeStyle(merged, this.groupThemeStyle);
    }
    if (typed) assignNodeStyle(merged, typed);
    assignNodeStyle(merged, own);

    const activeStates = this.store.nodeStatesOf(node.id);
    if (activeStates.length > 0) {
      const perNodeCatalogue = node.state as Readonly<Record<string, NodeStyle>> | undefined;
      for (const name of activeStates) {
        const layerOverlay = this.nodeOption?.state?.[name];
        if (layerOverlay) {
          assignNodeStyle(merged, resolveNodeStyleFields(layerOverlay, node));
        }
        // The type's own override for this state sits between the layer's
        // (shared by every type) and the node's own.
        const typeLabel = binding?.states?.[name]?.label;
        if (typeLabel !== undefined) {
          assignNodeStyle(merged, { labelText: interpolate(typeLabel, node) });
        }
        const perNodeOverlay = perNodeCatalogue?.[name];
        if (perNodeOverlay) assignNodeStyle(merged, perNodeOverlay);
      }
    }

    // Apply the unified `style.size` override. Done here (not in `nodeSpec`)
    // so every consumer of the resolved style — `boundsOfNode`, D3's
    // collide.radius callback (which reads `style.shape.radius` directly off
    // a `resolveNodeStyle` result), and ELK's bounds query — observes the
    // same normalized geometry. Skips shape kinds with no canonical size axis
    // (polygon, custom) and is a no-op when `size` is undefined.
    if (merged.size !== undefined) {
      // Synthesize a default circle shape when `size` is set but no `shape`
      // was contributed by template / per-node / state overlays — keeps the
      // contract "setting `size` resizes the node" honest in the no-shape
      // case (which still flows through `nodeSpec`'s default circle).
      const baseShape: NodeShapeOptions =
        merged.shape ?? ({ kind: 'circle', radius: 0 } as NodeShapeOptions);
      const normalized = normalizeShapeSize(baseShape, merged.size);
      if (normalized !== baseShape || merged.shape === undefined) {
        (merged as { shape?: NodeShapeOptions }).shape = normalized;
      }
    }

    return merged;
  }

  /** Sibling of {@link resolveNodeStyle} for edges. Public for the same reason. */
  /**
   * Order: layer template → the edge's type ({@link GraphLayerOptions.edgeTypes})
   * → layout geometry → the edge's own `style` → active states. Every field
   * merges shallowly except `shape`, which merges field by field, so an edge
   * that sets only `shape.waypoints` keeps the layer's `pathType`. See
   * {@link setLayoutGeometry} for when a route applies.
   */
  resolveEdgeStyle(edge: GraphEdge): Partial<EdgeStyle> {
    const merged: { -readonly [K in keyof EdgeStyle]?: EdgeStyle[K] } = { ...this.themeEdgeDefaults };
    const template = this.edgeOption?.style
      ? resolveEdgeStyleFields(this.edgeOption.style, edge)
      : undefined;
    if (template) Object.assign(merged, template);
    const typed = this.edgeTypeStyle(edge);
    if (typed) Object.assign(merged, typed);
    const own = edge.style as Partial<EdgeStyle> | undefined;
    if (own) Object.assign(merged, own);
    // Theme roles merge across every contribution (a state's into the base's), not replace.
    let roles: Partial<Record<EdgeColorField, string>> = { ...template?.colorRoles, ...typed?.colorRoles, ...own?.colorRoles };
    const base = typed?.shape ? { ...template?.shape, ...typed.shape } : template?.shape;
    const shape = this.resolveEdgeShape(edge.id, base, own?.shape);
    if (shape) merged.shape = shape;

    const activeStates = this.store.edgeStatesOf(edge.id);
    if (activeStates.length > 0) {
      const perEdgeCatalogue = edge.state as Readonly<Record<string, EdgeStyle>> | undefined;
      const overlay = (o: Partial<EdgeStyle>): void => {
        const before = merged.shape;
        Object.assign(merged, o);
        if (o.shape && before) merged.shape = { ...before, ...o.shape };
        if (o.colorRoles) roles = { ...roles, ...o.colorRoles };
      };
      for (const name of activeStates) {
        const layerOverlay = this.edgeOption?.state?.[name];
        if (layerOverlay) overlay(resolveEdgeStyleFields(layerOverlay, edge));
        const perEdgeOverlay = perEdgeCatalogue?.[name];
        if (perEdgeOverlay) overlay(perEdgeOverlay);
      }
    }
    const palette = this.themePalette as Readonly<Record<string, number | undefined>>;
    for (const [field, role] of Object.entries(roles) as [EdgeColorField, string][]) {
      const colour = palette[role];
      if (typeof colour === 'number') merged[field] = colour;
    }
    if (Object.keys(roles).length > 0) merged.colorRoles = roles;
    return merged;
  }

  /** The style {@link GraphLayerOptions.edgeTypes} keys to this edge's `type`, if any. */
  private edgeTypeStyle(edge: GraphEdge): Partial<EdgeStyle> | undefined {
    return edge.type === undefined ? undefined : this.edgeTypes[edge.type];
  }

  /**
   * Merge an edge's `shape`: template, then the layout's route and frame, then
   * the edge's own fields.
   *
   * The route applies only when the requested `pathType` (the edge's, else the
   * template's) is unset or of the route's family. Then a requested type that
   * draws through waypoints keeps itself, and one that ignores them yields to
   * the route's type; the edge's own `waypoints` still beat the route's. A
   * polar path type takes the frame's origin unless the edge sets its own.
   */
  private resolveEdgeShape(
    edgeId: string,
    template: EdgeShapeOptions | undefined,
    own: EdgeShapeOptions | undefined,
  ): EdgeShapeOptions | undefined {
    const route = this.layoutGeometry.routes?.get(edgeId);
    const frame = this.layoutGeometry.frame;
    if (!route && !frame) return template && own ? { ...template, ...own } : (own ?? template);

    const shape: MutableEdgeShape = { ...template, ...own };
    const requested = shape.pathType;
    if (route) {
      const family = requested === undefined ? undefined : EDGE_FAMILY[requested];
      if (requested === undefined || (family !== undefined && family === EDGE_FAMILY[route.pathType])) {
        shape.pathType =
          requested !== undefined && DRAWS_THROUGH_WAYPOINTS.has(requested) ? requested : route.pathType;
        shape.waypoints = own?.waypoints ?? route.waypoints;
      }
    }
    if (frame && shape.pathType && POLAR_PATH_TYPES.has(shape.pathType) && own?.pathStyleOpts?.['origin'] === undefined) {
      shape.pathStyleOpts = { ...shape.pathStyleOpts, origin: frame.origin };
    }
    return shape;
  }

  /**
   * Build the renderer-facing shape spec from the resolved {@link NodeStyle}.
   * Geometry is driven by the discriminated `style.shape` union; paint comes
   * from the flat `bg*` fields.
   *
   * The `kind` discriminator and any spec params on `style.shape` pass
   * straight through to the renderer, so any shape registered via
   * `canvas.primitives.registerShape(name, ctor)` is usable by name — built-
   * ins (`rect` / `circle` / `arc` / `regular-polygon` / `star` / `polygon`)
   * and custom shapes alike. An unknown `kind` errors loudly in the
   * renderer's `addShape` rather than silently falling back to a circle.
   */
  /**
   * Local AABB for `node`'s resolved shape. Delegates to the registered
   * shape's `static boundsOf` via `PrimitivesRenderer.boundsOfSpec`, so
   * built-in and custom shape kinds flow through the same hook.
   *
   * Returns `undefined` when:
   * - the renderer isn't mounted yet,
   * - the resolved `style.shape.kind` isn't registered, or
   * - the registered ctor doesn't implement `boundsOf`.
   *
   * The returned rect is in the shape's local (centre-relative) frame —
   * `node.position` is *not* baked in. Consumers that only need a size
   * read `width` / `height`; consumers that need world-space corners
   * offset by `node.position` themselves.
   *
   * Used by `MiniMapLayer` to estimate node footprint before the source
   * renderer mounts and by `ElkLayout` (and other layouts) to read node
   * sizes for layout-time placement — both without switching over a
   * closed shape-kind enum.
   */
  boundsOfNode(node: GraphNode): Rect | undefined {
    if (!this._renderer) return undefined;
    return this._renderer.boundsOfSpec(this.nodeSpec(node));
  }

  /**
   * World-space AABB of everything currently **visible** on this layer — the
   * "fit to content" rect. Overrides {@link WorldLayer.getBounds} to exclude
   * effectively-hidden elements deterministically (explicitly-hidden nodes/edges
   * and collapsed-group descendants), rather than depending on the renderer's
   * scene-graph bounds semantics for `visible: false` display objects.
   *
   * @param opts `includeHidden: true` unions hidden elements back in (default
   *   `false`). `ids` measures only those nodes (no edges) — the box a
   *   "frame these" action fits; it returns `null`, never the scene-graph
   *   fallback, when none of them can be measured. Otherwise falls back to the
   *   base scene-graph bounds before the renderer mounts or when nothing
   *   visible is aggregated.
   */
  /**
   * World-space AABB of this layer's content, or `null` when there is nothing
   * to measure — an empty graph, or a layer whose renderer hasn't mounted.
   *
   * `null` rather than a zero rect because callers fit the camera to this: a
   * zero rect produces a nonsense camera, whereas `null` lets them skip the fit
   * (`docs/renderer-split-design.md` D3).
   */
  override getBounds(opts?: { includeHidden?: boolean; ids?: Iterable<string> }): Rect | null {
    const includeHidden = opts?.includeHidden ?? false;
    const only = opts?.ids ? new Set(opts.ids) : null;
    const renderer = this._renderer;
    if (!renderer) return only ? null : super.getBounds();

    // Drain pending mutations so the event stream (and anything it derives,
    // e.g. group frames) is consistent before measuring. Note this is *not*
    // what makes the node boxes fresh — those are read straight from the
    // store below (no-op when nothing is pending).
    this.store.flush();

    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    let any = false;
    const union = (r: Rect | null): void => {
      if (!r) return;
      any = true;
      if (r.x < minX) minX = r.x;
      if (r.y < minY) minY = r.y;
      if (r.x + r.width > maxX) maxX = r.x + r.width;
      if (r.y + r.height > maxY) maxY = r.y + r.height;
    };

    for (const node of this.store.nodes()) {
      if (only && !only.has(node.id)) continue;
      if (!includeHidden && !this.store.isNodeVisible(node.id)) continue;
      // **Store-derived, deterministic** (autofit RFC §7): built from the node's
      // own spec, so it is always fresh and needs no projection. The
      // `getShapeWorldBounds` projection used to be read here, and with
      // `flushMode: 'frame'` a one-shot layout's synchronous `end → fitView`
      // could measure the pre-layout (stacked) specs → a near-zero box →
      // runaway zoom (the 4400 %/"nodes aren't rendering" symptom). Projection
      // is now only the fallback for an unregistered shape kind.
      //
      // The offset is the spec's **render origin** (`spec.x`/`spec.y`), never
      // `store.getPosition`. `boundsOf` is origin-relative, and that origin is
      // per kind: centre for `circle`, top-left for `rect` and `composite`.
      // `nodeSpec` already reconciles the two via `shapeRenderXY`, so reading
      // the origin back off the spec is what keeps the measured box and the
      // painted shape in the same place. Adding the raw position instead put
      // every composite's box half a card right and down — the camera then
      // framed that phantom offset and clipped the real card off the left
      // edge, which is what "auto-fit crops the graph" was.
      // See rfc:fix-2026-09-13-autofit-crops-composite-graphs.
      const spec = this.nodeSpec(node) as BaseShapeSpec & { x: number; y: number };
      const local = renderer.boundsOfSpec(spec);
      if (local) {
        union({ x: spec.x + local.x, y: spec.y + local.y, width: local.width, height: local.height });
      } else {
        union(renderer.getShapeWorldBounds(node.id));
      }
    }
    for (const edge of only ? [] : this.store.edges()) {
      if (!includeHidden && !this.store.isEdgeVisible(edge.id)) continue;
      const poly = renderer.getConnectorPolyline(edge.id);
      if (!poly || poly.length === 0) continue;
      for (const p of poly) union({ x: p.x, y: p.y, width: 0, height: 0 });
    }

    if (!any) return only ? null : super.getBounds();
    return { x: minX, y: minY, width: maxX - minX, height: maxY - minY };
  }

  // ─── Visibility (hide / show) ─────────────────────────────────────────────
  //
  // Convenience wrappers over the store so callers that already hold the layer
  // (they call `focusNode` / `focusEdges`) don't reach into the store. The store
  // owns the effective-visibility rule + events; the renderer culls hidden
  // elements via the `visible` flag in `nodeSpec` / `edgeSpec`, and the
  // node-hide path cascades to incident edges through the store's
  // `node:visibility` handler above.

  /** Hide a node (culls it + its incident edges). Delegates to the store. */
  hideNode(id: string): void {
    this.store.hideNode(id);
  }

  /** Show a previously-hidden node. Delegates to the store. */
  showNode(id: string): void {
    this.store.showNode(id);
  }

  /** Flip a node's hidden flag. Returns the resulting hidden state. */
  toggleNodeHidden(id: string): boolean {
    return this.store.toggleNodeHidden(id);
  }

  /** True iff the node is explicitly hidden. */
  isNodeHidden(id: string): boolean {
    return this.store.isNodeHidden(id);
  }

  /** Effective visibility of a node (live and not explicitly hidden). */
  isNodeVisible(id: string): boolean {
    return this.store.isNodeVisible(id);
  }

  /** Hide many nodes in one batch → one paint. */
  hideNodes(ids: Iterable<string>): void {
    this.store.hideNodes(ids);
  }

  /** Show many nodes in one batch → one paint. */
  showNodes(ids: Iterable<string>): void {
    this.store.showNodes(ids);
  }

  /** Hide an edge. Delegates to the store. */
  hideEdge(id: string): void {
    this.store.hideEdge(id);
  }

  /** Show a previously-hidden edge. Delegates to the store. */
  showEdge(id: string): void {
    this.store.showEdge(id);
  }

  /** Flip an edge's hidden flag. Returns the resulting hidden state. */
  toggleEdgeHidden(id: string): boolean {
    return this.store.toggleEdgeHidden(id);
  }

  /** True iff the edge's explicit hidden flag is set. */
  isEdgeHidden(id: string): boolean {
    return this.store.isEdgeHidden(id);
  }

  /** Effective visibility of an edge (not hidden and both endpoints visible). */
  isEdgeVisible(id: string): boolean {
    return this.store.isEdgeVisible(id);
  }

  /** Hide many edges in one batch → one paint. */
  hideEdges(ids: Iterable<string>): void {
    this.store.hideEdges(ids);
  }

  /** Show many edges in one batch → one paint. */
  showEdges(ids: Iterable<string>): void {
    this.store.showEdges(ids);
  }

  /** Clear every explicit hidden flag (nodes + edges). */
  showAllHidden(): void {
    this.store.showAllHidden();
  }

  // ─── Group visibility (node + parentId subtree) ─────────────────────────────
  //
  // A "group" today is a container node (`isGroupNode` / `style.group`) whose
  // members are its `parentId` descendants — there is no separate groups
  // collection yet (that's the future bubble-sets model). Unlike {@link hideNode}
  // (which hides only the node — no parentId cascade, decision 9), the group
  // methods deliberately hide/show the container **and its whole subtree** so a
  // group vanishes/returns as a unit. Each call is one batch → one paint;
  // incident edges auto-hide via the endpoint cascade. `showGroup(s)` reveals the
  // entire subtree unconditionally (the clean inverse; re-hide specific members
  // after if needed).

  /** Hide a group node and all its `parentId` descendants. One batch → one paint. */
  hideGroup(id: string): void {
    this.hideGroups([id]);
  }

  /** Show a group node and all its `parentId` descendants. One batch → one paint. */
  showGroup(id: string): void {
    this.showGroups([id]);
  }

  /**
   * Flip a group's visibility by the container node's state — hides the whole
   * subtree when it becomes hidden, shows it when it becomes visible. Returns the
   * resulting hidden state of the group node.
   */
  toggleGroupHidden(id: string): boolean {
    if (this.store.isNodeHidden(id)) {
      this.showGroup(id);
      return false;
    }
    this.hideGroup(id);
    return true;
  }

  /** Hide many groups (each container + its subtree) in one batch → one paint. */
  hideGroups(ids: Iterable<string>): void {
    const transitioned: string[] = [];
    this.store.batch(() => {
      for (const id of ids) {
        if (!this.store.isNodeHidden(id)) transitioned.push(id); // container flips hidden
        this.store.hideNode(id);
        for (const descendant of this.store.descendantsOf(id)) this.store.hideNode(descendant);
      }
    });
    // Announce group-level toggles after the store flush (post-paint), one per
    // container that actually changed. Derived from the store — no cache.
    for (const groupId of transitioned) this.events.emit('group:visibility', { groupId, hidden: true });
  }

  /** Show many groups (each container + its subtree) in one batch → one paint. */
  showGroups(ids: Iterable<string>): void {
    const transitioned: string[] = [];
    this.store.batch(() => {
      for (const id of ids) {
        if (this.store.isNodeHidden(id)) transitioned.push(id); // container flips visible
        this.store.showNode(id);
        for (const descendant of this.store.descendantsOf(id)) this.store.showNode(descendant);
      }
    });
    for (const groupId of transitioned) this.events.emit('group:visibility', { groupId, hidden: false });
  }

  /**
   * Whether a group container is currently hidden. **Derived** from the
   * container node's hidden flag (the source of truth), so it can't drift — no
   * cached group index. `id` should be a group container node id; for a
   * non-group node this simply reports that node's hidden state.
   */
  isGroupHidden(id: string): boolean {
    return this.store.isNodeHidden(id);
  }

  /**
   * Ids of every currently-hidden **group container** — a UI ("hidden groups"
   * panel) helper so callers don't hand-roll the derivation. Computed on demand
   * from `store.hiddenNodes()` ∩ group nodes (not a maintained index, so always
   * correct); recompute it on the store's `node:visibility` event rather than
   * every render. If your app already tracks its group ids, intersecting them
   * with `store.hiddenNodes()` is cheaper than this `isGroupNode` scan.
   */
  hiddenGroups(): string[] {
    const out: string[] = [];
    for (const id of this.store.hiddenNodes()) {
      const node = this.store.getNode(id);
      if (node && this.isGroupNode(node)) out.push(id);
    }
    return out;
  }

  // ─── Viewport framing ─────────────────────────────────────────────────────

  /**
   * Centre the camera on a set of nodes — pan so the midpoint of their
   * positions sits at the viewport centre, **without changing zoom**. Unknown
   * ids are skipped; a no-op when none resolve or the layer isn't mounted.
   *
   * Graph-domain sugar over the geometry-only {@link Camera.centerOn}: it
   * resolves ids → positions so callers (e.g. a "focus on node" context-menu
   * action) don't have to. Focus locates a target; zooming stays a separate,
   * explicit gesture (wheel / pinch / fit-to-content).
   *
   * @param ids  Node ids to centre on.
   * @param opts `includeHidden: true` also considers explicitly-hidden nodes
   *   (default `false` — hidden nodes are skipped so framing tracks what's
   *   visible).
   */
  focusNodes(ids: Iterable<string>, opts?: { includeHidden?: boolean }): void {
    const includeHidden = opts?.includeHidden ?? false;
    const pts: Array<{ x: number; y: number }> = [];
    for (const id of ids) {
      if (!includeHidden && this.store.isNodeHidden(id)) continue;
      const pos = this.store.getPosition(id);
      if (pos) pts.push(pos);
    }
    this.centerOnPoints(pts);
  }

  /**
   * Centre the camera on a single node, optionally zooming in. Sugar over
   * {@link focusNodes} for the common "focus on this node" action.
   *
   * Camera-only: it moves the view, nothing else. Selecting / highlighting the
   * node is a separate, opt-in concern (a `ClickSelectBehaviour`) the caller
   * composes — focus stays orthogonal to selection.
   *
   * @param id        Node id to centre on.
   * @param opts.zoom Minimum zoom: the camera zooms *in* to at least this
   *   scale, but never zooms out (a no-op if already closer). Omit for a pure
   *   pan at the current zoom.
   */
  focusNode(id: string, opts?: { zoom?: number; includeHidden?: boolean }): void {
    this.focusNodes([id], { includeHidden: opts?.includeHidden ?? false });
    const camera = this.ctx?.camera;
    if (camera && opts?.zoom !== undefined) {
      camera.setZoom(Math.max(camera.scale, opts.zoom));
    }
  }

  /**
   * Centre the camera on a set of edges — pan so the midpoint of their
   * endpoints sits at the viewport centre, **without changing zoom**. Unknown
   * ids (or edges with an unplaced endpoint) are skipped; a no-op when none
   * resolve or the layer isn't mounted.
   *
   * @param ids  Edge ids to centre on.
   * @param opts `includeHidden: true` also considers effectively-hidden edges
   *   (default `false` — hidden edges, including those hidden because an
   *   endpoint is, are skipped).
   */
  focusEdges(ids: Iterable<string>, opts?: { includeHidden?: boolean }): void {
    const includeHidden = opts?.includeHidden ?? false;
    const pts: Array<{ x: number; y: number }> = [];
    for (const id of ids) {
      const edge = this.store.getEdge(id);
      if (!edge) continue;
      if (!includeHidden && !this.store.isEdgeVisible(id)) continue;
      const a = this.store.getPosition(edge.source);
      const b = this.store.getPosition(edge.target);
      if (a) pts.push(a);
      if (b) pts.push(b);
    }
    this.centerOnPoints(pts);
  }

  /** Pan the camera to the centre of the AABB spanning `pts`. No-op if empty / unmounted. */
  private centerOnPoints(pts: ReadonlyArray<{ x: number; y: number }>): void {
    const camera = this.ctx?.camera;
    if (!camera || pts.length === 0) return;
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    for (const p of pts) {
      minX = Math.min(minX, p.x);
      minY = Math.min(minY, p.y);
      maxX = Math.max(maxX, p.x);
      maxY = Math.max(maxY, p.y);
    }
    camera.centerOn((minX + maxX) / 2, (minY + maxY) / 2);
  }

  private nodeSpec(node: GraphNode): BaseShapeSpec {
    const style = this.resolveNodeStyle(node);
    let shape: NodeShapeOptions = style.shape ?? { kind: 'circle', radius: 10 };
    let pos = node.position ?? { x: 0, y: 0 };

    // Group projection — frame-size / position recompute for expanded
    // auto-fit groups, and zIndex push-back so descendants paint on top.
    // Collapsed groups skip the recompute and project as a regular node;
    // children are hidden separately via the `visible: false` branch below.
    const group = style.group;
    const collapsedFrame = group !== undefined && this.isCollapsedGroup(node);
    if (group && !collapsedFrame) {
      const fitted = this.projectGroupShape(node.id, shape, group, pos);
      shape = fitted.shape;
      pos = fitted.pos;
    }

    // A closed frame takes its silhouette's own minimal form — the shape
    // decides what "closed" looks like for its geometry (a `tabbed-rect`
    // becomes its tab; a `rect` has no reduced form and keeps its size). The
    // node can describe the closed look itself instead: a `state.collapsed`
    // overlay declaring a `shape` has already won the style resolution above,
    // and opts out of the minimal form entirely.
    if (collapsedFrame && !this.collapsedOverlayDeclaresShape(node)) {
      const minimal = this._renderer?.collapsedShapeSpec(shape);
      if (minimal) shape = { ...shape, ...minimal } as NodeShapeOptions;
    }

    // Fit the silhouette around its own title — a folder frame widens its tab
    // to the text it carries. The layer measures (it owns the label + font);
    // the shape decides what the measurement does to its geometry.
    shape = this.fitShapeToLabel(shape, style, node);

    // Visibility — a node is culled when any ancestor is a collapsed group, or
    // when it is explicitly hidden (first-class per-element visibility). We
    // still emit a spec (so decorations / size are valid for any incident edge
    // re-route math against the node), but with `visible: false` so the
    // renderer skips drawing AND hit-testing it.
    // One question, one authority: the store's rule already folds in the
    // explicit flag, the collapsed-ancestor term this layer publishes, and the
    // placement term. Recomputing any of them here is how the canvas and the
    // minimap drifted apart in the first place.
    const culled = !this.store.isNodeVisible(node.id);

    // Project the resolved style into a `ShapeFill` for the renderer.
    // Layers stack bottom-up:
    //   1. `bgFill` — `number` (shorthand solid), single `ShapeFillLayer`,
    //      or `ReadonlyArray<ShapeFillLayer>`. Arrays are passed through
    //      so consumers can express e.g. tint + glow / image-cover +
    //      colour-wash compositions directly.
    //   2. `style.image` — projects 1:1 to a `kind: 'image'` layer. The
    //      canvas renderer cover-fits the texture into the silhouette.
    //   3. `style.icon` — projects verbatim to a `glyph` / `svg` /
    //      `svg-url` layer. The discriminated union mirrors
    //      `ShapeFillLayer` field-for-field.
    // The fast path (no image, no icon, `bgFill` is a number) collapses
    // to the bare-number shorthand so simple solid nodes stay cheap.
    const bg = style.bgFill;
    const hasImage = style.image !== undefined;
    // A `named` icon resolves through `iconSet` into a drawable layer; an unknown
    // name resolves to nothing, so the node is drawn as if it had no icon.
    const iconLayer = style.icon !== undefined ? this.resolveIconLayer(style.icon) : undefined;
    const hasIcon = iconLayer !== undefined;
    // A shape option may declare its own `fill` — `composite` does, and the
    // designer's compiled cards rely on it. `bgFill` is the per-node override;
    // when it is absent the shape's own fill stands. This mirrors how `stroke`
    // already cascades below (assigned only when `bgStrokeColor` is set), and
    // without it a declared `fill` was silently replaced by `undefined` —
    // leaving an unfilled card, and, under `clip`, an empty clip mask that
    // erased every part. See rfc:fix-2026-09-13-composite-card-renders-as-bare-outline.
    const shapeFill = (shape as { fill?: number | ReadonlyArray<ShapeFillLayer> }).fill;
    let fill: number | ReadonlyArray<ShapeFillLayer> | undefined;
    if (!hasImage && !hasIcon && typeof bg === 'number') {
      fill = bg;
    } else if (bg === undefined && !hasImage && !hasIcon) {
      fill = shapeFill;
    } else {
      const layers: ShapeFillLayer[] = [];
      if (typeof bg === 'number') {
        layers.push({ kind: 'solid', color: bg });
      } else if (Array.isArray(bg)) {
        for (const l of bg) layers.push(l as ShapeFillLayer);
      } else if (bg !== undefined) {
        layers.push(bg as ShapeFillLayer);
      }
      if (style.image !== undefined) {
        const img = style.image;
        layers.push({
          kind: 'image',
          url: img.url,
          ...(img.alpha !== undefined ? { alpha: img.alpha } : {}),
          ...(img.fit !== undefined ? { fit: img.fit } : {}),
          ...(img.padding !== undefined ? { padding: img.padding } : {}),
        });
      }
      if (iconLayer !== undefined) {
        layers.push(iconLayer);
      }
      fill = layers.length > 0 ? layers : undefined;
    }

    const bgStrokeWidth = style.bgStrokeWidth ?? 0;
    const stroke =
      style.bgStrokeColor !== undefined && bgStrokeWidth > 0
        ? {
            color: style.bgStrokeColor,
            width: bgStrokeWidth,
            alignment: style.bgStrokeAlignment ?? 'outside',
            ...(style.bgStrokeAlpha !== undefined ? { alpha: style.bgStrokeAlpha } : {}),
            ...(style.bgStrokeDashArray ? { dashArray: style.bgStrokeDashArray } : {}),
            ...(style.bgStrokeDashOffset !== undefined ? { dashOffset: style.bgStrokeDashOffset } : {}),
          }
        : undefined;

    // Compute the effective zIndex. Expanded group nodes paint underneath
    // their descendants by default (`behindChildren !== false`); subtract
    // one from any declared zIndex so children (at zIndex 0 by default)
    // sit on top. Collapsed groups skip this — they render like a regular
    // interactive node.
    const baseZ = (style as { zIndex?: number }).zIndex;
    let zIndex: number | undefined = baseZ;
    // The same condition also picks the **paint plane**. `zIndex` alone can
    // only order a frame among sibling *shapes* — the renderer paints every
    // shape above every connector — so on its own `behindChildren` left a frame
    // covering the edges between its own members. `'backdrop'` is the one
    // stripe below the connectors, which is what makes the promise true.
    // See `docs/rfcs/fix/2026-08-05-group-frame-occludes-edges.md`.
    let plane: 'backdrop' | 'content' = 'content';
    if (group && !collapsedFrame && group.behindChildren !== false) {
      zIndex = (baseZ ?? 0) - 1;
      plane = 'backdrop';
    }

    // Map the canonical `node.position` to the shape's render origin. The
    // `composite` shape draws from its top-left corner (unlike `circle`,
    // centred at (x,y)), so it's shifted by -size/2 to sit centred on `pos`.
    // MUST match the fast-path in `updateNodeShape`, or a position-only update
    // (layout / drag) would place the card differently than a full rebuild
    // (add / hover), making it visibly jump. See {@link shapeRenderXY}.
    const { x, y } = shapeRenderXY(shape, pos);

    const spec = {
      ...(shape as unknown as Record<string, unknown>),
      x,
      y,
      // Always emit `alpha` (default opaque) — same partial-merge reasoning as
      // `visible` below. A transient state (e.g. `dimmed`, `bgAlpha: 0.25`) sets
      // it; when that state clears and the base style doesn't pin `bgAlpha`,
      // omitting the field here would leave the dimmed alpha stuck on the cached
      // spec. Emitting `1` restores opacity on state removal.
      alpha: style.bgAlpha ?? 1,
      // Always emit `fill` — same partial-merge reasoning as `alpha` above and
      // `visible` below. The renderer merges patches onto the cached spec, so
      // omitting the field when `fill` resolves to `undefined` (a style clearing
      // `bgFill` — e.g. a colour-by-label behaviour restoring on disable) would
      // leave the previously-painted fill stuck on the cached spec. Emitting
      // `undefined` lets `applyFill` clear it back to an unfilled silhouette.
      fill,
      ...(stroke ? { stroke } : {}),
      ...(zIndex !== undefined ? { zIndex } : {}),
      // Always emit `plane` — same partial-merge reasoning as `alpha` / `fill` /
      // `visible`. A frame that collapses stops being a backdrop, and omitting
      // the field on that pass would leave a stale `'backdrop'` on the cached
      // spec: a collapsed group node rendering under the edges it terminates.
      plane,
      // Always emit `visible` — the renderer partial-merges patches onto
      // the cached spec, so omitting the field on the "now visible" pass
      // after a collapse → expand (or show) transition would leave the previous
      // `visible: false` in place and the node would stay hidden.
      visible: !culled,
    } as BaseShapeSpec;

    // Cache the node's local render size on the store (silent, derived) so
    // layouts read `node.boundingBox` instead of recomputing this spec — cheap
    // here since the (possibly composite) spec is already built. Skipped
    // pre-mount (no renderer) and for group-projected specs (id-keyed anyway).
    const b = this._renderer?.boundsOfSpec(spec);
    if (b) this.store.setNodeBoundingBox(node.id, { width: b.width, height: b.height });

    return spec;
  }

  /**
   * Build the renderer-facing connector spec from the resolved
   * {@link EdgeStyle}. The three-stage pipeline (anchor → router →
   * pathStyle) is driven by `style.shape.pathType` + the anchor / router
   * options on the same struct; paint comes from the flat `stroke*` fields.
   */
  private edgeSpec(edge: GraphEdge): BaseConnectorSpec {
    const style = this.resolveEdgeStyle(edge);
    const shape = style.shape ?? {};

    const pathType: EdgePathType = shape.pathType ?? 'straight';
    const { router, pathStyle } = pathTypeToRouterPathStyle(pathType);

    const baseAnchor: EdgeAnchor = 'boundary';
    const sourceAnchorName: EdgeAnchor = shape.sourceAnchor ?? baseAnchor;
    const targetAnchorName: EdgeAnchor = shape.targetAnchor ?? baseAnchor;
    const sourceAnchorOpts = shape.sourceAnchorOpts;
    const targetAnchorOpts = shape.targetAnchorOpts;
    const pathStyleOpts = shape.pathStyleOpts ?? {};
    const waypoints = shape.waypoints;

    const strokeColor = style.strokeColor ?? 0x94a3b8;
    const strokeWidth = style.strokeWidth ?? 1.5;
    const alpha = style.strokeAlpha ?? 1;

    const arrowTargetShape = style.arrowTargetShape ?? 'triangle';
    const arrowTargetColor = style.arrowTargetColor ?? strokeColor;

    const sourceAnchorSpec =
      sourceAnchorOpts && Object.keys(sourceAnchorOpts).length > 0
        ? { name: sourceAnchorName, opts: sourceAnchorOpts }
        : sourceAnchorName;
    const targetAnchorSpec =
      targetAnchorOpts && Object.keys(targetAnchorOpts).length > 0
        ? { name: targetAnchorName, opts: targetAnchorOpts }
        : targetAnchorName;

    // When an endpoint sits under a collapsed group ancestor, re-route the
    // connector to that ancestor so the line ends at the visible super-node
    // instead of pointing at a hidden descendant. The store edge is not
    // mutated — `edge.source` / `edge.target` stay authoritative.
    const sourceShapeId = this.effectiveEndpoint(edge.source);
    const targetShapeId = this.effectiveEndpoint(edge.target);

    // Collapse-induced self-loop: an intra-group edge whose both endpoints
    // now resolve to the same collapsed group. Rendering it would produce
    // a degenerate stub at the group's silhouette — visible as a stray
    // segment near the super-node, its label over the frame's tab. Hide it.
    // A member's own self-loop (`airport → airport`) is one too once it is
    // re-routed: only a self-loop drawn on its own node stays. Always emit
    // `visible` so the renderer's partial-merge restores the field on re-expand.
    const isCollapseSelfLoop =
      sourceShapeId === targetShapeId && (sourceShapeId !== edge.source || targetShapeId !== edge.target);

    // First-class visibility: an edge is culled when it is a collapse self-loop
    // OR effectively hidden — explicitly hidden, or either endpoint is hidden
    // (the store owns the rule; `isEdgeVisible` derives it). Emitting
    // `visible: false` keeps it out of both drawing and hit-testing.
    const edgeVisible = !isCollapseSelfLoop && this.store.isEdgeVisible(edge.id);

    return {
      kind: 'connector',
      source: { kind: 'shape', shapeId: sourceShapeId, anchor: sourceAnchorSpec },
      target: { kind: 'shape', shapeId: targetShapeId, anchor: targetAnchorSpec },
      router,
      pathStyle,
      // Always emitted, `undefined` when absent: `updateConnector` merges a
      // partial spec, so an omitted key would keep the previous value — a route
      // cleared from the layout geometry would stay drawn.
      pathStyleOpts: Object.keys(pathStyleOpts).length > 0 ? pathStyleOpts : undefined,
      waypoints: waypoints && waypoints.length > 0 ? waypoints : undefined,
      stroke: {
        color: strokeColor,
        width: strokeWidth,
        ...(style.strokeAlignment !== undefined ? { alignment: style.strokeAlignment } : {}),
        ...(style.strokeDashArray ? { dashArray: style.strokeDashArray } : {}),
        ...(style.strokeDashOffset !== undefined ? { dashOffset: style.strokeDashOffset } : {}),
      },
      alpha,
      visible: edgeVisible,
      // Always emit the marker keys (as `undefined` when off), never omit them.
      // `updateConnector` shallow-merges the spec, so an omitted key would keep a
      // previously-drawn marker — e.g. an edge that first renders with the default
      // `'triangle'` then re-renders with `'none'` (config/layout applied after the
      // first paint, as in the sankey story) would otherwise keep its arrowhead.
      targetMarker: markerSpecFor(
        arrowTargetShape,
        arrowTargetColor,
        style.arrowTargetSize,
        style.arrowTargetAlpha,
        strokeWidth,
      ),
      sourceMarker: markerSpecFor(
        style.arrowSourceShape,
        style.arrowSourceColor ?? strokeColor,
        style.arrowSourceSize,
        style.arrowSourceAlpha,
        strokeWidth,
      ),
    };
  }

  /**
   * Re-render a single node from its current data + active state stack.
   *
   * Prefers `renderer.updateShape` (instance-preserving) over the
   * `removeShape + addShape` fallback so the renderer's per-instance
   * state — `gfxScale` (written by `NodeScaleLODBehaviour`), attached
   * decorations, badges, effects — survives a state toggle. Falls back
   * to remove+add only when the rebuilt spec has a different `kind`,
   * which `updateShape` can't safely handle (the `IShape` class is
   * fixed at construction time).
   */
  private rerenderNode(id: string): void {
    if (!this._renderer) return;
    const node = this.store.getNode(id);
    if (!node) return;
    // Publishing projects: the renderer picks the spec up from the store.
    this.publishSpec(id, this.nodeSpec(node));
    // `syncNodeLabel` / `syncNodeDecorations` / `syncNodeBadges` are
    // idempotent — `setDecoration` / `setBadge` replace a slot whether or
    // not one was already there. Cheap to call in both branches.
    this.syncNodeLabel(id);
    this.syncNodeDecorations(id);
    this.syncNodeEffects(id);
    this.syncNodeBadges(id);
    this.syncGroupSyntheticDecorations(id);
    // Anchors of incident connectors point to this shape — re-route in
    // either branch since the shape's bounds may have changed (size
    // hint shift, kind change, etc.). Goes through `queueIncidentConnectors`
    // so a *collapsed group* also re-routes the edges of its hidden subtree,
    // which terminate on this shape via `effectiveEndpoint`.
    this.queueIncidentConnectors(id);
    this.drainDirtyConnectors();
  }

  /**
   * Re-render a single edge from its current data + active state stack.
   *
   * Always uses `renderer.updateConnector` so `inst.strokeWidthScale`
   * (written by `EdgeScaleLODBehaviour` as `1/cameraScale`) survives the
   * state-driven full-spec replacement. The fresh spec carries the new
   * "base" stroke width; the multiplier applies on top at draw time.
   */
  private rerenderEdge(id: string, stateOnly = false): void {
    if (!this._renderer) return;
    const edge = this.store.getEdge(id);
    if (!edge) return;
    const spec = this.edgeSpec(edge);
    if (!this._renderer.hasConnector(id) && !this.endpointShapesInstalled(spec)) {
      // Nothing to update and nothing safe to add — defer (see
      // `endpointShapesInstalled`). Skip the label / decoration / badge sync
      // below too: those attach to a connector that doesn't exist yet.
      this.deferredEdgeInstalls.add(id);
      return;
    }
    if (this._renderer.hasConnector(id)) {
      // Hover / select fast-path (G): a state-only re-render whose geometry is
      // unchanged and whose new stroke is plain `color` + `width` just needs a
      // stroke redraw on the cached path — skip the re-route + hit-reindex that
      // `updateConnector` does. Any dash / alignment / alpha / marker / routing
      // difference fails a guard and falls back to the full update, so this can
      // never render stale. Meaningful under degree-hover (many incident edges).
      const stroke = (spec as { stroke?: Record<string, unknown> }).stroke;
      if (
        stateOnly &&
        this.strokeIsPlain(stroke) &&
        this._renderer.connectorGeometryUnchanged(id, spec)
      ) {
        this._renderer.setConnectorStroke(id, {
          color: stroke!.color as number,
          width: stroke!.width as number,
        });
      } else {
        this._renderer.updateConnector(id, spec);
      }
    } else {
      this._renderer.addConnector(id, spec);
    }
    this.syncEdgeLabel(id);
    this.syncEdgeDecorations(id);
    this.syncEdgeEffects(id);
    this.syncEdgeBadges(id);
  }

  /**
   * True iff a connector stroke is representable by the `setConnectorStroke`
   * fast path — carries a numeric `color` + `width` and nothing else (no dash /
   * alignment). Anything richer must go through the full re-render.
   */
  private strokeIsPlain(stroke: Record<string, unknown> | undefined): boolean {
    if (!stroke || typeof stroke.color !== 'number' || typeof stroke.width !== 'number') {
      return false;
    }
    for (const k in stroke) if (k !== 'color' && k !== 'width') return false;
    return true;
  }

  /**
   * True iff both endpoint shapes of a built connector spec are already
   * installed on the renderer.
   *
   * `PrimitivesRenderer.addConnector` routes eagerly and **throws** on an
   * unknown endpoint shape, so every add site checks this first. A `false`
   * means "not yet" — the edge goes into {@link deferredEdgeInstalls} and is
   * retried on the next flush, never dropped. This keeps the invariant *a
   * connector is only added once both endpoint shapes exist* independent of the
   * order style / data / config writes happen to arrive in (e.g. a layer-level
   * `edge.style` patch landing before the node shapes are painted).
   *
   * Note it checks the **spec's** endpoint ids, not `edge.source` / `edge.target`
   * — a collapsed group ancestor substitutes for a hidden descendant
   * (see {@link effectiveEndpoint}).
   */
  private endpointShapesInstalled(spec: BaseConnectorSpec): boolean {
    const renderer = this._renderer;
    if (!renderer) return false;
    for (const end of [spec.source, spec.target]) {
      if (end.kind === 'shape' && !renderer.hasShape(end.shapeId)) return false;
    }
    return true;
  }

  private drainDirtyConnectors(): void {
    if (this.dirtyConnectors.size === 0 || !this._renderer) return;
    for (const edgeId of this.dirtyConnectors) {
      this._renderer.updateConnector(edgeId, {});
    }
    this.dirtyConnectors.clear();
  }

  private installNodeShape(node: GraphNode): void {
    if (!this._renderer) return;
    this.publishSpec(node.id, this.nodeSpec(node));
    this.syncNodeLabel(node.id);
    this.syncNodeDecorations(node.id);
    this.syncNodeEffects(node.id);
    this.syncNodeBadges(node.id);
    this.syncGroupSyntheticDecorations(node.id);
  }

  private installEdgeConnector(edge: GraphEdge): void {
    if (!this._renderer) return;
    const spec = this.edgeSpec(edge);
    if (!this.endpointShapesInstalled(spec)) {
      this.deferredEdgeInstalls.add(edge.id);
      return;
    }
    this.publishSpec(edge.id, spec);
    this.syncEdgeLabel(edge.id);
    this.syncEdgeDecorations(edge.id);
    this.syncEdgeEffects(edge.id);
    this.syncEdgeBadges(edge.id);
  }

  /**
   * Project the resolved `label` hint onto the canvas `'label'` decoration
   * slot for the given node. A `null` / `undefined` hint clears the slot.
   * Called after every `addShape` and every `rerenderNode` since decorations
   * are dropped when the shape is destroyed.
   */
  private syncNodeLabel(id: string): void {
    if (!this._renderer) return;
    const node = this.store.getNode(id);
    if (!node) return;
    const style = this.resolveNodeStyle(node);
    // Escape hatch wins over flat-field synthesis.
    const labelStyle = style.labelStyle ?? buildShapeLabelStyle(style);
    if (!labelStyle) {
      this._renderer.setDecoration(id, 'label', null);
      return;
    }
    // A frame tab with a note: the tab is centred on title + note, so the title
    // moves left by the note's share and the note (`group-tab-note`) sits right.
    const note = this.tabNoteRun(node, style);
    const shifted: ShapeLabelStyle = note
      ? { ...labelStyle, offset: { ...labelStyle.offset, x: (labelStyle.offset?.x ?? 0) - (note.gap + note.noteWidth) / 2 } }
      : labelStyle;
    this._renderer.setDecoration(id, 'label', { kind: 'label', style: shifted });
  }

  /**
   * A frame tab's second run (`GroupOptions.tabNote`), measured — or `null`
   * when this node draws none: not a `tabbed-rect` group, a pinned `tabWidth`,
   * no title to sit beside, an empty note, or no renderer to measure with yet.
   * Title and note are centred on the tab together, `gap` apart; the tab
   * itself is widened by {@link fitShapeToLabel}.
   */
  private tabNoteRun(
    node: GraphNode,
    style: NodeStyle,
  ): { content: LabelContent; titleWidth: number; noteWidth: number; height: number; gap: number } | null {
    const renderer = this._renderer;
    const group = style.group;
    if (!renderer || !group?.tabNote || group.tabWidth !== undefined || style.shape?.kind !== 'tabbed-rect') return null;
    const text = interpolate(group.tabNote, node).trim();
    if (!text) return null;
    const title = style.labelStyle ?? buildShapeLabelStyle(style);
    if (!title || title.content.kind !== 'text') return null;
    const titleSize = title.content.fontSize ?? 12;
    const content: LabelContent = {
      kind: 'text',
      text,
      fontSize: group.tabNoteFontSize ?? Math.max(8, titleSize - 2),
      fontWeight: 400,
      ...(title.content.fill !== undefined ? { fill: title.content.fill } : {}),
      ...(title.content.fontFamily !== undefined ? { fontFamily: title.content.fontFamily } : {}),
    };
    const t = renderer.measureLabel(title.content, title.wrap);
    const n = renderer.measureLabel(content);
    if (!t || !n) return null;
    return { content, titleWidth: t.width, noteWidth: n.width, height: Math.max(t.height, n.height), gap: Math.round(titleSize * 0.6) };
  }

  private syncEdgeLabel(id: string): void {
    if (!this._renderer) return;
    const edge = this.store.getEdge(id);
    if (!edge) return;
    const style = this.resolveEdgeStyle(edge);
    const labelStyle = style.labelStyle ?? buildConnectorLabelStyle(style);
    if (!labelStyle) {
      this._renderer.setDecoration(id, 'label', null);
      return;
    }
    this._renderer.setDecoration(id, 'label', { kind: 'label-connector', style: labelStyle });
  }

  /**
   * Resolve the final list of decorations for a node by concatenating every
   * contributing layer (layer template + per-node base + each active state
   * overlay) and deduping by `id`. Later precedence wins; `remove: true`
   * drops an earlier same-id entry. Entries without an explicit `id` fall
   * back to `${kind}#<combined-index>` — unique per source position, so
   * id-less decorations stack rather than collapsing.
   *
   * Returns a `Map<slotId, NodeDecorationSpec>` keyed by the resolved
   * identity. Caller emits one `setDecoration` call per slot to the
   * renderer; the slot id is reused on subsequent renders to enable diffing.
   */
  private resolveNodeDecorations(node: GraphNode): Map<string, NodeDecorationSpec> {
    const collected: NodeDecorationSpec[] = [];

    const pushFrom = (style: Partial<NodeStyle> | undefined): void => {
      const decos = style?.decorations;
      if (decos && decos.length > 0) collected.push(...decos);
    };

    if (this.nodeOption?.style) {
      pushFrom(resolveNodeStyleFields(this.nodeOption.style, node));
    }
    pushFrom(node.style as Partial<NodeStyle> | undefined);

    const activeStates = this.store.nodeStatesOf(node.id);
    if (activeStates.length > 0) {
      const perNodeCatalogue = node.state as Readonly<Record<string, NodeStyle>> | undefined;
      for (const name of activeStates) {
        const layerOverlay = this.nodeOption?.state?.[name];
        if (layerOverlay) {
          pushFrom(resolveNodeStyleFields(layerOverlay, node));
        }
        const perNodeOverlay = perNodeCatalogue?.[name];
        if (perNodeOverlay) pushFrom(perNodeOverlay);
      }
    }

    const out = new Map<string, NodeDecorationSpec>();
    for (let i = 0; i < collected.length; i++) {
      const spec = collected[i]!;
      const slotId = spec.id ?? `${spec.kind}#${i}`;
      if (spec.remove) {
        out.delete(slotId);
      } else {
        out.set(slotId, spec);
      }
    }
    return out;
  }

  /** Sibling of {@link resolveNodeDecorations} for edges. */
  private resolveEdgeDecorations(edge: GraphEdge): Map<string, EdgeDecorationSpec> {
    const collected: EdgeDecorationSpec[] = [];

    const pushFrom = (style: Partial<EdgeStyle> | undefined): void => {
      const decos = style?.decorations;
      if (decos && decos.length > 0) collected.push(...decos);
    };

    if (this.edgeOption?.style) {
      pushFrom(resolveEdgeStyleFields(this.edgeOption.style, edge));
    }
    pushFrom(this.edgeTypeStyle(edge));
    pushFrom(edge.style as Partial<EdgeStyle> | undefined);

    const activeStates = this.store.edgeStatesOf(edge.id);
    if (activeStates.length > 0) {
      const perEdgeCatalogue = edge.state as Readonly<Record<string, EdgeStyle>> | undefined;
      for (const name of activeStates) {
        const layerOverlay = this.edgeOption?.state?.[name];
        if (layerOverlay) {
          pushFrom(resolveEdgeStyleFields(layerOverlay, edge));
        }
        const perEdgeOverlay = perEdgeCatalogue?.[name];
        if (perEdgeOverlay) pushFrom(perEdgeOverlay);
      }
    }

    const out = new Map<string, EdgeDecorationSpec>();
    for (let i = 0; i < collected.length; i++) {
      const spec = collected[i]!;
      const slotId = spec.id ?? `${spec.kind}#${i}`;
      if (spec.remove) {
        out.delete(slotId);
      } else {
        out.set(slotId, spec);
      }
    }
    return out;
  }

  /**
   * Project the resolved decoration array onto the canvas renderer for the
   * given node. Diffs against the previous render's slot set tracked in
   * {@link nodeDecorationSlots}: mounts new ids, removes vanished ones,
   * replaces specs whose slot id appears in both.
   */
  private syncNodeDecorations(id: string): void {
    if (!this._renderer) return;
    const node = this.store.getNode(id);
    if (!node) return;
    const next = this.resolveNodeDecorations(node);
    const prev = this.nodeDecorationSlots.get(id);

    if (prev) {
      for (const slotId of prev) {
        if (!next.has(slotId)) this._renderer.setDecoration(id, slotId, null);
      }
    }
    for (const [slotId, spec] of next) {
      const { kind, style } = splitDecorationSpec(spec, this.themePalette);
      this._renderer.setDecoration(id, slotId, { kind, style });
    }

    if (next.size === 0) this.nodeDecorationSlots.delete(id);
    else this.nodeDecorationSlots.set(id, new Set(next.keys()));
  }

  /** Sibling of {@link syncNodeDecorations} for edges. */
  private syncEdgeDecorations(id: string): void {
    if (!this._renderer) return;
    const edge = this.store.getEdge(id);
    if (!edge) return;
    const next = this.resolveEdgeDecorations(edge);
    const prev = this.edgeDecorationSlots.get(id);

    if (prev) {
      for (const slotId of prev) {
        if (!next.has(slotId)) this._renderer.setDecoration(id, slotId, null);
      }
    }
    for (const [slotId, spec] of next) {
      const { kind, style } = splitDecorationSpec(spec, this.themePalette);
      this._renderer.setDecoration(id, slotId, { kind, style });
    }

    if (next.size === 0) this.edgeDecorationSlots.delete(id);
    else this.edgeDecorationSlots.set(id, new Set(next.keys()));
  }

  /**
   * Resolve the final effect dict for a node by merging every contributing
   * scope — layer template (`NodeOption.style`), the per-node `style`, then
   * each active state's overlay (layer-level first, per-node catalogue
   * second). Same precedence order as {@link resolveNodeDecorations}.
   *
   * Effects are a **dict keyed by kind**, not an ordered array, so the merge
   * is per key rather than a concat-and-dedupe:
   *
   * - an absent key leaves an earlier scope's entry standing;
   * - `null` **removes** it — the effects analogue of a decoration's
   *   `remove: true`, and what lets a state overlay add an effect that
   *   retires when the state clears.
   *
   * Returns a `Map<kind, style>`; the caller emits one `setEffect` per entry,
   * using the kind as the renderer slot.
   */
  private resolveNodeEffects(node: GraphNode): Map<string, unknown> {
    const out = new Map<string, unknown>();

    const mergeFrom = (style: Partial<NodeStyle> | undefined): void => {
      const effects = style?.effects;
      if (!effects) return;
      for (const kind of Object.keys(effects)) {
        const value = effects[kind];
        if (value === undefined) continue;
        if (value === null) out.delete(kind);
        else out.set(kind, value);
      }
    };

    if (this.nodeOption?.style) {
      mergeFrom(resolveNodeStyleFields(this.nodeOption.style, node));
    }
    mergeFrom(node.style as Partial<NodeStyle> | undefined);

    const activeStates = this.store.nodeStatesOf(node.id);
    if (activeStates.length > 0) {
      const perNodeCatalogue = node.state as Readonly<Record<string, NodeStyle>> | undefined;
      for (const name of activeStates) {
        const layerOverlay = this.nodeOption?.state?.[name];
        if (layerOverlay) {
          mergeFrom(resolveNodeStyleFields(layerOverlay, node));
        }
        const perNodeOverlay = perNodeCatalogue?.[name];
        if (perNodeOverlay) mergeFrom(perNodeOverlay);
      }
    }

    return out;
  }

  /** Sibling of {@link resolveNodeEffects} for edges. */
  private resolveEdgeEffects(edge: GraphEdge): Map<string, unknown> {
    const out = new Map<string, unknown>();

    const mergeFrom = (style: Partial<EdgeStyle> | undefined): void => {
      const effects = style?.effects;
      if (!effects) return;
      for (const kind of Object.keys(effects)) {
        const value = effects[kind];
        if (value === undefined) continue;
        if (value === null) out.delete(kind);
        else out.set(kind, value);
      }
    };

    if (this.edgeOption?.style) {
      mergeFrom(resolveEdgeStyleFields(this.edgeOption.style, edge));
    }
    mergeFrom(edge.style as Partial<EdgeStyle> | undefined);

    const activeStates = this.store.edgeStatesOf(edge.id);
    if (activeStates.length > 0) {
      const perEdgeCatalogue = edge.state as Readonly<Record<string, EdgeStyle>> | undefined;
      for (const name of activeStates) {
        const layerOverlay = this.edgeOption?.state?.[name];
        if (layerOverlay) {
          mergeFrom(resolveEdgeStyleFields(layerOverlay, edge));
        }
        const perEdgeOverlay = perEdgeCatalogue?.[name];
        if (perEdgeOverlay) mergeFrom(perEdgeOverlay);
      }
    }

    return out;
  }

  /**
   * Project the resolved effect dict onto the renderer for the given node.
   * Diffs against {@link nodeEffectSlots}: mounts new kinds, clears vanished
   * ones, and **leaves unchanged kinds alone**.
   *
   * That last clause is the one place this deliberately departs from
   * {@link syncNodeDecorations}, which re-sets every slot unconditionally.
   * `setEffect` disposes the previous instance and constructs a new one, so an
   * unconditional re-set would restart a running animation from frame 0 every
   * time anything else about the node changed. A decoration survives that; a
   * one-shot `'fade-in'` does not.
   */
  private syncNodeEffects(id: string): void {
    if (!this._renderer) return;
    const node = this.store.getNode(id);
    if (!node) return;
    const next = this.resolveNodeEffects(node);
    const prev = this.nodeEffectSlots.get(id);

    if (prev) {
      for (const kind of prev.keys()) {
        if (!next.has(kind)) this._renderer.setEffect(id, kind, null);
      }
    }
    for (const [kind, style] of next) {
      if (prev?.has(kind) && effectStyleEquals(prev.get(kind), style)) continue;
      this._renderer.setEffect(id, kind, { kind, style } as EffectSpec);
    }

    if (next.size === 0) this.nodeEffectSlots.delete(id);
    else this.nodeEffectSlots.set(id, next);
  }

  /** Sibling of {@link syncNodeEffects} for edges. */
  private syncEdgeEffects(id: string): void {
    if (!this._renderer) return;
    const edge = this.store.getEdge(id);
    if (!edge) return;
    const next = this.resolveEdgeEffects(edge);
    const prev = this.edgeEffectSlots.get(id);

    if (prev) {
      for (const kind of prev.keys()) {
        if (!next.has(kind)) this._renderer.setEffect(id, kind, null);
      }
    }
    for (const [kind, style] of next) {
      if (prev?.has(kind) && effectStyleEquals(prev.get(kind), style)) continue;
      this._renderer.setEffect(id, kind, { kind, style } as EffectSpec);
    }

    if (next.size === 0) this.edgeEffectSlots.delete(id);
    else this.edgeEffectSlots.set(id, next);
  }

  /**
   * Resolve the final list of badges for a node by concatenating every
   * contributing layer (layer template + per-node base + each active state
   * overlay) and deduping by `id`. Later precedence wins. Entries without an
   * explicit `id` fall back to `badge#<combined-index>` so id-less badges
   * stack rather than collapsing.
   */
  private resolveNodeBadges(node: GraphNode): Map<string, NodeBadge> {
    const collected: NodeBadge[] = [];

    const pushFrom = (style: Partial<NodeStyle> | undefined): void => {
      const badges = style?.badges;
      if (badges && badges.length > 0) collected.push(...badges);
    };

    if (this.nodeOption?.style) {
      pushFrom(resolveNodeStyleFields(this.nodeOption.style, node));
    }
    // The per-type template contributes between the layer template and the
    // per-node style, matching `resolveNodeStyle`'s precedence. Without this
    // the badges a `NodeStylingTemplate` declares would compile into the
    // resolved style and never be projected — badge projection reads *this*
    // method, not `resolveNodeStyle`. Only the styling is looked up (not
    // `resolveTypeBinding`), so a type with no badge templates costs one map
    // read rather than a second structure compile per node.
    if (this.nodeTypes && node.type) {
      const styling = this.nodeStylings[this.nodeTypes[node.type]?.styling ?? ''];
      if (styling?.badges) {
        const compiled = compileBadges(styling, node, this.themePalette);
        if (compiled && compiled.length > 0) collected.push(...compiled);
      }
    }
    pushFrom(node.style as Partial<NodeStyle> | undefined);

    const activeStates = this.store.nodeStatesOf(node.id);
    if (activeStates.length > 0) {
      const perNodeCatalogue = node.state as Readonly<Record<string, NodeStyle>> | undefined;
      for (const name of activeStates) {
        const layerOverlay = this.nodeOption?.state?.[name];
        if (layerOverlay) {
          pushFrom(resolveNodeStyleFields(layerOverlay, node));
        }
        const perNodeOverlay = perNodeCatalogue?.[name];
        if (perNodeOverlay) pushFrom(perNodeOverlay);
      }
    }

    const out = new Map<string, NodeBadge>();
    for (let i = 0; i < collected.length; i++) {
      const badge = collected[i]!;
      const slotId = badge.id ?? `badge#${i}`;
      out.set(slotId, badge);
    }
    return out;
  }

  /**
   * Project the resolved badge map onto the canvas renderer for the given
   * node. Diffs against the previous render's slot set tracked in
   * {@link nodeBadgeSlots}: mounts new ids, removes vanished ones, replaces
   * specs whose slot id appears in both.
   */
  private syncNodeBadges(id: string): void {
    if (!this._renderer) return;
    const node = this.store.getNode(id);
    if (!node) return;
    // A badge is its own shape, not a child of its host, so it does not hide
    // with it: a hidden node (explicitly, or beneath a collapsed frame) mounts
    // no badges, and re-showing it re-renders and mounts them again.
    const next = this.store.isNodeVisible(id) ? this.resolveNodeBadges(node) : new Map<string, NodeBadge>();
    const prev = this.nodeBadgeSlots.get(id);

    if (prev) {
      for (const slotId of prev) {
        if (!next.has(slotId)) this._renderer.removeBadge(id, slotId);
      }
    }
    for (const [slotId, badge] of next) {
      this._renderer.setBadge(id, slotId, nodeBadgeToCanvasOptions(badge));
    }

    if (next.size === 0) this.nodeBadgeSlots.delete(id);
    else this.nodeBadgeSlots.set(id, new Set(next.keys()));
  }

  /** Sibling of {@link resolveNodeBadges} for edges. */
  private resolveEdgeBadges(edge: GraphEdge): Map<string, EdgeBadge> {
    const collected: EdgeBadge[] = [];

    const pushFrom = (style: Partial<EdgeStyle> | undefined): void => {
      const badges = style?.badges;
      if (badges && badges.length > 0) collected.push(...badges);
    };

    if (this.edgeOption?.style) {
      pushFrom(resolveEdgeStyleFields(this.edgeOption.style, edge));
    }
    pushFrom(this.edgeTypeStyle(edge));
    pushFrom(edge.style as Partial<EdgeStyle> | undefined);

    const activeStates = this.store.edgeStatesOf(edge.id);
    if (activeStates.length > 0) {
      const perEdgeCatalogue = edge.state as Readonly<Record<string, EdgeStyle>> | undefined;
      for (const name of activeStates) {
        const layerOverlay = this.edgeOption?.state?.[name];
        if (layerOverlay) {
          pushFrom(resolveEdgeStyleFields(layerOverlay, edge));
        }
        const perEdgeOverlay = perEdgeCatalogue?.[name];
        if (perEdgeOverlay) pushFrom(perEdgeOverlay);
      }
    }

    const out = new Map<string, EdgeBadge>();
    for (let i = 0; i < collected.length; i++) {
      const badge = collected[i]!;
      const slotId = badge.id ?? `badge#${i}`;
      out.set(slotId, badge);
    }
    return out;
  }

  /** Sibling of {@link syncNodeBadges} for edges. */
  private syncEdgeBadges(id: string): void {
    if (!this._renderer) return;
    const edge = this.store.getEdge(id);
    if (!edge) return;
    const next = this.resolveEdgeBadges(edge);
    const prev = this.edgeBadgeSlots.get(id);

    if (prev) {
      for (const slotId of prev) {
        if (!next.has(slotId)) this._renderer.removeBadge(id, slotId);
      }
    }
    for (const [slotId, badge] of next) {
      this._renderer.setBadge(id, slotId, edgeBadgeToCanvasOptions(badge));
    }

    if (next.size === 0) this.edgeBadgeSlots.delete(id);
    else this.edgeBadgeSlots.set(id, new Set(next.keys()));
  }

  private updateNodeShape(node: GraphNode, patch: Partial<GraphNode>): void {
    if (!this._renderer) return;

    // Skip the renderer entirely for patches whose fields don't affect what
    // the shape *looks* like. `locked` is metadata for layouts; `parentId`
    // is metadata for hierarchy queries. Critically, **a renderer rebuild
    // during pixi's pointer-event flow would invalidate the in-flight
    // gesture** (the user clicks → drag-node locks → shape gets re-created
    // → pixi's synthesized `shape:click` for the original instance is
    // dropped). So a no-visual update must remain a no-op here.
    const patchKeys = Object.keys(patch);
    const nonVisualOnly = patchKeys.every((k) => k === 'locked' || k === 'parentId');
    if (nonVisualOnly) return;

    // Position-only updates: cheap partial. Connectors anchored to this node
    // need re-routing too; queue them for the flush-time drain. Run the
    // position through `shapeRenderXY` so the render origin matches the full
    // `nodeSpec` rebuild — otherwise a `composite` card lands at its raw
    // top-left here but centred on a rebuild, so it jumps on hover / restyle.
    if ('position' in patch && patch.position && patchKeys.length === 1) {
      const shape = (this.resolveNodeStyle(node).shape ?? { kind: 'circle', radius: 10 }) as NodeShapeOptions;
      const { x, y } = shapeRenderXY(shape, patch.position);
      // Transform-only fast path: moves the node body AND its label / decoration
      // children in one `gfx.position.set`, skipping the geometry redraw and
      // decoration re-anchor `updateShape` would do (profiled as ~90% of the
      // per-tick cost during a force settle). Hit-bounds reindex lazily.
      this._renderer.moveShape(node.id, x, y);
      this.queueIncidentConnectors(node.id);
      return;
    }

    // Data change: prefer `updateShape` (instance-preserving — keeps the
    // renderer's `gfxScale`, decorations, badges, effects) and fall back
    // to `removeShape + addShape` only when the new spec has a different
    // `kind` (e.g. `circle` → `rect`). `updateShape` can't safely change
    // kind because the underlying `IShape` class is fixed at construction.
    this.publishSpec(node.id, this.nodeSpec(node));
    this.syncNodeLabel(node.id);
    this.syncNodeDecorations(node.id);
    this.syncNodeEffects(node.id);
    this.syncNodeBadges(node.id);
    this.syncGroupSyntheticDecorations(node.id);
    // Connectors anchored to this shape may need re-routing in either
    // branch — the shape's bounds can shift on a size/kind change.
    this.queueIncidentConnectors(node.id);
  }

  private queueIncidentConnectors(nodeId: string): void {
    for (const edge of this.store.edgesOf(nodeId, 'both')) {
      this.dirtyConnectors.add(edge.id);
    }
    // When the moved node is a collapsed group, the renderer-side anchor
    // for any descendant's edge has been re-routed to *this* group via
    // `effectiveEndpoint`. Those edges live under the descendants in the
    // store (`edge.source` / `edge.target` are never mutated), so the
    // top-level `edgesOf(group)` walk doesn't see them. Sweep the
    // descendant subtree explicitly so the connector re-routes when the
    // collapsed group is dragged.
    const node = this.store.getNode(nodeId);
    if (node && this.isCollapsedGroup(node)) {
      for (const descId of this.store.descendantsOf(nodeId)) {
        for (const edge of this.store.edgesOf(descId, 'both')) {
          this.dirtyConnectors.add(edge.id);
        }
      }
    }
  }

  // ─── Group helpers ────────────────────────────────────────────────────

  /**
   * True iff `node`'s resolved style carries a `group` field — the only
   * signal that promotes the node from a regular renderable into a
   * compound-group frame.
   *
   * Cheap to call: reads {@link resolveNodeStyle} which is already
   * memoised per render cycle through `Object.assign` of the merged
   * contributions.
   */
  isGroupNode(node: GraphNode): boolean {
    const style = this.resolveNodeStyle(node);
    return style.group !== undefined;
  }

  /**
   * True when this node is a group frame **and** the {@link COLLAPSED_STATE}
   * state is active on it — from the store's presence set (what
   * `CollapseExpandBehaviour` toggles) or the node's document `states[]`
   * (how a feed authors "starts closed"). Collapse is interaction state, not
   * styling, so it is never read off `style`.
   */
  isCollapsedGroup(node: GraphNode): boolean {
    if (!this.isGroupNode(node)) return false;
    return this.store.nodeStatesOf(node.id).includes(COLLAPSED_STATE);
  }

  /**
   * Public predicate behaviours can use to filter group nodes out of their
   * own hit pipeline. Hover / select / drag should typically skip groups
   * when the group is *expanded* (the frame is interaction-less) but treat
   * a collapsed group as a regular node. Returns one of:
   *
   * - `'none'`  — the id is not a group (treat as a regular node).
   * - `'expanded'` — group, currently expanded. Behaviours wanting to honour
   *   the "interaction-less frame" intent should early-return.
   * - `'collapsed'` — group, currently collapsed. Behaviours that act on
   *   regular nodes should treat this as a normal target.
   * - `undefined` — no such node.
   *
   * The string form is preferred over a boolean pair so a future
   * `'collapsed-locked'` (or similar) can be added without breaking callers.
   */
  getGroupRole(nodeId: string): 'none' | 'expanded' | 'collapsed' | undefined {
    const node = this.store.getNode(nodeId);
    if (!node) return undefined;
    if (!this.isGroupNode(node)) return 'none';
    return this.isCollapsedGroup(node) ? 'collapsed' : 'expanded';
  }

  /**
   * Climb the `parentId` chain from `nodeId` (exclusive) and return the
   * first ancestor whose resolved style has `group.collapsed === true`, or
   * `undefined` if no such ancestor exists. Used to decide whether a node
   * is currently hidden (any collapsed ancestor → hidden) and where to
   * re-route an incident edge (to that collapsed ancestor).
   */
  collapsedAncestor(nodeId: string): string | undefined {
    let cur = this.store.getNode(nodeId);
    while (cur?.parentId) {
      const parent = this.store.getNode(cur.parentId);
      if (!parent) return undefined;
      if (this.isCollapsedGroup(parent)) return parent.id;
      cur = parent;
    }
    return undefined;
  }

  /**
   * Resolve which renderer-side shape id an edge endpoint should attach to
   * for `nodeId`. Returns the nearest collapsed-group ancestor when the
   * node is hidden, or `nodeId` unchanged when the node is visible. Pure
   * read — the store's `edge.source` / `edge.target` are never mutated.
   */
  effectiveEndpoint(nodeId: string): string {
    return this.collapsedAncestor(nodeId) ?? nodeId;
  }

  /**
   * Walk the `parentId` chain from `nodeId` and `add` every group ancestor
   * to {@link dirtyGroups}. Called whenever a descendant moves, is added,
   * or otherwise triggers an auto-fit recompute.
   */
  private markGroupAncestorsDirty(nodeId: string): void {
    let cur: GraphNode | undefined = this.store.getNode(nodeId);
    while (cur) {
      if (this.isGroupNode(cur)) this.dirtyGroups.add(cur.id);
      if (!cur.parentId) break;
      cur = this.store.getNode(cur.parentId);
    }
  }

  /**
   * Detect an open ↔ closed flip on a group and cascade it.
   *
   * The {@link COLLAPSED_STATE} state can arrive through either door — the
   * store's presence set (`setNodeState`, what the toggle uses) or a document
   * `states[]` patch from the feed — so both event handlers funnel here rather
   * than duplicating the comparison. {@link lastCollapsedByGroup} holds the
   * previously-projected value; the events themselves don't carry it.
   *
   * Idempotent: called with no change, it does nothing.
   */
  /**
   * Move a group that has just collapsed so its closed silhouette (the tab)
   * lands centred on the frame it replaces.
   *
   * An expanded auto-fit frame is drawn around its members; its stored
   * position plays no part in that. A collapsed one is drawn *from* its stored
   * position — which is wherever a layout last put the group node: the
   * container centre under ELK, but an arbitrary point under d3-force (often
   * near the frame's top edge). Without this the tab pops up somewhere other
   * than where the user just clicked, and a re-layout anchored on it
   * (`LayoutRunOptions.anchorNodeId`) then holds it there.
   *
   * Runs only on a runtime collapse (the `node:state` flip), never for a
   * document-authored `states: ['collapsed']` at load — there is no drawn
   * frame to centre on then. Both boxes are measured, not assumed: the frame
   * from the renderer (still drawn expanded at this point), the tab from its
   * own spec, because a shape's render origin is its centre for some kinds
   * and its top-left for others.
   */
  private centreCollapsedFrame(node: GraphNode): void {
    const renderer = this._renderer;
    const frame = renderer?.getShapeWorldBounds(node.id);
    if (!renderer || !frame) return;
    const spec = this.nodeSpec(node) as BaseShapeSpec & { x: number; y: number };
    const tab = renderer.boundsOfSpec(spec);
    if (!tab) return;
    const dx = frame.x + frame.width / 2 - (spec.x + tab.x + tab.width / 2);
    const dy = frame.y + frame.height / 2 - (spec.y + tab.y + tab.height / 2);
    if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return;
    const pos = node.position ?? { x: 0, y: 0 };
    this.store.setPosition(node.id, { x: pos.x + dx, y: pos.y + dy });
  }

  /**
   * Move a group that is opening so its members land centred on the tab being
   * replaced — the expand-side mirror of {@link centreCollapsedFrame}.
   *
   * While a group is closed its members are hidden and frozen: no layout
   * places them. If a layout ran in the meantime (a Detail or Layout switch),
   * the tab moved and the members did not, so the frame would re-open around
   * positions from a different picture — possibly far off-screen — and a
   * re-flow anchored on it (`LayoutRunOptions.anchorNodeId`) would drag the
   * whole graph there. Shifting the members as one block keeps their inner
   * arrangement and opens the frame where the user double-clicked.
   *
   * Runs only on a runtime expand (the `node:state` flip). Members that have
   * never been placed are left alone. After a plain collapse → expand the
   * shift is ~0, because {@link centreCollapsedFrame} centred the tab on the
   * frame it replaced.
   */
  private centreOpeningMembers(node: GraphNode): void {
    const renderer = this._renderer;
    const tab = renderer?.getShapeWorldBounds(node.id);
    if (!renderer || !tab) return;
    // The group is already marked open, so its spec is the expanded frame the
    // layer is about to draw — auto-fit around the members where they are now,
    // with padding, header and any declared size floor applied. Measuring that
    // (rather than re-deriving it from the members) is what makes a collapse →
    // expand round trip land exactly where it started.
    const spec = this.nodeSpec(node) as BaseShapeSpec & { x: number; y: number };
    const frame = renderer.boundsOfSpec(spec);
    if (!frame) return;
    const dx = tab.x + tab.width / 2 - (spec.x + frame.x + frame.width / 2);
    const dy = tab.y + tab.height / 2 - (spec.y + frame.y + frame.height / 2);
    if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return;
    const ids: string[] = [];
    for (const id of this.store.descendantsOf(node.id)) {
      if (this.store.hasPosition(id)) ids.push(id);
    }
    if (ids.length === 0) return;
    const xy = new Float32Array(ids.length * 2);
    ids.forEach((id, i) => {
      const p = this.store.getPosition(id)!;
      xy[i * 2] = p.x + dx;
      xy[i * 2 + 1] = p.y + dy;
    });
    this.store.setPositionsBulk(ids, xy);
  }

  private syncGroupCollapse(node: GraphNode): void {
    const was = this.lastCollapsedByGroup.get(node.id) === true;
    const now = this.isCollapsedGroup(node);
    if (was === now) return;
    this.lastCollapsedByGroup.set(node.id, now);
    this.publishCollapseHidden();
    this.refreshDescendantsAndIncidentEdges(node.id);
  }

  /**
   * How long the placement gate waits for a declared `activeLayout` to report a
   * run before giving up and painting anyway.
   *
   * Not optional. Without a floor, a layout that is named in the config but
   * never runs — no data, an unregistered id, a solver that throws — would hold
   * every unplaced node invisible for the canvas's whole life, turning a
   * ~150 ms cosmetic flash into a permanently blank graph. Matches the
   * auto-fitter's own grace, which exists for exactly the same case.
   */
  private static readonly PLACEMENT_GRACE_MS = 1_200;

  /** The canvas's active layout id, re-read on demand (never latched). */
  private activeLayoutId(): string | null | undefined {
    return this.ctx?.store.view.getState().definition.activeLayout;
  }

  /**
   * Decide whether a layout currently owns placement, and tell the store.
   *
   * `true` only while an `activeLayout` is declared and has not yet reported a
   * run. Everything else — no layout, or a layout that has run — leaves the
   * gate open, because then `(0, 0)` is a node's real position rather than a
   * default nobody chose.
   */
  private evaluatePlacementPending(): void {
    const pending = !!this.activeLayoutId() && !this.layoutHasRun;
    if (pending && this.placementGrace === undefined) {
      this.placementGrace = setTimeout(() => {
        this.placementGrace = undefined;
        this.layoutHasRun = true;
        this.store.setPlacementPending(false);
        this.flush();
      }, GraphLayer.PLACEMENT_GRACE_MS);
    }
    if (!pending && this.placementGrace !== undefined) {
      clearTimeout(this.placementGrace);
      this.placementGrace = undefined;
    }
    this.store.setPlacementPending(pending);
  }

  /**
   * Recompute which nodes are hidden beneath a collapsed ancestor and push the
   * set to the store, so `store.isNodeVisible` — the one question every
   * consumer asks — accounts for collapse.
   *
   * The layer computes it because "is this node a group frame" comes from
   * {@link resolveNodeStyle}, which merges the layer template the store never
   * sees. The store owns the rule; this supplies the fact.
   *
   * O(N) over the nodes, run on a collapse flip (a user gesture), not per
   * frame. Before this, collapse was projected only into each node's *spec*, so
   * the canvas culled a child while the store still called it visible — and the
   * minimap drew it, and lasso could select it.
   */
  private publishCollapseHidden(): void {
    const hidden = new Set<string>();
    for (const node of this.store.nodes()) {
      if (this.collapsedAncestor(node.id) !== undefined) hidden.add(node.id);
    }
    this.store.setCollapseHidden(hidden);
  }

  /**
   * After a group flips `collapsed`, every descendant changes visibility
   * and every incident edge of every descendant needs re-routing (the
   * endpoint now resolves to either the original node or to the collapsed
   * group ancestor). Walk the subtree once, re-render each descendant
   * (which re-projects `visible`), and queue incident edges for re-route.
   */
  private refreshDescendantsAndIncidentEdges(groupId: string): void {
    // Avoid re-rendering the same connector twice when both endpoints are
    // descendants of the toggled group.
    const seenEdges = new Set<string>();
    const refreshEdge = (edgeId: string): void => {
      if (seenEdges.has(edgeId)) return;
      seenEdges.add(edgeId);
      // Full rerender (not just dirtyConnectors → empty partial). On a
      // collapse-induced self-loop the new spec carries `visible: false`,
      // and on re-expand it switches back to `visible: true`. The empty
      // partial path only re-routes the path; it doesn't refresh the
      // spec's `visible` field, so the renderer's cached value would
      // survive the transition.
      this.rerenderEdge(edgeId);
    };
    for (const descId of this.store.descendantsOf(groupId)) {
      const desc = this.store.getNode(descId);
      if (!desc) continue;
      this.rerenderNode(descId);
      for (const edge of this.store.edgesOf(descId, 'both')) refreshEdge(edge.id);
    }
    // Edges of the group node itself can swap from a "real" endpoint to
    // the same ancestor's id when there's a nested-collapse scenario.
    for (const edge of this.store.edgesOf(groupId, 'both')) refreshEdge(edge.id);
  }

  /**
   * Compute the world-space AABB of the direct (one-level) children of
   * `groupId`. Returns `undefined` when the group has no children — the
   * caller falls back to whatever floor size the group's declared
   * width/height/radius provides.
   *
   * Recurses into child groups via the child's own spec, so a child whose
   * own frame has already been auto-fit contributes its current size, not
   * its stored declared size.
   *
   * **Anchored on the child's render origin, not its `position`.** Those are
   * the same point for most shapes, but *not* for `composite`: a card's
   * `position` is its **centre**, and {@link shapeRenderXY} shifts it by
   * `-size/2` because the composite shape draws from its top-left corner. So
   * the spec's `x`/`y` — already mapped through that function, and the exact
   * point the renderer draws at — is the only correct anchor here. Adding the
   * raw `position` instead assumed every shape was top-left-origin and shifted
   * a card-holding frame by half a card down-and-right: the members spilled out
   * of the top-left edges while the frame overhung on the bottom-right. The
   * frame's *size* was right the whole time, which is why it read as a
   * mispositioned box rather than a mis-measured one.
   *
   * Reading `spec.x` also keeps this in lockstep with the renderer for free —
   * any future shape that grows its own origin mapping is handled without
   * touching this method. The spec is built once and reused for the bounds
   * measurement, so this costs no more than the previous `boundsOfNode` call.
   */
  private directChildrenWorldBounds(
    groupId: string,
  ): { minX: number; minY: number; maxX: number; maxY: number } | undefined {
    const renderer = this._renderer;
    if (!renderer) return undefined;
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    let any = false;
    for (const childId of this.store.childrenOf(groupId)) {
      const child = this.store.getNode(childId);
      if (!child) continue;
      const spec = this.nodeSpec(child);
      const local = renderer.boundsOfSpec(spec);
      if (!local) continue;
      const origin = spec as unknown as { x?: number; y?: number };
      const wx = (origin.x ?? 0) + local.x;
      const wy = (origin.y ?? 0) + local.y;
      if (wx < minX) minX = wx;
      if (wy < minY) minY = wy;
      if (wx + local.width > maxX) maxX = wx + local.width;
      if (wy + local.height > maxY) maxY = wy + local.height;
      any = true;
    }
    return any ? { minX, minY, maxX, maxY } : undefined;
  }

  /**
   * Project an expanded group's spec — apply auto-fit (when enabled),
   * compose the children-derived width/height/radius with the group's
   * declared floor, and shift `pos` so the frame wraps the bbox correctly.
   *
   * For `kind: 'rect'`: `pos` becomes top-left of the framed area; size is
   * `max(declared, childrenAABB) + 2 · padding (+ headerHeight on y)`.
   *
   * For `kind: 'tabbed-rect'`: same, except `headerHeight` becomes the
   * **tab** above the body rather than dead space inside it. The body wraps
   * the children bbox on its own, so `pos` still lands at
   * `childrenBBox.min − padding − tabHeight` and the overall footprint is
   * unchanged — the header band is simply drawn now instead of implied.
   *
   * For `kind: 'circle'`: `pos` becomes the AABB centroid; `radius` is
   * `max(declared, AABB half-diagonal) + padding`. The half-diagonal is
   * the smallest enclosing-circle approximation that's still cheap
   * (`Math.hypot` over AABB half-extents); true minimum-enclosing-circle
   * (Welzl) is out of scope.
   *
   * Non-rect / non-circle group shapes pass through untouched — autoFit is
   * a no-op outside those two kinds. Domain shapes that want their own
   * fit math can extend the layer's projection later.
   */
  private projectGroupShape(
    groupId: string,
    shape: NodeShapeOptions,
    group: GroupOptions,
    pos: { x: number; y: number },
  ): { shape: NodeShapeOptions; pos: { x: number; y: number } } {
    const padding = group.padding ?? 16;
    const header = group.headerHeight ?? 0;
    const bbox = group.autoFit ? this.directChildrenWorldBounds(groupId) : undefined;

    if (shape.kind === 'rect') {
      const rectShape = shape as { kind: 'rect'; width: number; height: number; cornerRadius?: number };
      let width = group.width ?? rectShape.width;
      let height = group.height ?? rectShape.height;
      let nextPos = pos;
      if (bbox) {
        const childW = bbox.maxX - bbox.minX;
        const childH = bbox.maxY - bbox.minY;
        width = Math.max(width ?? 0, childW) + 2 * padding;
        height = Math.max(height ?? 0, childH) + 2 * padding + header;
        nextPos = { x: bbox.minX - padding, y: bbox.minY - padding - header };
      } else {
        // No children: honour declared dims; ensure non-zero so the frame
        // still renders something rather than a 0×0 silhouette.
        width = Math.max(width ?? 0, 1);
        height = Math.max(height ?? 0, 1);
      }
      const out: NodeShapeOptions = { ...rectShape, width, height };
      return { shape: out, pos: nextPos };
    }
    if (shape.kind === 'tabbed-rect') {
      const tabbed = shape as TabbedRectShapeOption;
      let width = group.width ?? tabbed.width;
      // `height` on a tabbed rect is the body alone, so the header band is
      // NOT added to it — it's the separate `tabHeight` above.
      let height = group.height ?? tabbed.height;
      let nextPos = pos;
      if (bbox) {
        width = Math.max(width ?? 0, bbox.maxX - bbox.minX) + 2 * padding;
        height = Math.max(height ?? 0, bbox.maxY - bbox.minY) + 2 * padding;
        nextPos = { x: bbox.minX - padding, y: bbox.minY - padding - header };
      } else {
        width = Math.max(width ?? 0, 1);
        height = Math.max(height ?? 0, 1);
      }
      const out: NodeShapeOptions = {
        ...tabbed,
        width,
        height,
        ...(header > 0 ? { tabHeight: header } : {}),
        ...(group.tabAlign !== undefined ? { tabAlign: group.tabAlign } : {}),
        ...(group.tabOffset !== undefined ? { tabOffset: group.tabOffset } : {}),
        ...(group.tabSkew !== undefined ? { tabSkew: group.tabSkew } : {}),
        // Pinning `tabWidth` opts the tab out of fitting itself to the title;
        // leaving it unset is what enables the fit. `tabPadding` is the fit's
        // breathing room — both are read by the shape, not by the layer.
        ...(group.tabWidth !== undefined ? { tabWidth: group.tabWidth } : {}),
        ...(group.tabPadding !== undefined ? { tabPadding: group.tabPadding } : {}),
      };
      return { shape: out, pos: nextPos };
    }
    if (shape.kind === 'circle') {
      const circleShape = shape as { kind: 'circle'; radius: number };
      let radius = group.radius ?? circleShape.radius;
      let nextPos = pos;
      if (bbox) {
        const halfW = (bbox.maxX - bbox.minX) / 2;
        const halfH = (bbox.maxY - bbox.minY) / 2;
        const halfDiag = Math.hypot(halfW, halfH);
        radius = Math.max(radius ?? 0, halfDiag) + padding;
        nextPos = {
          x: bbox.minX + halfW,
          y: bbox.minY + halfH,
        };
      } else {
        radius = Math.max(radius ?? 0, 1);
      }
      const out: NodeShapeOptions = { ...circleShape, radius };
      return { shape: out, pos: nextPos };
    }
    // Non-fit-aware shape kind — pass through.
    return { shape, pos };
  }

  /**
   * Let the resolved shape size itself around its own title.
   *
   * The layer measures — it owns the label content and the renderer's font
   * resolution — and hands the size to `ShapeCtor.fitToContent`, which is
   * where the geometry decision lives. A `tabbed-rect` widens its tab; shapes
   * that don't implement the hook are returned untouched. No kind check here,
   * so a shape registered at runtime fits its own content the same way.
   *
   * Why measure at all: a frame that auto-fits its children changes size as
   * the graph changes, and a fixed tab either clips a long title or leaves a
   * short one swimming. Deriving the tab from the text is what lets a set of
   * frames with unrelated titles stay visually consistent with no per-frame
   * numbers in the data. Pre-mount there's no renderer to measure with, so the
   * declared geometry stands and the first post-mount render re-projects.
   */
  private fitShapeToLabel(shape: NodeShapeOptions, style: NodeStyle, node: GraphNode): NodeShapeOptions {
    const renderer = this._renderer;
    if (!renderer) return shape;
    const labelStyle = style.labelStyle ?? buildShapeLabelStyle(style);
    if (!labelStyle) return shape;
    // A tab note widens the content the tab fits: title, gap, note.
    const note = this.tabNoteRun(node, style);
    const measured = note
      ? { width: note.titleWidth + note.gap + note.noteWidth, height: note.height }
      : renderer.measureLabel(labelStyle.content, labelStyle.wrap);
    if (!measured) return shape;
    const fitted = renderer.fitShapeSpecToContent(shape, measured);
    return fitted ? ({ ...shape, ...fitted } as NodeShapeOptions) : shape;
  }

  /**
   * True when this node's `collapsed` overlay declares its own `shape` — in
   * which case the author is describing the closed silhouette themselves and
   * the resolved shape's minimal form ({@link ShapeCtor.collapsedOf}) is
   * skipped.
   *
   * Checks the catalogues for *presence* rather than resolving them: a
   * layer-template entry may be a resolver function, and only whether the
   * field was contributed matters here. Both the layer-level and per-node
   * catalogues count, mirroring the normal overlay precedence.
   */
  private collapsedOverlayDeclaresShape(node: GraphNode): boolean {
    if (this.nodeOption?.state?.[COLLAPSED_STATE]?.shape !== undefined) return true;
    const perNode = node.state as Readonly<Record<string, NodeStyle>> | undefined;
    return perNode?.[COLLAPSED_STATE]?.shape !== undefined;
  }

  /**
   * Force a group's frame to re-project right now (outside the normal
   * flush cycle). Public escape hatch for feeds that remove children
   * individually without triggering a position change on a sibling — the
   * `node:remove` event doesn't carry the parentId, so the layer can't
   * mark the parent dirty on its own. Domain code can call this after
   * `store.removeNode` to make the auto-fit frame catch up.
   */
  recomputeGroup(groupId: string): void {
    this.dirtyGroups.add(groupId);
    this.drainDirtyGroups();
  }

  /**
   * Drain {@link dirtyGroups} in deepest-first order. Each pop re-renders
   * the group (re-running `nodeSpec` with the latest auto-fit math) and
   * marks the group's own parent chain dirty so a multi-level nested
   * group cascade settles in one flush.
   *
   * Bounded by `MAX_PASSES` to defend against a pathological cycle (which
   * the cycle-rejecting store should already prevent on insert, but the
   * extra guard is cheap).
   */
  private drainDirtyGroups(): void {
    const MAX_PASSES = 32;
    let pass = 0;
    while (this.dirtyGroups.size > 0 && pass++ < MAX_PASSES) {
      // Sort current set by ancestor-chain depth, deepest first. New ids
      // that get added during the pass will be processed in the next
      // outer iteration — bounded by MAX_PASSES.
      const ids = [...this.dirtyGroups];
      this.dirtyGroups.clear();
      ids.sort((a, b) => this.depthOf(b) - this.depthOf(a));
      for (const id of ids) {
        const node = this.store.getNode(id);
        if (!node) continue;
        this.rerenderNode(id);
        // Mark the frame's incident edges dirty — it may have moved or
        // resized, shifting where boundary anchors land. While collapsed that
        // includes the hidden subtree's edges, which now terminate here.
        this.queueIncidentConnectors(id);
        // Propagate the size change up to the parent group, if any.
        if (node.parentId) {
          const parent = this.store.getNode(node.parentId);
          if (parent && this.isGroupNode(parent)) {
            this.dirtyGroups.add(parent.id);
          }
        }
      }
    }
  }

  /**
   * Count of ancestors between `nodeId` and the root (`parentId === undefined`).
   * Used by {@link drainDirtyGroups} to order deepest first so a child
   * group recomputes before any group that depends on its bounds.
   */
  private depthOf(nodeId: string): number {
    let d = 0;
    let cur = this.store.getNode(nodeId);
    while (cur?.parentId) {
      d++;
      cur = this.store.getNode(cur.parentId);
    }
    return d;
  }

  /**
   * Project the synthetic group-only decorations onto the renderer:
   * - the `+` / `−` toggle button at the group's bottom anchor; and
   * - a centred count badge (label decoration) when the group is collapsed
   *   *and* opted into `group.showCollapsedCount`, showing the number of
   *   hidden descendants.
   *
   * Called on every node lifecycle event for group nodes. Cleared
   * automatically when `style.group` goes away (the slots get `null` so
   * any previous mount disposes).
   */
  private syncGroupSyntheticDecorations(id: string): void {
    if (!this._renderer) return;
    const node = this.store.getNode(id);
    if (!node) return;
    const style = this.resolveNodeStyle(node);
    const group = style.group;
    if (!group) {
      this._renderer.setDecoration(id, 'group-toggle', null);
      this._renderer.setDecoration(id, 'group-count', null);
      this._renderer.setDecoration(id, 'group-tab-note', null);
      this.lastCollapsedByGroup.delete(id);
      return;
    }
    // The tab's muted second run, right of the title (which `syncNodeLabel` shifts left).
    const note = this.tabNoteRun(node, style);
    this._renderer.setDecoration(
      id,
      'group-tab-note',
      note
        ? {
            kind: 'label',
            style: {
              content: note.content,
              placement: 'inside-center',
              alpha: 0.6,
              offset: { x: (note.titleWidth + note.gap) / 2, y: style.labelOffsetY ?? 0 },
            },
          }
        : null,
    );
    // Read-only on the collapsed state: recording it in `lastCollapsedByGroup`
    // is `syncGroupCollapse`'s job alone. A re-render that ran first (a style
    // patch in the same flush as the flip) would otherwise mark the flip as
    // already applied, and the members would never be hidden.
    const isCollapsed = this.isCollapsedGroup(node);
    // Toggle button — present on every group, glyph mirrors collapsed state.
    // Placement is configurable via `group.togglePlacement`: a keyword
    // (`'bottom'`, `'inside-bottom'`, …) resolves against the host AABB,
    // or a `{ x, y }` object pins the toggle to exact shape-local coords.
    // Default `'bottom'` — centred just below the silhouette, matching
    // the "small bubble attached to the rim" pattern in the reference UI.
    // The behaviour does its own canvas-level hit math, so outside-
    // silhouette placements remain fully clickable.
    // `showToggle: false` opts the frame out of the button entirely — clear the
    // slot so a previously mounted one disposes.
    if (group.showToggle === false) {
      this._renderer.setDecoration(id, 'group-toggle', null);
    } else {
      const tp = group.togglePlacement;
      const placementStyle =
        typeof tp === 'object' && tp !== null
          ? { position: tp }
          : { placement: tp ?? 'bottom' };
      this._renderer.setDecoration(id, 'group-toggle', {
        kind: 'toggle',
        style: {
          state: isCollapsed ? 'plus' : 'minus',
          radius: 10,
          ...placementStyle,
        },
      });
    }
    // Hidden-descendant count — opt-in (`showCollapsedCount`). Off by default
    // because it routes into a `tabbed-rect`'s tab, landing the number on top
    // of the group's own title. (The corner-badge form is written into the
    // node's `style.badges` by `CollapseExpandBehaviour`'s `countBadge`.)
    if (isCollapsed && group.showCollapsedCount === true) {
      this._renderer.setDecoration(id, 'group-count', {
        kind: 'label',
        style: {
          content: {
            kind: 'text',
            text: String(this.countDescendants(id)),
            fill: 0xffffff,
            fontSize: 14,
            fontWeight: 700,
          },
          placement: 'inside-center',
        },
      });
    } else {
      this._renderer.setDecoration(id, 'group-count', null);
    }
  }

  /** Number of descendants beneath `id` (the collapsed-count value). */
  private countDescendants(id: string): number {
    let count = 0;
    for (const _ of this.store.descendantsOf(id)) count++;
    return count;
  }

  private updateEdgeConnector(edge: GraphEdge, _patch: Partial<GraphEdge>): void {
    if (!this._renderer) return;
    // Prefer `updateConnector` (instance-preserving — keeps `strokeWidthScale`
    // from `EdgeScaleLODBehaviour`, attached decorations, effects). The
    // underlying `recomputeConnectorPath` rebuilds the routed geometry,
    // so router / pathStyle / marker changes still apply cleanly.
    this.publishSpec(edge.id, this.edgeSpec(edge));
    this.syncEdgeLabel(edge.id);
  }

  // ── Spec publication (P1) ─────────────────────────────────────────────────

  /**
   * Publish a resolved spec as durable state, then project it.
   *
   * P2 inverted the direction here: the renderer is no longer handed a spec by
   * the caller — it is driven from the store, which is the single source of the
   * visual description. The projection is synchronous so that the label /
   * decoration / badge syncs that follow still find the element mounted.
   */
  private publishSpec(id: string, spec: BaseShapeSpec | BaseConnectorSpec): void {
    this.specStore?.set(id, spec);
    this.projector?.project(id);
  }

  /** Drop a published spec — pairs with the projector's removal path. */
  private unpublishSpec(id: string): void {
    this.specStore?.delete(id);
    this.projector?.unproject(id);
  }

}

// ─── Helpers ────────────────────────────────────────────────────────────────

/**
 * Merge one style contribution onto the accumulator in
 * {@link GraphLayer.resolveNodeStyle}, with **`group` merged field-by-field**
 * instead of replaced wholesale.
 *
 * Every other `NodeStyle` field stays last-write-wins — that's the documented
 * per-field precedence, and it's right for the polymorphic values (`shape` is a
 * discriminated union; replacing `icon` / `image` / `labelStyle` piecemeal would
 * produce nonsense).
 *
 * `group` is the exception because it's an *option bag*, not a value: the shared
 * frame options (`autoFit`, `padding`, `headerHeight`, `togglePlacement`,
 * `behindChildren`, …) almost always come from the layer template, while
 * *individual* fields get patched per node — `NodeResizeBehaviour` writes
 * `group.width` / `group.height` on drag, a state overlay might tweak
 * `padding`. Under a wholesale overwrite the first such patch reduced the
 * resolved group to that one field, so the frame lost auto-fit and every other
 * shared option. Field-level merge keeps a one-field patch a one-field patch.
 *
 * An explicit `group: undefined` still clears the frame — that's how a
 * layer-level resolver says "this node isn't a group" (`(node) => node.type ===
 * 'stage' ? {…} : undefined`).
 */
function assignNodeStyle(target: Partial<NodeStyle>, contribution: Partial<NodeStyle>): void {
  const priorGroup = target.group;
  Object.assign(target, contribution);
  if (priorGroup && 'group' in contribution && contribution.group) {
    // `group` is `readonly` on the public type; `merged` is this function's
    // private accumulator, so writing through the mutable view is safe.
    (target as { group?: GroupOptions }).group = { ...priorGroup, ...contribution.group };
  }
}

/**
 * Marker-registry kind backing each public {@link ArrowShape}. The registry is
 * shared with body shapes, so `'circle'` is already taken — the circular marker
 * registers as `'dot'` and this table is where the two vocabularies meet.
 */
const ARROW_MARKER_KIND: Readonly<Record<Exclude<ArrowShape, 'none'>, string>> = {
  triangle: 'arrow',
  diamond: 'diamond',
  circle: 'dot',
};

/**
 * Ratio of a marker's perpendicular span to its tangent extent, preserving the
 * 4:3 proportion `ArrowMarker`'s defaults describe. Applied when `arrow*Size`
 * pins an explicit length, so a resized marker keeps its silhouette.
 */
const MARKER_WIDTH_RATIO = 3 / 4;

/**
 * Build a connector marker spec from the flat `arrow*` fields of an
 * {@link EdgeStyle}.
 *
 * **`arrow*Size` is pixels** — the marker's tip-to-tail extent along the path.
 * The marker primitives size themselves as a multiple of the host connector's
 * stroke width (so an unsized marker stays proportional to its line), so the
 * pixel value is converted to that scale here. This is the one place the two
 * unit systems meet; consumers write pixels because that is what they mean.
 *
 * Returns `undefined` for `'none'` / absent, which the caller emits verbatim —
 * the marker keys are always present in the spec so the renderer's shallow
 * merge can *remove* a previously-drawn marker.
 */
function markerSpecFor(
  shape: ArrowShape | undefined,
  color: number,
  size: number | undefined,
  alpha: number | undefined,
  strokeWidth: number,
): MarkerShapeSpec | undefined {
  if (shape === undefined || shape === 'none') return undefined;
  const kind = ARROW_MARKER_KIND[shape] ?? 'arrow';
  // A bare number carries no alpha through `applyMarkerFill`; a solid layer does.
  const fill = alpha !== undefined ? { kind: 'solid' as const, color, alpha } : color;
  if (size === undefined || !(strokeWidth > 0)) {
    return { kind, fill } as MarkerShapeSpec;
  }
  const lengthScale = size / strokeWidth;
  // The marker registry is open by design (`kind: string`), so the per-kind
  // scale fields live outside `MarkerShapeSpec`'s declared surface.
  return {
    kind,
    fill,
    lengthScale,
    widthScale: lengthScale * MARKER_WIDTH_RATIO,
  } as MarkerShapeSpec;
}

/**
 * Map a node's canonical `position` to the render origin its shape expects.
 *
 * Most shapes (`circle`, `regular-polygon`, …) are centred at `(x, y)`, so the
 * position passes through unchanged. The `composite` shape draws from its
 * top-left corner, so it's shifted by `-size/2` to sit centred on `position` —
 * matching how layouts (and edge anchoring / obstacle bounds) treat the
 * position as the node centre.
 *
 * Both the full {@link GraphLayer.nodeSpec} rebuild and the position-only fast
 * path in `updateNodeShape` route through this, so a `composite` card lands at
 * the same place whether it's added, dragged, re-laid-out, or re-rendered on
 * hover — otherwise it visibly jumps between the two paths.
 */
function shapeRenderXY(
  shape: NodeShapeOptions,
  pos: { x: number; y: number },
): { x: number; y: number } {
  const sc = shape as { kind?: string; width?: number; height?: number };
  if (sc.kind === 'composite' && typeof sc.width === 'number' && typeof sc.height === 'number') {
    return { x: pos.x - sc.width / 2, y: pos.y - sc.height / 2 };
  }
  return { x: pos.x, y: pos.y };
}

/**
 * Rewrite a {@link NodeShapeOptions} so its intrinsic size fields express
 * the unified `style.size` value. Returns the *same* reference for shape
 * kinds with no canonical size axis (`polygon`, custom) — callers can use
 * `===` to short-circuit a write.
 *
 * Per-kind mapping (see {@link NodeStyle.size} TSDoc):
 *
 *   circle / regular-polygon   → radius = size
 *   rect                       → width = height = 2 * size
 *   arc                        → outerR = size, innerR scaled proportionally
 *   star                       → outerRadius = size, innerRadius scaled
 *   polygon / custom           → passthrough (no normalized size axis)
 */
function normalizeShapeSize(shape: NodeShapeOptions, size: number): NodeShapeOptions {
  // CustomShapeOption widens `kind` to `string & {}`, which intersects the
  // built-in literal kinds in TS's type system — so a plain `switch` on
  // `shape.kind` doesn't narrow the spread away from the custom branch.
  // We dispatch via the literal kind explicitly and re-assert the specific
  // shape type per branch.
  switch (shape.kind) {
    case 'circle':
      return { ...(shape as CircleShapeOption), radius: size };
    case 'regular-polygon':
      return { ...(shape as RegularPolygonShapeOption), radius: size };
    case 'rect': {
      const side = size * 2;
      return { ...(shape as RectShapeOption), width: side, height: side };
    }
    case 'arc': {
      const arc = shape as ArcShapeOption;
      const ratio = arc.outerR > 0 ? arc.innerR / arc.outerR : 0;
      return { ...arc, outerR: size, innerR: size * ratio };
    }
    case 'star': {
      const star = shape as StarShapeOption;
      const ratio = star.outerRadius > 0 ? star.innerRadius / star.outerRadius : 0;
      return { ...star, outerRadius: size, innerRadius: size * ratio };
    }
    default:
      // `polygon` carries its own vertex array; `custom` is opaque. Neither
      // has a uniform size axis we can rewrite without ambiguity, so we
      // leave them alone and signal "no-op" via referential equality.
      return shape;
  }
}

/**
 * Build the effective `NodeOption` by merging the caller's option (if any)
 * with {@link DEFAULT_NODE_STATES}. Consumer entries on `state[name]` win
 * outright — no per-field deep merge. When `applyDefaults` is `false`,
 * just returns the caller's option verbatim.
 */
function mergeNodeOptionWithDefaults(
  opt: NodeOption | undefined,
  applyDefaults: boolean,
): NodeOption | undefined {
  if (!applyDefaults) return opt;
  const mergedState = { ...DEFAULT_NODE_STATES, ...(opt?.state ?? {}) };
  return { ...(opt ?? {}), state: mergedState };
}

/** Sibling of {@link mergeNodeOptionWithDefaults} for edges. */
function mergeEdgeOptionWithDefaults(
  opt: EdgeOption | undefined,
  applyDefaults: boolean,
): EdgeOption | undefined {
  if (!applyDefaults) return opt;
  const mergedState = { ...DEFAULT_EDGE_STATES, ...(opt?.state ?? {}) };
  return { ...(opt ?? {}), state: mergedState };
}

/**
 * Split a `NodeDecorationSpec` / `EdgeDecorationSpec` (a discriminated
 * union with `{ kind, id?, remove?, ...style }`) into the renderer-facing
 * `{ kind, style }` shape. Strips the resolver-only `id` and `remove`
 * fields — they're consumed during {@link resolveNodeDecorations} /
 * {@link resolveEdgeDecorations} and aren't part of the decoration's
 * style payload.
 */
/**
 * Structural equality for an effect's style payload — the guard that lets
 * {@link GraphLayer.syncNodeEffects} skip a slot whose spec did not change.
 *
 * Effect styles are serialisable JSON by construction (named easings, numbers,
 * strings — see the `assertSerialisable` rule), so a recursive compare over
 * plain objects and arrays is exact here. A false *negative* only costs a
 * remount; there is no false positive, because any differing leaf is seen.
 */
function effectStyleEquals(a: unknown, b: unknown): boolean {
  if (Object.is(a, b)) return true;
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    return a.every((v, i) => effectStyleEquals(v, b[i]));
  }
  const ka = Object.keys(a as Record<string, unknown>);
  const kb = Object.keys(b as Record<string, unknown>);
  if (ka.length !== kb.length) return false;
  return ka.every(
    (k) =>
      Object.prototype.hasOwnProperty.call(b, k) &&
      effectStyleEquals((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k]),
  );
}

function splitDecorationSpec(
  spec: NodeDecorationSpec | EdgeDecorationSpec,
  palette?: Readonly<Record<string, number>>,
): { kind: string; style: Record<string, unknown> } {
  const { kind, id: _id, remove: _remove, colorRole, ...style } = spec as NodeDecorationSpec & {
    id?: string;
    remove?: boolean;
    colorRole?: string;
  };
  // A themed decoration: its role's colour, when the palette has it, wins over `color`.
  const themed = colorRole !== undefined ? palette?.[colorRole] : undefined;
  return { kind, style: (themed !== undefined ? { ...style, color: themed } : style) as Record<string, unknown> };
}

/**
 * Translate a graph-level {@link NodeBadge} into the canvas-level
 * {@link BadgeOptions} `setBadge` expects.
 *
 * Sugar fields collapse onto the structured shape spec:
 * - `fill` → first `solid` fill layer; `icon` → second fill layer stacked
 *   on top (mirrors the node-body fill stack in `nodeSpec`).
 * - `strokeColor` + `strokeWidth` → `stroke` on the shape spec.
 * - `labelText` (+ colour / size) → a `'label'` decoration on the badge,
 *   centred on the plate.
 *
 * Nested `decorations` are id-keyed (slot id falls back to `${kind}#<i>`);
 * `effects` flatten into a `{ [kind]: { kind, style } }` record. The
 * canvas-level `setBadge` projects both maps internally.
 */
function nodeBadgeToCanvasOptions(badge: NodeBadge): BadgeOptions {
  const fillLayers: ShapeFillLayer[] = [];
  if (badge.fill !== undefined) {
    fillLayers.push({ kind: 'solid', color: badge.fill });
  }
  if (badge.icon !== undefined) {
    fillLayers.push(badge.icon as ShapeFillLayer);
  }

  const strokeWidth = badge.strokeWidth ?? 0;
  const stroke =
    badge.strokeColor !== undefined && strokeWidth > 0
      ? { color: badge.strokeColor, width: strokeWidth }
      : undefined;

  const shape = {
    ...(badge.shape as unknown as Record<string, unknown>),
    ...(fillLayers.length > 0 ? { fill: fillLayers } : {}),
    ...(stroke ? { stroke } : {}),
    ...(badge.alpha !== undefined ? { alpha: badge.alpha } : {}),
    ...(badge.zIndex !== undefined ? { zIndex: badge.zIndex } : {}),
  } as BadgeOptions['shape'];

  const decorations: Record<string, DecorationSpec> = {};
  if (badge.decorations) {
    badge.decorations.forEach((spec, i) => {
      if (spec.remove) return;
      const slotId = spec.id ?? `${spec.kind}#${i}`;
      const { kind, style } = splitDecorationSpec(spec);
      decorations[slotId] = { kind, style } as DecorationSpec;
    });
  }
  if (badge.labelText !== undefined) {
    decorations.label = {
      kind: 'label',
      style: {
        content: {
          kind: 'text',
          text: badge.labelText,
          ...(badge.labelColor !== undefined ? { fill: badge.labelColor } : {}),
          ...(badge.labelFontSize !== undefined ? { fontSize: badge.labelFontSize } : {}),
        },
        placement: 'center',
      },
    } as DecorationSpec;
  }

  const effects: Record<string, EffectSpec> = {};
  if (badge.effects) {
    for (const [kind, style] of Object.entries(badge.effects)) {
      if (style === undefined || style === null) continue;
      effects[kind] = { kind, style } as EffectSpec;
    }
  }

  return {
    shape,
    placement: badge.placement,
    ...(badge.origin !== undefined ? { origin: badge.origin } : {}),
    ...(badge.offsetX !== undefined ? { offsetX: badge.offsetX } : {}),
    ...(badge.offsetY !== undefined ? { offsetY: badge.offsetY } : {}),
    ...(Object.keys(decorations).length > 0 ? { decorations } : {}),
    ...(Object.keys(effects).length > 0 ? { effects } : {}),
  };
}

/**
 * Edge-side counterpart of {@link nodeBadgeToCanvasOptions}. Translates a
 * graph-level {@link EdgeBadge} into the canvas-level {@link BadgeOptions}
 * `setBadge` expects, carrying the path-only fields (`pathOffset`,
 * `autoRotate`, `keepUpright`) through verbatim. The sugar-to-canvas
 * collapse is identical to the node-side helper — the only structural
 * difference is the `placement` is an {@link EdgeBadgePlacement}, which
 * `setBadge` dispatches on at runtime when the host is a connector.
 */
function edgeBadgeToCanvasOptions(badge: EdgeBadge): BadgeOptions {
  const fillLayers: ShapeFillLayer[] = [];
  if (badge.fill !== undefined) {
    fillLayers.push({ kind: 'solid', color: badge.fill });
  }
  if (badge.icon !== undefined) {
    fillLayers.push(badge.icon as ShapeFillLayer);
  }

  const strokeWidth = badge.strokeWidth ?? 0;
  const stroke =
    badge.strokeColor !== undefined && strokeWidth > 0
      ? { color: badge.strokeColor, width: strokeWidth }
      : undefined;

  const shape = {
    ...(badge.shape as unknown as Record<string, unknown>),
    ...(fillLayers.length > 0 ? { fill: fillLayers } : {}),
    ...(stroke ? { stroke } : {}),
    ...(badge.alpha !== undefined ? { alpha: badge.alpha } : {}),
    ...(badge.zIndex !== undefined ? { zIndex: badge.zIndex } : {}),
  } as BadgeOptions['shape'];

  const decorations: Record<string, DecorationSpec> = {};
  if (badge.decorations) {
    badge.decorations.forEach((spec, i) => {
      if (spec.remove) return;
      const slotId = spec.id ?? `${spec.kind}#${i}`;
      const { kind, style } = splitDecorationSpec(spec);
      decorations[slotId] = { kind, style } as DecorationSpec;
    });
  }
  if (badge.labelText !== undefined) {
    decorations.label = {
      kind: 'label',
      style: {
        content: {
          kind: 'text',
          text: badge.labelText,
          ...(badge.labelColor !== undefined ? { fill: badge.labelColor } : {}),
          ...(badge.labelFontSize !== undefined ? { fontSize: badge.labelFontSize } : {}),
        },
        placement: 'center',
      },
    } as DecorationSpec;
  }

  const effects: Record<string, EffectSpec> = {};
  if (badge.effects) {
    for (const [kind, style] of Object.entries(badge.effects)) {
      if (style === undefined || style === null) continue;
      effects[kind] = { kind, style } as EffectSpec;
    }
  }

  return {
    shape,
    placement: badge.placement,
    ...(badge.origin !== undefined ? { origin: badge.origin } : {}),
    ...(badge.offsetX !== undefined ? { offsetX: badge.offsetX } : {}),
    ...(badge.offsetY !== undefined ? { offsetY: badge.offsetY } : {}),
    ...(badge.pathOffset !== undefined ? { pathOffset: badge.pathOffset } : {}),
    ...(badge.autoRotate !== undefined ? { autoRotate: badge.autoRotate } : {}),
    ...(badge.keepUpright !== undefined ? { keepUpright: badge.keepUpright } : {}),
    ...(Object.keys(decorations).length > 0 ? { decorations } : {}),
    ...(Object.keys(effects).length > 0 ? { effects } : {}),
  };
}

/**
 * Build a `ShapeLabelStyle` from the flat label fields on a NodeStyle.
 * Returns `undefined` when there's no `labelText` — a label without text
 * is meaningless, and silently emitting an empty-text label would show
 * a 0×0 decoration on nodes that only inherit layer-level label *settings*
 * without supplying any text.
 */
function buildShapeLabelStyle(style: Partial<NodeStyle>): ShapeLabelStyle | undefined {
  if (style.labelText === undefined) {
    return undefined;
  }
  return {
    content: {
      kind: 'text',
      text: style.labelText ?? '',
      ...(style.labelColor !== undefined ? { fill: style.labelColor } : {}),
      ...(style.labelFontSize !== undefined ? { fontSize: style.labelFontSize } : {}),
      ...(style.labelFontFamily !== undefined ? { fontFamily: style.labelFontFamily } : {}),
      ...(style.labelFontWeight !== undefined ? { fontWeight: style.labelFontWeight } : {}),
      ...(style.labelFontStyle !== undefined ? { fontStyle: style.labelFontStyle } : {}),
      ...(style.labelAlign !== undefined ? { align: style.labelAlign } : {}),
      ...(style.labelLineHeight !== undefined ? { lineHeight: style.labelLineHeight } : {}),
      ...(style.labelLetterSpacing !== undefined ? { letterSpacing: style.labelLetterSpacing } : {}),
    },
    ...(style.labelPlacement !== undefined ? { placement: style.labelPlacement } : {}),
    ...(style.labelRotation !== undefined ? { rotation: style.labelRotation } : {}),
    ...(style.labelAlpha !== undefined ? { alpha: style.labelAlpha } : {}),
    ...(style.labelMinFontSize !== undefined ? { minFontSize: style.labelMinFontSize } : {}),
    ...(style.labelPriority !== undefined ? { priority: style.labelPriority } : {}),
    ...(style.labelCollisionGroup !== undefined ? { collisionGroup: style.labelCollisionGroup } : {}),
    ...(style.labelForceShow !== undefined ? { forceShow: style.labelForceShow } : {}),
    ...(style.labelMinZoom !== undefined || style.labelMaxZoom !== undefined
      ? {
          visibility: {
            ...(style.labelMinZoom !== undefined ? { minZoom: style.labelMinZoom } : {}),
            ...(style.labelMaxZoom !== undefined ? { maxZoom: style.labelMaxZoom } : {}),
          },
        }
      : {}),
    ...(style.labelOffsetX !== undefined || style.labelOffsetY !== undefined
      ? {
          offset: {
            ...(style.labelOffsetX !== undefined ? { x: style.labelOffsetX } : {}),
            ...(style.labelOffsetY !== undefined ? { y: style.labelOffsetY } : {}),
          },
        }
      : {}),
    ...(buildLabelBackground(style) !== undefined ? { background: buildLabelBackground(style)! } : {}),
  };
}

/** Build the `LabelBackground` payload from flat `labelBackground*` fields. */
function buildLabelBackground(
  style: Partial<NodeStyle> | Partial<EdgeStyle>,
): ShapeLabelStyle['background'] | undefined {
  if (
    style.labelBackgroundFill === undefined
    && style.labelBackgroundAlpha === undefined
    && style.labelBackgroundStrokeColor === undefined
    && style.labelBackgroundStrokeWidth === undefined
    && style.labelBackgroundPadding === undefined
    && style.labelBackgroundCornerRadius === undefined
  ) {
    return undefined;
  }
  return {
    ...(style.labelBackgroundFill !== undefined ? { fill: style.labelBackgroundFill } : {}),
    ...(style.labelBackgroundAlpha !== undefined ? { fillAlpha: style.labelBackgroundAlpha } : {}),
    ...(style.labelBackgroundStrokeColor !== undefined ? { stroke: style.labelBackgroundStrokeColor } : {}),
    ...(style.labelBackgroundStrokeWidth !== undefined ? { strokeWidth: style.labelBackgroundStrokeWidth } : {}),
    ...(style.labelBackgroundPadding !== undefined ? { padding: style.labelBackgroundPadding } : {}),
    ...(style.labelBackgroundCornerRadius !== undefined ? { radius: style.labelBackgroundCornerRadius } : {}),
  };
}

/**
 * Resolve every Resolvable field on a ResolvableNodeStyle against `subject`
 * (raw input data at insert-time, or stored GraphNode at render-time).
 */
function resolveNodeStyleFields<D>(
  cfg: ResolvableNodeStyle<D>,
  subject: D,
): Partial<NodeStyle> {
  const out: Record<string, unknown> = {};
  for (const k of Object.keys(cfg) as (keyof ResolvableNodeStyle<D>)[]) {
    const v = resolveField(cfg[k] as never, subject);
    if (v !== undefined) out[k as string] = v;
  }
  return out as Partial<NodeStyle>;
}

/**
 * Build a `ConnectorLabelStyle` from the flat label fields on an EdgeStyle.
 * Returns `undefined` when there's no `labelText` — same rationale as
 * {@link buildShapeLabelStyle}.
 */
function buildConnectorLabelStyle(style: Partial<EdgeStyle>): ConnectorLabelStyle | undefined {
  if (style.labelText === undefined) {
    return undefined;
  }
  return {
    content: {
      kind: 'text',
      text: style.labelText ?? '',
      ...(style.labelColor !== undefined ? { fill: style.labelColor } : {}),
      ...(style.labelFontSize !== undefined ? { fontSize: style.labelFontSize } : {}),
      ...(style.labelFontFamily !== undefined ? { fontFamily: style.labelFontFamily } : {}),
      ...(style.labelFontWeight !== undefined ? { fontWeight: style.labelFontWeight } : {}),
      ...(style.labelFontStyle !== undefined ? { fontStyle: style.labelFontStyle } : {}),
      ...(style.labelAlign !== undefined ? { align: style.labelAlign } : {}),
      ...(style.labelLineHeight !== undefined ? { lineHeight: style.labelLineHeight } : {}),
      ...(style.labelLetterSpacing !== undefined ? { letterSpacing: style.labelLetterSpacing } : {}),
    },
    ...(style.labelPlacement !== undefined ? { placement: style.labelPlacement } : {}),
    ...(style.labelPathOffset !== undefined ? { pathOffset: style.labelPathOffset } : {}),
    ...(style.labelAutoRotate !== undefined ? { autoRotate: style.labelAutoRotate } : {}),
    ...(style.labelKeepUpright !== undefined ? { keepUpright: style.labelKeepUpright } : {}),
    ...(style.labelAlpha !== undefined ? { alpha: style.labelAlpha } : {}),
    ...(style.labelMinFontSize !== undefined ? { minFontSize: style.labelMinFontSize } : {}),
    ...(style.labelPriority !== undefined ? { priority: style.labelPriority } : {}),
    ...(style.labelCollisionGroup !== undefined ? { collisionGroup: style.labelCollisionGroup } : {}),
    ...(style.labelForceShow !== undefined ? { forceShow: style.labelForceShow } : {}),
    ...(style.labelMinZoom !== undefined || style.labelMaxZoom !== undefined
      ? {
          visibility: {
            ...(style.labelMinZoom !== undefined ? { minZoom: style.labelMinZoom } : {}),
            ...(style.labelMaxZoom !== undefined ? { maxZoom: style.labelMaxZoom } : {}),
          },
        }
      : {}),
    ...(style.labelOffsetX !== undefined || style.labelOffsetY !== undefined
      ? {
          offset: {
            ...(style.labelOffsetX !== undefined ? { x: style.labelOffsetX } : {}),
            ...(style.labelOffsetY !== undefined ? { y: style.labelOffsetY } : {}),
          },
        }
      : {}),
    ...(buildLabelBackground(style) !== undefined ? { background: buildLabelBackground(style)! } : {}),
  };
}

/**
 * Resolve every Resolvable field on a ResolvableEdgeStyle against `subject`.
 */
function resolveEdgeStyleFields<D>(
  cfg: ResolvableEdgeStyle<D>,
  subject: D,
): Partial<EdgeStyle> {
  const out: Record<string, unknown> = {};
  for (const k of Object.keys(cfg) as (keyof ResolvableEdgeStyle<D>)[]) {
    const v = resolveField(cfg[k] as never, subject);
    if (v !== undefined) out[k as string] = v;
  }
  return out as Partial<EdgeStyle>;

}

/** The state the filter dims with — the canonical one, so a host's `state.dimmed` style applies. */
const DIMMED_STATE = 'dimmed';
/** The owner the filter holds its `dimmed` states as, so no other dimmer clears them. */
const FILTER_OWNER = { owner: 'filter' } as const;
