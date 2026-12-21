/**
 * `GraphLayer` public types — option shapes and per-node/per-edge render-spec
 * hints that map domain data to primitive specs.
 */
import type { FilterResult, GraphFilter } from '../filter/types';
import type { CompositePart, CompositeRootSpec } from '@invana/canvas';
import type { ShapeLabelStyle, ConnectorLabelStyle, ShapeFill, ShapeLabelPlacement, ConnectorLabelPlacement, InsetAnchor } from '@invana/canvas';
import type { Point } from '@invana/canvas';
// Type-only (no runtime cycle): the template module declares its shapes in
// terms of this file's `NodeShapeOptions`; we reference its registries here.
import type {
  NodeStructureRegistry,
  NodeStylingRegistry,
  NodeTypeRegistry,
} from '../template/types';
import type { RingDecorationStyle, GlowDecorationStyle, PulseRingDecorationStyle, MarchingAntsDecorationStyle, LiquidFillDecorationStyle, RingConnectorDecorationStyle, GlowConnectorDecorationStyle, MarchingAntsConnectorDecorationStyle, RippleConnectorDecorationStyle, FlyMarkerConnectorDecorationStyle, FlowParticlesConnectorDecorationStyle, RevealConnectorDecorationStyle, ToggleDecorationStyle, TogglePlacement, ResizeHandleDecorationStyle, SelectionFrameDecorationStyle } from '@invana/canvas';
import type {
  GraphEdge,
  GraphNode,
} from '../store/types';

/**
 * A field value that's either a static value or a function that derives the
 * value from the host item (node / edge / raw data).
 *
 * Used on every field of `NodeStyle` / `EdgeStyle` (via `ResolvableNodeStyle`
 * / `ResolvableEdgeStyle`) so callers can supply per-item-derived styling
 * on the layer template (`options.node.style`) or per-instance input
 * (`GraphNode.style`) without spreading hints into every node's `data`.
 *
 * Resolved per render (layer-level) or once at insert (per-input). Keep
 * resolvers cheap and pure — they may run per frame. Recursive returns
 * (a function returning another function) are not unwrapped — return the
 * final value.
 *
 * @example
 * ```ts
 * node: {
 *   style: {
 *     bgFill:    (n) => groupColors[(n.data as Group).group % groupColors.length],
 *     shape:     (n) => ({ kind: 'circle', radius: 12 + Math.sqrt((n.data as N).degree ?? 1) * 4 }),
 *     labelText: (n) => (n.data as N).name,
 *   },
 * }
 * ```
 */
export type Resolvable<T, I> = T | ((input: I) => T);

/** Convenience alias for id-resolvers; `D` is the raw data type on input. */
export type ResolvableId<D> = string | ((data: D) => string);

/**
 * Unwrap a {@link Resolvable} field for `input`. Static values pass through
 * untouched; function values are invoked once with `input` and their return
 * is used. Functions returning further functions are NOT unwrapped — return
 * the final value.
 */
export function resolveField<T, I>(
  v: Resolvable<T, I> | undefined,
  input: I,
): T | undefined {
  return typeof v === 'function' ? (v as (i: I) => T)(input) : v;
}

/** Path-style shortcut for an edge. Maps to the canvas router + pathStyle pair. */
export type EdgePathType =
  | 'straight'
  | 'bezier'
  | 'quadratic'
  | 'bump-radial'
  | 'bump-horizontal'
  | 'bump-vertical'
  | 'step-radial'
  | 'orth'
  | 'manhattan'
  | 'rounded'
  | 'smooth'
  | 'bundle'
  // A layout engine's own curve: `waypoints` are its Bézier control points
  // (ELK `SPLINES` routes).
  | 'spline'
  // Self-loop variants — use when `source === target`. Path geometry is
  // generated from `pathStyleOpts` (angle, radius/stubLength, width/gap)
  // anchored at the host node; the anchor/router pair is degenerate for a
  // self-edge so these styles ignore the polyline beyond its first point.
  | 'loop-curve'
  | 'loop-polyline';

/**
 * Endpoint anchor.
 *
 * - `'boundary'` (default) — trim the endpoint at the node's outline along
 *   the line from the other endpoint. Visually the edge stops at the node
 *   boundary; works with arrows and connector decorations cleanly.
 * - `'center'` — leave the endpoint at the node's centre. The edge passes
 *   through the node visually; rely on z-order (nodes drawn on top) to make
 *   it look like the edge terminates at the boundary. Pick this for radial
 *   layouts so polar pathStyles (e.g. `bump-radial`) compute their tangent
 *   from the true node-centre angle rather than the trimmed cut point.
 * - `'perpendicular'` — exit / enter perpendicular to the host edge of a
 *   rect-like node. Reserved for box-shaped nodes.
 * - `'edge-port'` — attach to a specific point on one face of the node's
 *   bounding box, picked by `{ side, offset }` on the per-endpoint
 *   `sourceAnchorOpts` / `targetAnchorOpts`. Used by the Sankey layout to
 *   stack ribbons along the right face of source and left face of target.
 *
 * Widened to `string` so anchors registered at runtime (e.g. domain-specific
 * port anchors) can be referenced by name.
 */
export type EdgeAnchor = 'boundary' | 'center' | 'perpendicular' | 'edge-port' | (string & {});

/**
 * Initial-load shape passed to `graphLayer.setData(data)`.
 *
 * Carries **input** records — `type` is optional here and the store defaults it
 * to `UNKNOWN_TYPE` on insert. Read the data back with `store.nodes()` /
 * `exportData()` to get the stored form, where `type` is always a `string`.
 */
export interface GraphData {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

/**
/**
 * Canonical interaction-state names with sensible defaults baked into the
 * GraphLayer's resolver. State styling lives on the layer-level
 * {@link NodeOption.state} / per-node `GraphNode.state` catalogue —
 * `default` is intentionally absent (it's the absence of any active state,
 * not a state itself).
 *
 * The state-config map is open-keyed: consumers can declare additional
 * named states (e.g. `'pinned'`, `'flagged'`, `'error'`, `'focused'`)
 * directly on `options.node.state` / `node.state` with the same shape —
 * they compose via the same merge rules. The canonical set below is
 * deliberately small; reach for it only when the named driver applies.
 *
 * ### Driver → state map
 *
 * Each canonical state has a distinct *driver* (what causes the state to
 * be written) and *lifetime* (when it clears). The visual treatments
 * overlap (most are stroke rings of various colours), but the semantics
 * do not — a single node can carry several states simultaneously (e.g.
 * `selected + hover`) and a behaviour should only write the states it
 * owns.
 *
 * | State         | Driver                                    | Lifetime                          | Cardinality       |
 * | ------------- | ----------------------------------------- | --------------------------------- | ----------------- |
 * | `hovered`     | Mouse / touch pointer-over                | Transient — clears on pointer-out | ≤ 1 per layer     |
 * | `selected`    | Click / lasso / brush — user's chosen set | Sticky until explicitly cleared   | 0–N per layer     |
 * | `highlighted` | 1-hop neighbours of the hovered / selected | Transient — clears with the driver | 0–N per layer    |
 * | `dimmed`      | Complement of the focal-emphasis set      | Transient — clears with the driver | 0–N per layer    |
 * | `disabled`    | Data flag — "not interactive"             | Sticky — owned by the data feed   | 0–N per layer     |
 * | `proposed`    | The assistant suggests the element        | Sticky until accepted or rejected | 0–N per layer     |
 * | `staged`      | The element is in the draft               | Sticky until saved or reverted    | 0–N per layer     |
 * | `added`       | Expand brought the element in             | Transient — the host clears it    | 0–N per layer     |
 * | `drift`       | The host marks the element as drifted     | Sticky — owned by the host        | 0–N per layer     |
 *
 * ### Sticky chosen set — `selected`
 *
 * `selected` is the click / lasso / brush state — what the user *chose*.
 * Persists until explicitly deselected. **Multi-select doesn't need its
 * own state**: it's just the same `selected` state applied to every
 * member of `selectedIds: Set<string>`. One node selected → one ring;
 * ten nodes selected → ten rings.
 *
 * `selected` can co-exist with `hovered` — clicking a node doesn't stop
 * it from being hovered.
 *
 * ### Focal-emphasis flow — `highlighted` + `dimmed`
 *
 * Written together by a focal-emphasis behaviour (typically driven by
 * hover or selection). When the user hovers / selects a node:
 * - its 1-hop neighbours go `highlighted` — *supporting cast*,
 * - everyone else goes `dimmed` — *pushed back so the focal set pops*.
 *
 * Both clear together when emphasis ends. Drop the pair if the product
 * never needs the "fade everyone except the focal subgraph" interaction.
 *
 * ### Data-driven — `disabled`
 *
 * Sticky and owned by the data feed (not by an interaction behaviour).
 * `disabled` means "this node isn't interactive". Visually overlaps
 * `dimmed` but they're semantically distinct:
 * - `dimmed` says *"you're focusing elsewhere"* (transient, behaviour).
 * - `disabled` says *"you can't interact with me"* (sticky, data).
 * Conflating them would couple interaction code to data code — keep them
 * separate even if the visual treatment is similar.
 *
 * **Today `disabled` is a visual state only — nothing enforces it.** Naming
 * it in `states[]` applies whatever `state.disabled` overlay you author and
 * nothing more: the node stays pickable, hoverable and selectable. No
 * behaviour consults it, and no picking path filters on it. To actually stop
 * interaction, exclude the node's `type` on the behaviours that shouldn't
 * respond to it (`excludeNodeTypes` on `HoverActivateBehaviour` /
 * `ClickSelectBehaviour`), or veto it with their `enable` predicate. Making
 * this state load-bearing would mean routing it through the same behaviours —
 * a change worth its own RFC, not an assumption to build on.
 */
export type CanonicalStateName =
  /** Mouse / touch pointer is over the node. Transient; one node at a time. */
  | 'hovered'
  /** User's chosen set (click / lasso / brush). Sticky; many at a time. Multi-select is just this state applied to each member of the selection. */
  | 'selected'
  /** 1-hop neighbour of the hovered / selected focal — "supporting cast". Transient; cleared with the focal. */
  | 'highlighted'
  /** Complement of the focal-emphasis set — pushed back so `selected` + `highlighted` pop. Transient. NOT `disabled` — that's a data flag. */
  | 'dimmed'
  /** Data flag: "not interactive". Sticky; owned by the data feed. Visually similar to `dimmed` but semantically distinct (data, not interaction). */
  | 'disabled'
  /**
   * The assistant suggests this element — not part of the data yet. Sticky until
   * the host accepts (clears it) or rejects (removes the element). Drawn as a
   * dashed ring so a suggestion never reads as fact. Nodes and edges.
   */
  | 'proposed'
  /**
   * The element is in the draft — changed or added, not yet saved. Sticky until
   * the draft is saved or reverted. Drawn as a solid accent ring. Nodes and edges.
   */
  | 'staged'
  /**
   * The element has just been brought in (Expand). Transient: the host clears it
   * after a moment. Drawn as a soft green glow. Nodes and edges.
   */
  | 'added'
  /**
   * The element has drifted from its model — the host marks it. Sticky, owned by
   * the host. Drawn as an amber `!` badge on a node, an amber stroke on an edge.
   */
  | 'drift'
  /**
   * A container frame ({@link GroupOptions}) is closed: its descendants are
   * hidden and incident edges re-route to it. Sticky; toggled by
   * `CollapseExpandBehaviour` or authored on the node's `states[]` to start
   * closed. Overlay `state.collapsed` to say what *this* node looks like when
   * closed — see {@link COLLAPSED_STATE}.
   */
  | 'collapsed'
  /**
   * In the board's **pinned set** (`CanvasView.definition.pinned`): someone pinned
   * it to keep track of it. Sticky; saved with the board; many at a time. Not a
   * position lock — a pinned node moves with the layout (`GraphNode.locked` is
   * the lock). `GraphLayer` projects the set onto this state; combine it freely
   * with `selected`, `hovered`, `dimmed`.
   */
  | 'pinned';

/**
 * The state the graph layer gives every node in the board's pinned set
 * (`CanvasView.definition.pinned[layerId]`) — {@link CanonicalStateName}'s
 * `'pinned'`, named so callers don't hardcode the string. Its default look is a
 * pin badge at the node's top right ({@link DEFAULT_NODE_STATES}).
 */
export const PINNED_STATE = 'pinned';

/** Lucide 0.562 `pin`, drawn white: the pinned badge's icon, as a `data:` URL so it needs no network. */
const PIN_ICON_URL =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/></svg>',
  );

/**
 * The state name that closes a container frame — {@link CanonicalStateName}'s
 * `'collapsed'`, named so callers don't hardcode the string.
 *
 * Collapse is **interaction state, not styling**: the truth lives in the
 * store's presence set (`store.setNodeState(id, COLLAPSED_STATE, true)`) or
 * the node's document `states[]`, never in `style`. Two things follow, and
 * they're the point of modelling it this way:
 *
 * - **Every node describes its own closed look**, through the same overlay
 *   catalogue as `hovered` / `selected` — `state.collapsed` on the node, on
 *   the layer template, or on a per-type template. Nothing about a closed
 *   frame is hardcoded in the layer.
 * - Geometry has a sensible default with no authoring: the resolved shape's
 *   own minimal form (`ShapeCtor.collapsedOf` — a `tabbed-rect` closes to its
 *   tab). An overlay that declares its own `shape` opts out of it.
 */
export const COLLAPSED_STATE = 'collapsed';

// ───────────────────────────────────────────────────────────────────────────
// v3 — G6-aligned types (NodeOption / EdgeOption templates)
// See `data-types-instances.md` + `data-types-implementation-plan.md`.
// ───────────────────────────────────────────────────────────────────────────

// ─── NodeShapeOptions (structural geometry, per-shape options) ─────────────

/** Rect-shape option. `cornerRadius` is optional; everything else required. */
export interface RectShapeOption {
  readonly kind: 'rect';
  readonly width: number;
  readonly height: number;
  readonly cornerRadius?: number;
}

/**
 * Rectangle carrying a raised tab on its top edge — the "folder" outline,
 * drawn as one continuous silhouette. Its natural use is a **group frame**:
 * the tab is where the group's title goes, so the frame's contents are never
 * crowded by its own label. See {@link GroupOptions.tabWidth}.
 *
 * `height` describes the **body only**; the rendered node is
 * `tabHeight + height` tall and its `position` is the top of the *tab*.
 * A node label with an `inside-top*` placement is routed into the tab
 * automatically; every other `inside-*` placement stays in the body.
 */
export interface TabbedRectShapeOption {
  readonly kind: 'tabbed-rect';
  readonly width: number;
  /** Height of the body alone, excluding {@link tabHeight}. */
  readonly height: number;
  /**
   * Width of the tab. On a group frame this is normally left to
   * {@link GroupOptions.tabWidth}'s auto-sizing rather than authored.
   */
  readonly tabWidth: number;
  /** Height of the tab, added above the body. */
  readonly tabHeight: number;
  readonly cornerRadius?: number;
  /** Fillet on the tab's top corners. Defaults to {@link cornerRadius}. */
  readonly tabCornerRadius?: number;
  /** Which side the tab hugs. Default `'left'`. */
  readonly tabAlign?: 'left' | 'center' | 'right';
  /** Gap between the {@link tabAlign} edge and the tab. Default `0`. */
  readonly tabOffset?: number;
  /**
   * Horizontal run of the tab's angled side. Default `0` (square tab). The
   * lean falls on the side facing the rest of the frame.
   */
  readonly tabSkew?: number;
  /** Draw the fold line closing the tab's base. Default `true`. */
  readonly tabDivider?: boolean;
}

/** Circle-shape option. */
export interface CircleShapeOption {
  readonly kind: 'circle';
  readonly radius: number;
}

/** Arc (annular sector) shape option. All four geometry params required. */
export interface ArcShapeOption {
  readonly kind: 'arc';
  readonly innerR: number;
  readonly outerR: number;
  readonly startAngle: number;
  readonly endAngle: number;
}

/**
 * Regular n-gon. With `rotation = 0` the first vertex points straight up, so
 * a triangle / pentagon / hexagon points up by default. Pass
 * `rotation: Math.PI / sides` for flat-top.
 */
export interface RegularPolygonShapeOption {
  readonly kind: 'regular-polygon';
  readonly sides: number;
  readonly radius: number;
  readonly rotation?: number;
}

/**
 * N-pointed star. Classic 5-point star uses
 * `{ points: 5, outerRadius: r, innerRadius: r * 0.4 }`.
 */
export interface StarShapeOption {
  readonly kind: 'star';
  readonly points: number;
  readonly innerRadius: number;
  readonly outerRadius: number;
  readonly rotation?: number;
}

/**
 * Free-form polygon. `vertices` are centre-relative — closed implicitly
 * (last vertex connects to first).
 */
export interface PolygonShapeOption {
  readonly kind: 'polygon';
  readonly vertices: ReadonlyArray<Point>;
}

/**
 * Escape-hatch variant for shape kinds registered at runtime via
 * `canvas.primitives.registerShape(name, ctor)`. The widened `kind` accepts
 * any string the type-checker can't match against a built-in variant;
 * additional spec params are erased at the type level but pass through to
 * the renderer untouched at runtime (the adapter spreads the whole shape
 * record into the spec).
 *
 * Authors of custom shapes typically declare a local interface
 * (`interface ChevronShapeOption { kind: 'chevron'; size: number }`) and
 * cast at the boundary (`style: { shape: chevron as NodeShapeOptions }`).
 * The index signature was deliberately omitted here so that discriminant
 * narrowing on the typed built-in variants (`shape.kind === 'rect'` →
 * `RectShapeOption`) keeps working everywhere else in the codebase.
 *
 * Built-in kinds (`'rect'`, `'circle'`, `'arc'`, `'regular-polygon'`,
 * `'star'`, `'polygon'`) are matched by the typed variants above before
 * this fallback applies.
 */
export interface CustomShapeOption {
  readonly kind: string & {};
}

/**
 * Composite "card" shape — a fixed-size rounded body with a `parts[]` list of
 * rects / circles / lines / labels laid out by the caller (or compiled from a
 * {@link CardStructure} by the template system). First-class so node *card*
 * templates are type-safe rather than going through the `as unknown` cast.
 * Maps 1:1 to the canvas `composite` shape spec; `parts` reuses the engine's
 * {@link CompositePart} union.
 */
export interface CompositeShapeOption {
  readonly kind: 'composite';
  readonly width: number;
  readonly height: number;
  readonly cornerRadius?: number;
  /**
   * Background silhouette of the card — a concrete engine root shape (rect /
   * circle / polygon / regular-polygon / star / arc), centred in the box. Omit
   * for a rounded rectangle built from `cornerRadius` + `fill` / `stroke`. Fill,
   * stroke, hit-testing and every decoration follow it.
   */
  readonly root?: CompositeRootSpec;
  readonly fill?: number;
  readonly fillAlpha?: number;
  /** The silhouette's border; `dashArray` (`[dash, gap]`) draws it dashed — a staged card's `added` mark. */
  readonly stroke?: {
    readonly color: number;
    readonly width?: number;
    readonly alpha?: number;
    readonly dashArray?: readonly [number, number];
  };
  readonly parts: readonly CompositePart[];
  /** Clip parts to the root silhouette so edge-touching parts follow the rounded corners. */
  readonly clip?: boolean;
}

/**
 * Closed union of the six shape kinds that `@invana/canvas` registers out
 * of the box. Exported so internal switch-narrowing sites can target it
 * directly via the {@link isBuiltInNodeShape} type guard.
 */
export type BuiltInNodeShapeOptions =
  | RectShapeOption
  | TabbedRectShapeOption
  | CircleShapeOption
  | ArcShapeOption
  | RegularPolygonShapeOption
  | StarShapeOption
  | PolygonShapeOption;

/**
 * Discriminated union of node shape options. The `kind` field enforces
 * per-variant required fields at compile time for the six built-in kinds
 * registered by `@invana/canvas`. {@link CustomShapeOption} provides an
 * open-keyed fallback for shapes registered at runtime by the consumer.
 *
 * Internal call sites that need to read variant-specific fields should
 * narrow via the {@link isBuiltInNodeShape} type guard first — the
 * open-keyed `CustomShapeOption.kind` prevents `switch (shape.kind)` over
 * literals from excluding the custom variant on its own.
 */
export type NodeShapeOptions =
  | BuiltInNodeShapeOptions
  | CompositeShapeOption
  | CustomShapeOption;

/**
 * Type guard separating the typed built-in variants from
 * {@link CustomShapeOption}. Use this before reading variant-specific
 * fields so TypeScript narrows cleanly inside each `case`.
 */
export function isBuiltInNodeShape(
  shape: NodeShapeOptions,
): shape is BuiltInNodeShapeOptions {
  switch (shape.kind) {
    case 'rect':
    case 'circle':
    case 'arc':
    case 'regular-polygon':
    case 'star':
    case 'polygon':
      return true;
    default:
      return false;
  }
}

// ─── NodeIcon / NodeImage / NodeBadge / BadgePlacement ────────────────────

/**
 * Vector inset rendered inside a node's body — glyph (font codepoint), SVG
 * path, SVG by URL, or an icon **by name** from the layer's
 * {@link GraphLayerOptions.iconSet}. Kept structured (discriminated union)
 * because each kind carries different required params.
 *
 * `rotation` (every kind) turns the icon about its own centre, in **radians,
 * clockwise from up**; the node's label and silhouette are not rotated. A
 * styling template can bind it to a record field instead — see
 * `TemplateIcon` (`rotationBind`).
 */
export type NodeIcon =
  | {
      readonly kind: 'glyph';
      readonly char: string;
      readonly fontFamily?: string;
      readonly fontWeight?: number | string;
      readonly fontStyle?: 'normal' | 'italic';
      readonly color?: number;
      readonly alpha?: number;
      readonly sizeRatio?: number;
      readonly anchor?: InsetAnchor;
      readonly rotation?: number;
    }
  | {
      readonly kind: 'svg';
      readonly pathD: string;
      readonly viewBox?: { readonly width: number; readonly height: number };
      readonly strokeWidth?: number;
      readonly color?: number;
      readonly alpha?: number;
      readonly sizeRatio?: number;
      readonly anchor?: InsetAnchor;
      readonly rotation?: number;
    }
  | {
      readonly kind: 'svg-url';
      readonly url: string;
      readonly viewBox?: { readonly width: number; readonly height: number };
      readonly strokeWidth?: number;
      readonly color?: number;
      readonly alpha?: number;
      readonly sizeRatio?: number;
      readonly anchor?: InsetAnchor;
      readonly rotation?: number;
    }
  | {
      /**
       * An icon by **name**, looked up in {@link GraphLayerOptions.iconSet}
       * (name → SVG markup) and drawn as an `svg-url` inset. Plain data — a saved
       * visualisation carries its icons and needs no network. An unknown name
       * draws nothing and warns once per name.
       */
      readonly kind: 'named';
      readonly name: string;
      readonly strokeWidth?: number;
      readonly color?: number;
      readonly alpha?: number;
      readonly sizeRatio?: number;
      readonly anchor?: InsetAnchor;
      readonly rotation?: number;
    };

/**
 * A {@link NodeIcon} that is already a drawable layer — everything except
 * `named`, which {@link GraphLayerOptions.iconSet} resolves first. What badges
 * (which do not resolve names) take.
 */
export type ResolvedNodeIcon = Exclude<NodeIcon, { readonly kind: 'named' }>;

/**
 * Raster image attached to a node. Mirrors the canvas-level `kind: 'image'`
 * `ShapeFillLayer` field-for-field. Two orthogonal sizing knobs:
 *
 * - `fit` (default `'cover'`) — `'cover'` scales by `max(...)` and fully
 *   covers the silhouette's AABB (may crop on the cross-axis);
 *   `'contain'` scales by `min(...)` and fully fits, leaving the
 *   cross-axis margin transparent (the underlying `bgFill` reads
 *   through; the texture sampler is pinned to `clamp-to-edge` so the
 *   margin doesn't tile).
 * - `padding` (default `0`) — pixel inset on the silhouette before fit
 *   math runs. The silhouette is re-traced at that inset for the image
 *   layer only, so the gap between full and inset silhouette paints
 *   from layers underneath (typically a `solid` `bgFill`). Useful when
 *   the host silhouette is more restrictive than its AABB (circle,
 *   polygon, star, arc) and texture corners would otherwise clip
 *   against the curve.
 */
export interface NodeImage {
  readonly url: string;
  readonly alpha?: number;
  readonly fit?: 'cover' | 'contain';
  readonly padding?: number;
}

/**
 * Anchor point on the host node where a badge attaches. The eight cardinal
 * names address the midpoints / corners of the host's axis-aligned bounding
 * box; the `{ x, y }` variant pins to an explicit world point and is rarely
 * needed (use {@link NodeBadge.offsetX} / `offsetY` to nudge an enum anchor
 * before reaching for raw coordinates).
 */
export type BadgePlacement =
  | 'top-right'
  | 'top-left'
  | 'bottom-right'
  | 'bottom-left'
  | 'top'
  | 'bottom'
  | 'left'
  | 'right'
  | { readonly x: number; readonly y: number };

/**
 * Point on the badge's own AABB that lands at the host anchor.
 *
 * - The eight cardinal names mirror {@link BadgePlacement} (without the
 *   custom `{x, y}` variant — origin is always a named point on the badge).
 * - `'center'` centres the badge on the host anchor — yields the classic
 *   "half-overhanging" notification-bubble look.
 *
 * When omitted, the projection defaults to the **mirror** of `placement`
 * (e.g. `placement: 'top-right'` → origin `'bottom-left'`) so the badge
 * sits fully outside the host edge.
 */
export type BadgeOrigin =
  | 'top-right'
  | 'top-left'
  | 'bottom-right'
  | 'bottom-left'
  | 'top'
  | 'bottom'
  | 'left'
  | 'right'
  | 'center';

/**
 * Host-modulation effects on a badge. Re-exports the {@link NodeEffects}
 * surface because a badge is rendered as a shape under the hood — the same
 * `shake` / `breathing` / future shape-effect kinds apply field-for-field.
 */
export type BadgeEffects = NodeEffects;

/**
 * Small overlay attached to a node — e.g. notification dot, count chip,
 * status indicator. A badge is rendered as a real shape, so it inherits the
 * full shape surface: any registered {@link NodeShapeOptions} kind as the
 * plate, optional {@link NodeIcon} as content, optional label text, plus
 * nested {@link decorations} / {@link effects} that compose exactly the way
 * they do on a node body.
 *
 * Position resolves from the host's AABB + the `placement` anchor + an
 * `origin` (which point of the badge sits at the anchor — defaults to the
 * mirror of `placement` so the badge nests fully outside the host edge).
 * Use `'center'` for the half-overhanging notification-bubble look.
 */
export interface NodeBadge {
  /**
   * Stable id within the node, for keyed updates / state-overlay diffing.
   * When omitted, identity falls back to the badge's position in the
   * containing `badges[]` array.
   */
  readonly id?: string;

  /** Anchor point on the host node's AABB, or an explicit world point. */
  readonly placement: BadgePlacement;

  /**
   * Which point of the badge's own AABB lands at the host anchor.
   * Default: mirror of `placement` (badge sits fully outside the host edge).
   * Use `'center'` for the half-overhanging look.
   */
  readonly origin?: BadgeOrigin;

  /**
   * Pure geometry — any registered {@link NodeShapeOptions} kind. Fill /
   * stroke / alpha come from the flat sugar fields below, mirroring the
   * `NodeStyle.shape` + `bgFill` split used for node bodies.
   */
  readonly shape: NodeShapeOptions;

  /** Solid plate colour — projects to the badge shape's first fill layer. */
  readonly fill?: number;
  readonly alpha?: number;
  readonly strokeColor?: number;
  readonly strokeWidth?: number;

  /**
   * Vector inset rendered inside the badge plate (glyph / svg / svg-url).
   * Projects to an extra fill layer stacked on top of the solid plate. A
   * `named` icon is not accepted here — badges do not resolve names.
   */
  readonly icon?: ResolvedNodeIcon;

  /**
   * Optional short text rendered centred on the badge (count "3", "!").
   * Projects to a `'label'` decoration on the badge.
   */
  readonly labelText?: string;
  readonly labelColor?: number;
  readonly labelFontSize?: number;

  /** Pixel offset applied after placement resolution. */
  readonly offsetX?: number;
  readonly offsetY?: number;

  readonly zIndex?: number;

  /**
   * Decorations attached to the badge plate. Each entry is a regular
   * {@link NodeDecorationSpec} — glow, ring, marching-ants, pulse-ring, etc.
   * Identity / merge rules match {@link NodeStyle.decorations} (id-keyed,
   * `remove: true` drops earlier same-id entries from base under a state
   * overlay).
   */
  readonly decorations?: readonly NodeDecorationSpec[];

  /**
   * Effects modulating the badge plate's transform / style each frame
   * (`shake`, `breathing`, …). Same surface as {@link NodeStyle.effects}.
   */
  readonly effects?: BadgeEffects;
}

/**
 * Anchor point along an edge's routed path.
 *
 * - `'start'` / `'end'` — anchored *near* the source / target endpoint with
 *   automatic clearance: the badge is shifted tangentially by its own
 *   half-extent so it kisses the endpoint node's silhouette from outside
 *   rather than half-overlapping it. The natural choice for endpoint
 *   chips, status icons, etc.
 * - `'middle'` — exact arc-length midpoint (`t = 0.5`).
 * - A `number` in `[0, 1]` — raw arc-length `t`, no clearance applied.
 *   Use `placement: 1` when you explicitly want a badge centred on the
 *   silhouette point. Values outside `[0, 1]` are clamped.
 *
 * `'middle'` (not `'center'`) avoids term-clashing with `BadgeOrigin`
 * where `'center'` means "centre the badge on its own AABB".
 */
export type EdgeBadgePlacement = 'start' | 'middle' | 'end' | number;

/**
 * Small overlay attached to an edge — e.g. flow-rate chip on the midpoint,
 * count badge at the source endpoint, arrow-tag at the target. A badge is
 * rendered as a real shape (any registered {@link NodeShapeOptions} kind);
 * placement is parametric along the routed path.
 *
 * Position resolves via `samplePathAt(path, t)` so the badge re-anchors
 * automatically when the path changes (source / target shape moves, anchor
 * / router / waypoints change). For loop edges, `'middle'` naturally lands
 * on the loop apex because the path passes through it at `t ≈ 0.5`.
 *
 * Decorations and effects compose exactly the way they do on
 * {@link NodeBadge}; the badge being shape-rendered means shape decorations
 * (`glow`, `ring`, `marching-ants`, `pulse-ring`, …) apply uniformly.
 */
export interface EdgeBadge {
  /**
   * Stable id within the edge, for keyed updates / state-overlay diffing.
   * When omitted, identity falls back to the badge's position in the
   * containing `badges[]` array.
   */
  readonly id?: string;

  /** Where along the routed path the badge attaches. */
  readonly placement: EdgeBadgePlacement;

  /**
   * Which point of the badge's own AABB lands at the path anchor.
   * Default for edge badges is `'center'` — the badge centres on the path
   * point. Use other origins to lift the badge off the line (e.g.
   * `origin: 'bottom'` puts the badge above the line with its bottom edge
   * touching the path).
   */
  readonly origin?: BadgeOrigin;

  /**
   * Pure geometry — any registered {@link NodeShapeOptions} kind. Fill /
   * stroke / alpha come from the flat sugar fields below, mirroring the
   * `NodeStyle.shape` + `bgFill` split used for node bodies.
   */
  readonly shape: NodeShapeOptions;

  /** Solid plate colour — projects to the badge shape's first fill layer. */
  readonly fill?: number;
  readonly alpha?: number;
  readonly strokeColor?: number;
  readonly strokeWidth?: number;

  /**
   * Vector inset rendered inside the badge plate (glyph / svg / svg-url).
   * Projects to an extra fill layer stacked on top of the solid plate. A
   * `named` icon is not accepted here — badges do not resolve names.
   */
  readonly icon?: ResolvedNodeIcon;

  /**
   * Optional short text rendered centred on the badge (count "3", "!").
   * Projects to a `'label'` decoration on the badge.
   */
  readonly labelText?: string;
  readonly labelColor?: number;
  readonly labelFontSize?: number;

  /**
   * Shift the path-anchor along the local tangent (positive = forward
   * toward `'end'`, negative = backward toward `'start'`). Useful for
   * nudging a `'middle'`-anchored badge sideways without changing `t`.
   */
  readonly pathOffset?: number;

  /** Pixel offset applied after placement resolution. */
  readonly offsetX?: number;
  readonly offsetY?: number;

  /**
   * When `true`, the badge rotates to follow the path tangent at the
   * anchor point. Default `false` (badges stay axis-aligned). Useful for
   * arrow-shaped or directional badges on curved edges.
   */
  readonly autoRotate?: boolean;

  /**
   * When {@link autoRotate} is `true`, flip the badge by 180° on the
   * "downward" half of the path so text decorations stay readable on
   * every edge orientation. Default `true`. Ignored when `autoRotate` is
   * `false`.
   */
  readonly keepUpright?: boolean;

  readonly zIndex?: number;

  /**
   * Decorations attached to the badge plate. Same surface as
   * {@link NodeBadge.decorations} — shape decorations (`glow`, `ring`,
   * `marching-ants`, `pulse-ring`) apply because the badge is itself a
   * shape, regardless of being hosted on a connector.
   */
  readonly decorations?: readonly NodeDecorationSpec[];

  /**
   * Effects modulating the badge plate's transform / style each frame
   * (`shake`, `breathing`, …). Same surface as
   * {@link NodeBadge.effects}.
   */
  readonly effects?: BadgeEffects;
}

// ─── NodeDecorationSpec / EdgeDecorationSpec / NodeEffects ────────────────

/**
 * Common fields on every entry in a `decorations[]` array. The `id` gives
 * stable diff identity (state overlays can re-declare the same id to
 * override, or set `remove: true` to drop a base-level decoration while a
 * state is active). When `id` is absent, identity falls back to `kind + array index`.
 */
export interface DecorationSpecCommon {
  /** Stable id for diffing. Optional — falls back to `kind#<index>` when absent. */
  readonly id?: string;
  /**
   * When `true`, this entry instructs the resolver to drop any earlier-
   * precedence decoration with the same `id`. Use it in a state overlay to
   * temporarily remove a base-level decoration while the state is active.
   */
  readonly remove?: boolean;
  /**
   * The decoration's colour from the layer's active theme palette — a
   * selection ring in the theme's `accent` (`'accent'`, `'selectionRing'`, …).
   * Wins over the style's own `color` whenever the palette has the role, and
   * follows a theme switch. Any palette key resolves, so a categorical slot
   * (`'categorical.3'`) does too.
   */
  readonly colorRole?: string;
}

/**
 * Discriminated union of decoration specs attachable to a node via
 * {@link NodeStyle.decorations}. Each variant pairs `kind` (the registered
 * canvas decoration name) with the matching style payload from
 * `@invana/canvas`.
 *
 * Multiples are allowed — the same kind can appear several times (e.g. an
 * inner + outer ring on a single node), as long as their `id`s differ.
 * `label` is intentionally absent — labels are managed by the flat
 * `labelText` / `label*` fields on `NodeStyle`, not by the decorations
 * array.
 */
export type NodeDecorationSpec =
  | (DecorationSpecCommon & { readonly kind: 'ring' } & RingDecorationStyle)
  | (DecorationSpecCommon & { readonly kind: 'glow' } & GlowDecorationStyle)
  | (DecorationSpecCommon & { readonly kind: 'pulse-ring' } & PulseRingDecorationStyle)
  | (DecorationSpecCommon & { readonly kind: 'marching-ants' } & MarchingAntsDecorationStyle)
  | (DecorationSpecCommon & { readonly kind: 'liquid-fill' } & LiquidFillDecorationStyle)
  | (DecorationSpecCommon & { readonly kind: 'toggle' } & ToggleDecorationStyle)
  | (DecorationSpecCommon & { readonly kind: 'resize-handle' } & ResizeHandleDecorationStyle)
  | (DecorationSpecCommon & { readonly kind: 'selection-frame' } & SelectionFrameDecorationStyle);

/**
 * Discriminated union of decoration specs attachable to an edge via
 * {@link EdgeStyle.decorations}. Mirrors {@link NodeDecorationSpec} for
 * the connector-target decoration registry. `label-connector` is excluded
 * for the same reason `label` is — labels live on the flat label fields.
 */
export type EdgeDecorationSpec =
  | (DecorationSpecCommon & { readonly kind: 'ring-connector' } & RingConnectorDecorationStyle)
  | (DecorationSpecCommon & { readonly kind: 'glow-connector' } & GlowConnectorDecorationStyle)
  | (DecorationSpecCommon & { readonly kind: 'marching-ants-connector' } & MarchingAntsConnectorDecorationStyle)
  | (DecorationSpecCommon & { readonly kind: 'ripple-connector' } & RippleConnectorDecorationStyle)
  | (DecorationSpecCommon & { readonly kind: 'fly-marker-connector' } & FlyMarkerConnectorDecorationStyle)
  | (DecorationSpecCommon & { readonly kind: 'flow-particles-connector' } & FlowParticlesConnectorDecorationStyle)
  | (DecorationSpecCommon & { readonly kind: 'reveal-connector' } & RevealConnectorDecorationStyle);

/**
 * Host-modulation effects on a node (sibling of decorations). Effects don't
 * add geometry — they modulate the host's transform (`shake`, `breathing`) or
 * its style channels (tint / alpha, e.g. `'fade-in'`). **One spec per kind**,
 * so the key *is* the renderer slot: `{ shake: { amplitude: 2 } }` mounts the
 * registered `'shake'` effect with that style.
 *
 * ### Resolution
 *
 * The layer merges this dict across every contributing scope, in the same
 * precedence order it uses for {@link NodeStyle.decorations} — layer template
 * (`NodeOption.style`), then the per-node `style`, then each active state's
 * overlay. Later scopes win *per kind*, so a state overlay can retune one
 * effect without disturbing the others.
 *
 * - `undefined` (key absent) — this scope says nothing; an earlier scope's
 *   entry survives.
 * - `null` — **explicit removal**. The effects analogue of a decoration's
 *   `remove: true`: a higher-precedence scope drops an effect an earlier one
 *   set. An effect that arrives from a `state` overlay is retired
 *   automatically when that state clears.
 *
 * An unregistered `kind`, or one whose registered target is `'connector'`,
 * throws from the renderer rather than being ignored — the same contract as
 * a decoration `kind`.
 *
 * @example
 * ```ts
 * // Layer template: every node in the `error` state breathes.
 * node: { state: { error: { effects: { breathing: { amplitude: 0.2 } } } } }
 * ```
 */
export interface NodeEffects {
  readonly shake?: unknown | null;
  readonly breathing?: unknown | null;
  readonly [kind: string]: unknown | null | undefined;
}

/**
 * Connector-side sibling of {@link NodeEffects} — host-modulation effects on
 * an edge. Identical dict semantics (one spec per kind, key = renderer slot,
 * `null` removes, merged across layer template → per-edge → active states).
 *
 * The registered connector effects are `'breathing-connector'` and
 * `'fade-in-connector'`; a shape-only kind such as `'shake'` throws when the
 * host is a connector.
 *
 * @example
 * ```ts
 * edge: { style: { effects: { 'fade-in-connector': { durationMs: 320 } } } }
 * ```
 */
export interface EdgeEffects {
  readonly 'breathing-connector'?: unknown | null;
  readonly 'fade-in-connector'?: unknown | null;
  readonly [kind: string]: unknown | null | undefined;
}

// ─── GroupOptions ──────────────────────────────────────────────────────────

/**
 * Marks a node as a **compound group** — a visual frame drawn behind its
 * descendants (children point to it via `parentId`). The presence of this
 * field on a node's resolved {@link NodeStyle} is the only signal the layer
 * uses to decide whether to apply group semantics; the structural shape
 * (`style.shape`) stays a regular `rect` / `circle` / etc.
 *
 * Group semantics, in summary:
 *
 * Whether a frame is open or closed is **not** part of these options — it's
 * the {@link COLLAPSED_STATE} node state (`store.setNodeState(id,
 * 'collapsed')`, or `states: ['collapsed']` in the data to start closed).
 * These options describe the frame itself; the state describes its condition,
 * and `state.collapsed` overlays describe how it looks in that condition.
 *
 * - **Expanded** (the `collapsed` state absent):
 *   - The node renders behind its children — z-index pushed underneath when
 *     `behindChildren !== false`, and into the `'backdrop'` paint plane so the
 *     frame sits below its members' connectors too
 *     (`docs/rfcs/fix/2026-08-05-group-frame-occludes-edges.md`).
 *   - **It is still hit-tested like any other node.** `plane` and `zIndex`
 *     govern painting, not picking (`BaseShapeSpec.plane` says so outright),
 *     and the frame is indexed by `PickingIndex` on the same terms as a card.
 *     That is deliberate — it is what lets `DragNodeBehaviour` translate a
 *     group by its frame, `NodeResizeBehaviour` mount handles on it, and
 *     `CollapseExpandBehaviour` close it on a double-click.
 *
 *     The cost is that with `autoFit` most of a frame's area is *uncovered*,
 *     so a pointer in the padding or between two children resolves to the
 *     frame — which reads wrong for a backdrop, and with an `inactiveState`
 *     lets a stray hover dim the whole graph.
 *
 *     **So hover and click-select decline an expanded frame by default**
 *     (`excludeGroups: 'expanded'` on both). A frame is scenery in every graph
 *     that draws one, and the layer already knows which nodes are frames, so
 *     no graph has to name its own. Set `excludeGroups: 'never'` on either
 *     behaviour to opt a diagram back in — hovering a frame to raise its
 *     members is a real design, and that is how to ask for it. Scenery that
 *     *isn't* a group still opts out by type, via
 *     `HoverActivateBehaviourOptions.excludeNodeTypes` /
 *     `ClickSelectBehaviourOptions.excludeNodeTypes`.
 *
 *     Either way the frame stays **picked**: declining *input* rather than
 *     removing it from *picking* is what keeps drag / resize / collapse
 *     working, and it is why no other behaviour is affected. A **collapsed**
 *     frame is excluded by neither default — it is the only visible stand-in
 *     for the members it hides. See
 *     `docs/rfcs/fix/2026-09-21-group-frames-hover-and-select-as-nodes.md`
 *     and
 *     `docs/rfcs/feat/2026-09-22-a-group-frame-is-scenery-but-every-graph-must-say-so.md`.
 *   - With `autoFit: true`, the layer recomputes `width` / `height` (rect)
 *     or `radius` (circle) every flush from the children's bounding box,
 *     plus `padding` and optional `headerHeight`. The declared `width` /
 *     `height` / `radius` fields act as a **lower bound** in this mode.
 *   - With `autoFit: false`, the layer uses the declared `width` / `height`
 *     / `radius` literally; children may visually leak outside.
 *
 * - **Collapsed** (the {@link COLLAPSED_STATE} state active):
 *   - The node renders as a normal interactive node (`hittable: true`,
 *     default z-order). All descendants are hidden from the renderer; edges
 *     pointing at a hidden descendant are re-routed to the nearest visible
 *     collapsed-group ancestor at render time (no mutation to the edge data).
 *   - Auto-fit is skipped and the resolved shape closes to its own minimal
 *     form (`ShapeCtor.collapsedOf` — a `tabbed-rect` becomes its tab; a
 *     `rect` / `circle` has none and keeps its declared size). Author
 *     `state.collapsed.shape` to describe the closed silhouette yourself
 *     instead — declaring a shape there opts out of the minimal form.
 *   - The `+`/`−` toggle is rendered via the {@link ToggleDecorationStyle}
 *     decoration on the group — wire up `CollapseExpandBehaviour` to make the
 *     toggle clickable. A count of the hidden descendants is available too,
 *     opt-in via {@link GroupOptions.showCollapsedCount}.
 *
 * Nested groups fall out of the `parentId` chain for free: a group node
 * whose own `parentId` points at another group becomes a sub-group; the
 * recompute walks deepest-first.
 *
 * Membership uses the existing `GraphNode.parentId` (single hierarchy field
 * shared with tree structures) — no separate group-membership concept.
 */
export interface GroupOptions {
  /**
   * When `true`, the frame's size tracks the bounding box of its direct
   * children (computed every flush). When `false`, the declared `width` /
   * `height` / `radius` are used verbatim. Default `false`.
   */
  readonly autoFit?: boolean;
  /**
   * When `true`, `GroupResizeBehaviour` mounts corner / radial handle
   * decorations on this group and lets the user drag to resize. Composes
   * with `autoFit` per the floor rule on `width` / `height` / `radius`.
   * Default `false`.
   */
  readonly userResizable?: boolean;
  /** Inset around the children bbox before the frame outline. Default `16`. */
  readonly padding?: number;
  /**
   * Show the number of hidden descendants, as white bold text in the middle of
   * the collapsed frame. Default `false`.
   *
   * Off by default because the label is placed `inside-center`, and on a
   * `tabbed-rect` inside placements route into the **tab** — so the count
   * lands on top of the group's own title. Turn it on for frames whose title
   * is elsewhere (or absent). For a corner badge instead, leave this off and
   * set `countBadge` on `CollapseExpandBehaviour`.
   */
  readonly showCollapsedCount?: boolean;
  /**
   * Frame renders at `style.zIndex − 1` so descendants paint on top. Set to
   * `false` to keep the frame at its declared z-index (and let descendants
   * paint underneath when their z-index is lower). Default `true`.
   */
  readonly behindChildren?: boolean;
  /**
   * Height (px) of the band reserved above the children bbox for the
   * group's title. Default `0`.
   *
   * How it *draws* depends on the frame's shape kind:
   *
   * - `kind: 'rect'` / `'circle'` — nothing is drawn. The band only shifts
   *   the auto-fit recompute so a label placed at the top doesn't collide
   *   with the children underneath it.
   * - `kind: 'tabbed-rect'` — the band becomes the frame's **tab**: it's
   *   the folder's title flag, sitting above the body rather than inside
   *   it, and the title renders in it.
   */
  readonly headerHeight?: number;
  /**
   * Width of a `tabbed-rect` frame's tab. Ignored by other shape kinds.
   *
   * Leave it unset (the default) to **auto-size the tab to the title** — the
   * layer measures the group's resolved `labelText` in its resolved font and
   * hands the size to the shape, which decides what to do with it
   * (`ShapeCtor.fitToContent`). That's what keeps a row of frames with
   * differently-sized titles looking consistent without per-frame tuning.
   * Set it to pin every tab to the same width instead.
   */
  readonly tabWidth?: number;
  /**
   * Horizontal breathing room between the title and each end of an
   * auto-sized tab. Default `10`. Ignored when {@link tabWidth} is set.
   */
  readonly tabPadding?: number;
  /** Which side of the frame the tab hugs. Default `'left'`. */
  readonly tabAlign?: 'left' | 'center' | 'right';
  /** Gap between the {@link tabAlign} edge and the tab. Default `0`. */
  readonly tabOffset?: number;
  /**
   * Horizontal run of the tab's angled side — the taper that reads as a
   * folder tab rather than a box. Default `0` (square). The auto-sizing in
   * {@link tabWidth} adds this on top of the measured title, so leaning the
   * tab never squeezes the text.
   */
  readonly tabSkew?: number;
  /**
   * A second, muted run after the title in a `tabbed-rect` frame's tab — a
   * version, a count: `AirRoutes  v1 · v2 draft`. A template over the frame
   * node, `{data.path}` filled from it (`'{data.version}'`); a frame whose
   * note comes out empty draws its title alone. The note is the title's colour
   * at reduced alpha, {@link tabNoteFontSize} px, regular weight, and the
   * auto-sized tab widens to hold both. Ignored by other shape kinds and when
   * {@link tabWidth} pins the tab. Default: none.
   */
  readonly tabNote?: string;
  /** Font size of {@link tabNote}, in px. Default: the title's size minus 2. */
  readonly tabNoteFontSize?: number;
  /**
   * Floor (with `autoFit`) or fixed (without) width. Rect frames only.
   * Ignored for circle frames.
   */
  readonly width?: number;
  /** Sibling of {@link width} for `kind: 'rect'`. */
  readonly height?: number;
  /**
   * Floor (with `autoFit`) or fixed (without) radius. Circle frames only.
   * Ignored for rect frames.
   */
  readonly radius?: number;
  /**
   * Where the auto-attached `+` / `−` toggle sits relative to the group's
   * frame. Two forms:
   *
   * - **Keyword** — one of the {@link TogglePlacement} aliases
   *   (`'bottom'`, `'inside-bottom'`, `'top-right'`, `'bottom-left'`, …).
   *   Resolved against the host's AABB by the toggle decoration.
   * - **Shape-local coords** — `{ x, y }`, an absolute point inside the
   *   host shape's local frame (centre-relative for `circle`, top-left-
   *   relative for `rect`). Use this when none of the keywords place the
   *   toggle where you want it (diagonal offsets, mock-specific spots).
   *
   * Default `'bottom'` — centred just below the silhouette, matching the
   * "small bubble attached to the rim" pattern in the reference UI.
   * Clicks are dispatched at the canvas level by `CollapseExpandBehaviour`,
   * so the toggle remains clickable regardless of whether the resolved
   * position falls inside or outside the host's hit area.
   */
  readonly togglePlacement?: TogglePlacement | { readonly x: number; readonly y: number };
  /**
   * Draw the `+` / `−` toggle button on this frame. Default `true`.
   *
   * `false` mounts no button, so the frame shows no expand / collapse
   * affordance — it reads as a plain container. The group can still be
   * toggled another way: a double-click on the frame
   * (`CollapseExpandBehaviour.doubleClickToToggle`) or the store API. To make
   * a frame not collapsible at all, disable the behaviour instead.
   */
  readonly showToggle?: boolean;
}

// ─── NodeStyle ─────────────────────────────────────────────────────────────

/**
 * Visual + structural style for a node. Flat-prefixed scalars for orthogonal
 * properties (`bgFill`, `bgStrokeWidth`, `labelColor`); polymorphic values
 * kept structured (`shape`, `icon`, `image`, `decorations`, `effects`,
 * `badges`).
 *
 * Per-instance state overlays for a node live at `GraphNode.state`
 * (a sibling of `style`), NOT inside `NodeStyle`.
 */
export interface NodeStyle {
  // ===== Structural geometry =====
  readonly shape?: NodeShapeOptions;

  /**
   * Unified normalized size. When set, overrides the resolved `shape`'s
   * intrinsic size fields at style-resolution time (before the spec reaches
   * the renderer, `boundsOfNode`, or any layout's bounds query). Per-kind
   * mapping:
   *
   * - `circle` / `regular-polygon` — `shape.radius = size`
   * - `rect` — `shape.width = shape.height = 2 * size`
   * - `arc` — `shape.outerR = size` (and `shape.innerR` scaled so its ratio
   *   to `outerR` is preserved)
   * - `star` — `shape.outerRadius = size` (and `shape.innerRadius` scaled to
   *   preserve its ratio)
   * - `polygon` / custom — no canonical size axis; `size` is ignored
   *
   * Honoured uniformly by `boundsOfNode`, `D3ForceLayout` (collide.radius
   * receives the `GraphNode` and reads the normalized `shape.radius` via
   * `resolveNodeStyle`), and `ElkLayout` (reads bounds via `boundsOfNode`).
   * Use this when a single number should drive a node's footprint regardless
   * of which shape kind it renders as — e.g. degree-based sizing,
   * data-driven scaling.
   */
  readonly size?: number;

  /**
   * Marks this node as a compound group (visual frame drawn behind its
   * descendants). See {@link GroupOptions} for the full contract — autoFit
   * vs userResizable, expanded vs collapsed semantics, header band, edge
   * re-routing.
   *
   * Presence of this field is the only discriminator. The structural shape
   * (`shape: { kind: 'rect' | 'circle' }`) is unchanged; groups reuse the
   * same primitives as regular nodes.
   */
  readonly group?: GroupOptions;

  /**
   * When `true`, `NodeResizeBehaviour` mounts corner-handle decorations on
   * this node (rect / circle only) and lets the user drag to resize. The
   * drag writes back to `style.shape.width` / `height` / `radius` directly
   * (and `position` for non-corner-anchored rect drags). Independent from
   * `style.group?.userResizable`, which targets group frames specifically
   * — but both are honoured by the same behaviour, so a single registered
   * `NodeResizeBehaviour` handles every resizable node in the layer.
   */
  readonly resizable?: boolean;

  // ===== Background paint =====
  /**
   * Accepts every `ShapeFillLayer` kind — `solid` / `image` / `glyph` /
   * `svg` / `svg-url` — and arrays for stacked layers. The `image` kind
   * doubles as silhouette filler and inset content via its `fit` field
   * (`'inset'` vs the silhouette modes).
   */
  readonly bgFill?: ShapeFill;
  readonly bgAlpha?: number;
  readonly bgStrokeColor?: number;
  readonly bgStrokeAlpha?: number;
  readonly bgStrokeWidth?: number;
  readonly bgStrokeAlignment?: 'inside' | 'center' | 'outside';
  readonly bgStrokeDashArray?: readonly [number, number];
  readonly bgStrokeDashOffset?: number;
  readonly bgStrokeCap?: 'butt' | 'round' | 'square';
  readonly bgStrokeJoin?: 'miter' | 'round' | 'bevel';

  // ===== Icon / image insets =====
  readonly icon?: NodeIcon;
  readonly image?: NodeImage;

  // ===== Label =====
  readonly labelText?: string;
  readonly labelColor?: number;
  readonly labelFontSize?: number;
  readonly labelFontFamily?: string;
  readonly labelFontWeight?: number | string;
  readonly labelFontStyle?: 'normal' | 'italic';
  readonly labelAlign?: 'left' | 'center' | 'right';
  readonly labelLineHeight?: number;
  readonly labelLetterSpacing?: number;
  readonly labelPlacement?: ShapeLabelPlacement;
  readonly labelOffsetX?: number;
  readonly labelOffsetY?: number;
  readonly labelAlpha?: number;
  readonly labelMinFontSize?: number;
  /** Radians. */
  readonly labelRotation?: number;

  // ===== Label resolution / LOD / collision =====
  /** Hide the label below this camera zoom level. */
  readonly labelMinZoom?: number;
  /** Hide the label above this camera zoom level. */
  readonly labelMaxZoom?: number;
  /** Collision priority — higher wins when two labels overlap. */
  readonly labelPriority?: number;
  /** Collision partition — labels in different groups never compete. */
  readonly labelCollisionGroup?: string;
  /** Bypass collision entirely — label always renders. */
  readonly labelForceShow?: boolean;

  // Label background (flattened from ShapeLabelStyle.background)
  readonly labelBackgroundFill?: number;
  readonly labelBackgroundAlpha?: number;
  readonly labelBackgroundStrokeColor?: number;
  readonly labelBackgroundStrokeWidth?: number;
  readonly labelBackgroundPadding?: number;
  readonly labelBackgroundCornerRadius?: number;

  /**
   * Escape hatch — full `ShapeLabelStyle` payload from `@invana/canvas`.
   * Use this when the flat `label*` fields don't cover the case (wrap,
   * html-text content, custom collision settings, etc.). When set, the
   * adapter uses this payload verbatim instead of building one from the
   * flat fields. Flat label fields are ignored on the same node.
   */
  readonly labelStyle?: ShapeLabelStyle;

  // ===== Badges (multiple) =====
  readonly badges?: readonly NodeBadge[];

  // ===== Decorations (array of discriminated specs) =====
  /**
   * Ordered list of decorations attached to the node. Each entry's `kind`
   * names a registered canvas decoration; the rest of the entry is that
   * decoration's style payload. See {@link NodeDecorationSpec}.
   *
   * The resolver concatenates this array across base style + every active
   * state's overlay, then dedupes by `id` (later precedence wins). Use
   * `remove: true` in a higher-precedence overlay to drop an earlier entry
   * with the same id while a state is active.
   */
  readonly decorations?: readonly NodeDecorationSpec[];

  // ===== Effects (slot dict) — see NodeEffects =====
  readonly effects?: NodeEffects;
}

/**
 * Resolver-aware mirror of {@link NodeStyle}. Each field is either a static
 * value or `(D) => T`. Two scopes use this generic at different `D`:
 *
 *   - `NodeOption.style` — resolvers fire at render (`D` = stored `GraphNode`).
 */
export type ResolvableNodeStyle<D = unknown> = {
  readonly [K in keyof NodeStyle]?: Resolvable<NonNullable<NodeStyle[K]>, D>;
};

/**
 * Layer-level node template — G6's `node` field on GraphOptions. Resolvers
 * fire every frame against the stored `GraphNode`.
 *
 * No `animation` field — per [[feedback_decoration_vs_animation]], animation
 * is the per-frame engine, not a node-level config. Decoration / effect
 * attachments live on `NodeStyle.decorations` / `NodeStyle.effects`.
 */
export interface NodeOption {
  /** Type tag this template defines (e.g. 'person', 'doc'). Optional. */
  readonly type?: string;
  readonly style?: ResolvableNodeStyle<GraphNode>;
  readonly state?: Readonly<Record<string, ResolvableNodeStyle<GraphNode>>>;
  /** Reserved for palette-driven theming. Deferred wiring. */
  readonly palette?: unknown;
}

// ─── Edge mirror ───────────────────────────────────────────────────────────

/** Arrowhead shape catalogue. */
export type ArrowShape = 'triangle' | 'diamond' | 'circle' | 'none';

/**
 * Structural variant of an edge — the three-stage connector pipeline
 * (anchor → router → pathStyle). Variant-specific params live inside
 * `pathStyleOpts`, so this stays non-discriminated.
 */
export interface EdgeShapeOptions {
  readonly pathType?: EdgePathType;
  readonly sourceAnchor?: EdgeAnchor;
  readonly targetAnchor?: EdgeAnchor;
  readonly sourceAnchorOpts?: Readonly<Record<string, unknown>>;
  readonly targetAnchorOpts?: Readonly<Record<string, unknown>>;
  readonly pathStyleOpts?: Readonly<Record<string, unknown>>;
  readonly waypoints?: ReadonlyArray<{ readonly x: number; readonly y: number }>;
}

/** One edge's path as a layout computed it: the type it was routed for, and its points. */
export interface LayoutRoute {
  readonly pathType: EdgePathType;
  readonly waypoints: ReadonlyArray<{ readonly x: number; readonly y: number }>;
}

/** Where a layout's drawing is centred. Polar path types (`bump-radial`, `step-radial`) curve around `origin`. */
export interface LayoutFrame {
  readonly origin: { readonly x: number; readonly y: number };
}

/**
 * The edge geometry one layout run produced — written with
 * `GraphLayer.setLayoutGeometry`, never stored on the edges.
 */
export interface LayoutGeometry {
  /** Routes by edge id. An edge with no entry draws as its style says. */
  readonly routes?: ReadonlyMap<string, LayoutRoute>;
  readonly frame?: LayoutFrame;
}

/** The colour fields of an {@link EdgeStyle} that may follow a theme role ({@link EdgeStyle.colorRoles}). */
export type EdgeColorField = 'strokeColor' | 'labelColor' | 'labelBackgroundFill' | 'arrowTargetColor' | 'arrowSourceColor';

/**
 * Flat-prefixed style bag for an edge. Edges have one stroke (the path), so
 * stroke fields are unprefixed. Arrow ends and label keep their distinct
 * prefixes.
 */
export interface EdgeStyle {
  // ===== Structural =====
  readonly shape?: EdgeShapeOptions;

  // ===== Theme roles =====
  /**
   * Colour fields that follow the active theme: each named field takes the
   * palette's colour for that role (`'selectionRing'`, `'surface'`, …) when the
   * palette names it, the field's own number staying the fallback. A state
   * overlay's roles merge into the base's, so a selected edge keeps its
   * label chip's role.
   */
  readonly colorRoles?: Readonly<Partial<Record<EdgeColorField, string>>>;

  // ===== Path stroke =====
  readonly strokeColor?: number;
  readonly strokeAlpha?: number;
  readonly strokeWidth?: number;
  readonly strokeAlignment?: 'inside' | 'center' | 'outside';
  readonly strokeDashArray?: readonly [number, number];
  readonly strokeDashOffset?: number;
  readonly strokeCap?: 'butt' | 'round' | 'square';
  readonly strokeJoin?: 'miter' | 'round' | 'bevel';

  // ===== Arrows (two ends — flat prefix per end) =====
  readonly arrowSourceShape?: ArrowShape;
  readonly arrowSourceSize?: number;
  readonly arrowSourceColor?: number;
  readonly arrowSourceAlpha?: number;
  readonly arrowTargetShape?: ArrowShape;
  readonly arrowTargetSize?: number;
  readonly arrowTargetColor?: number;
  readonly arrowTargetAlpha?: number;

  // ===== Label =====
  readonly labelText?: string;
  readonly labelColor?: number;
  readonly labelFontSize?: number;
  readonly labelFontFamily?: string;
  readonly labelFontWeight?: number | string;
  readonly labelFontStyle?: 'normal' | 'italic';
  readonly labelAlign?: 'left' | 'center' | 'right';
  readonly labelLineHeight?: number;
  readonly labelLetterSpacing?: number;
  readonly labelPlacement?: ConnectorLabelPlacement;
  readonly labelPathOffset?: number;
  readonly labelAutoRotate?: boolean;
  readonly labelKeepUpright?: boolean;
  readonly labelOffsetX?: number;
  readonly labelOffsetY?: number;
  readonly labelAlpha?: number;
  readonly labelMinFontSize?: number;

  // ===== Label resolution / LOD / collision =====
  /** Hide the label below this camera zoom level. */
  readonly labelMinZoom?: number;
  /** Hide the label above this camera zoom level. */
  readonly labelMaxZoom?: number;
  /** Collision priority — higher wins when two labels overlap. */
  readonly labelPriority?: number;
  /** Collision partition — labels in different groups never compete. */
  readonly labelCollisionGroup?: string;
  /** Bypass collision entirely — label always renders. */
  readonly labelForceShow?: boolean;
  readonly labelBackgroundFill?: number;
  readonly labelBackgroundAlpha?: number;
  readonly labelBackgroundStrokeColor?: number;
  readonly labelBackgroundStrokeWidth?: number;
  readonly labelBackgroundPadding?: number;
  readonly labelBackgroundCornerRadius?: number;

  /**
   * Escape hatch — full `ConnectorLabelStyle` payload from `@invana/canvas`.
   * Use this when the flat `label*` fields don't cover the case (wrap,
   * html-text content, etc.). When set, the adapter uses this payload
   * verbatim instead of building one from the flat fields.
   */
  readonly labelStyle?: ConnectorLabelStyle;

  // ===== Decorations (array of discriminated specs) =====
  /**
   * Ordered list of decorations attached to the edge. Each entry's `kind`
   * names a registered canvas connector-decoration; the rest is that
   * decoration's style payload. See {@link EdgeDecorationSpec}.
   *
   * Resolver semantics match {@link NodeStyle.decorations}: concatenate
   * across base + active state overlays, dedupe by `id`, later precedence
   * wins.
   */
  readonly decorations?: readonly EdgeDecorationSpec[];

  // ===== Badges (multiple, along the routed path) =====
  /**
   * Ordered list of badges attached to the edge. Each entry is a real
   * {@link EdgeBadge} — any registered shape kind as the plate, optional
   * icon / labelText sugar, optional nested decorations and effects.
   * Placement is parametric along the routed path (`'start' | 'middle' |
   * 'end' | number`) and re-anchors automatically when the path changes
   * (source / target shape moves, anchor / router / waypoints change).
   *
   * Resolver semantics match {@link decorations}: concatenate across base
   * + active state overlays, dedupe by `id`, later precedence wins.
   */
  readonly badges?: readonly EdgeBadge[];

  // ===== Effects (slot dict) — see EdgeEffects =====
  /**
   * Host-modulation effects attached to the edge, keyed by registered
   * connector-effect kind. See {@link EdgeEffects} for the merge and removal
   * semantics; the node-side mirror is {@link NodeStyle.effects}.
   */
  readonly effects?: EdgeEffects;
}

/** Resolver-aware mirror of {@link EdgeStyle}; generic over the resolver argument. */
export type ResolvableEdgeStyle<D = unknown> = {
  readonly [K in keyof EdgeStyle]?: Resolvable<NonNullable<EdgeStyle[K]>, D>;
};

/** Layer-level edge template — G6's `edge` field. */
export interface EdgeOption {
  readonly type?: string;
  readonly style?: ResolvableEdgeStyle<GraphEdge>;
  readonly state?: Readonly<Record<string, ResolvableEdgeStyle<GraphEdge>>>;
  readonly palette?: unknown;
}

// ─── Canonical state defaults ─────────────────────────────────────────────

/**
 * Canonical node-state overlays auto-merged into every `GraphLayer`'s
 * `options.node.state` catalogue on construction (unless
 * `GraphLayerOptions.useDefaultStates: false`). Consumer-supplied
 * `options.node.state[name]` entries override individual fields per the
 * normal merge precedence; this map provides the resting visual identity
 * of each canonical state so a layer that touches no state code still
 * gets a sensible hover / select / error ring out of the box.
 *
 * All values are flat NodeStyle fields — extending or overriding is the
 * same shape as any other layer-template state overlay. Decorations are
 * intentionally not declared here so consumers compose them additively
 * (e.g. a ring decoration on hover) without colliding with the canonical
 * stroke treatment below.
 */
export const DEFAULT_NODE_STATES: Readonly<Record<CanonicalStateName, NodeStyle>> = {
  // Hovered — detached white ring sitting 2px outside the body. Real
  // decoration (not a stroke) so it composes cleanly with `selected`'s
  // own ring + halo when both states are active simultaneously.
  hovered: {
    decorations: [
      { kind: 'ring', id: 'canonical-hover-ring', color: 0xffffff, width: 3, gap: 5, alpha: 1 },
    ],
  },
  // Click-selected — sharp ring outside the body plus a soft halo for
  // extra prominence. Ring sits at `gap: 7` with `width: 3`; halo extends
  // a further ~10px outward with quadratic alpha falloff (built into
  // `glow`). `id`s scope the slots so per-layer overlays can swap or
  // remove either independently. Both wear the theme's `selectionRing` role
  // (`colorRole`), so a selection has one colour per theme and follows a theme
  // switch; `color` is only the fallback for a palette without the role.
  selected: {
    decorations: [
      { kind: 'ring', id: 'canonical-select-ring', colorRole: 'selectionRing', color: 0xfacc15, width: 3, gap: 7, alpha: 1 },
      {
        kind: 'glow',
        id: 'canonical-select-halo',
        colorRole: 'selectionRing',
        color: 0xfacc15,
        strokeWidth: 30,
        innerAlpha: 0.4,
        layers: 4,
      },
    ],
  },
  // 1-hop neighbours of the hovered / selected: the theme's `hoverRing` role,
  // as `selected` wears `selectionRing`; `color` is the fallback.
  highlighted: {
    decorations: [
      { kind: 'ring', id: 'canonical-hover-ring', colorRole: 'hoverRing', color: 0xfde68a, width: 3, gap: 5, alpha: 1 },
    ],
  },
  dimmed:      { bgAlpha: 0.25 },
  disabled:    { bgFill: 0x9ca3af, bgAlpha: 0.6 },
  // Proposed — a dashed violet ring: a suggestion, not yet data.
  proposed: {
    decorations: [
      { kind: 'ring', id: 'canonical-proposed-ring', color: 0x8b5cf6, width: 2, gap: 5, alpha: 1, dashArray: [6, 4] },
    ],
  },
  // Staged — a solid blue ring: in the draft, not saved.
  staged: {
    decorations: [{ kind: 'ring', id: 'canonical-staged-ring', color: 0x3b82f6, width: 3, gap: 5, alpha: 1 }],
  },
  // Added — a soft green glow: just brought in.
  added: {
    decorations: [{ kind: 'glow', id: 'canonical-added-glow', color: 0x22c55e, strokeWidth: 24, innerAlpha: 0.45, layers: 4 }],
  },
  // Drift — an amber `!` badge at the top-right corner.
  drift: {
    badges: [
      {
        id: 'canonical-drift-badge',
        placement: 'top-right',
        origin: 'center',
        shape: { kind: 'circle', radius: 8 },
        fill: 0xf59e0b,
        strokeColor: 0xffffff,
        strokeWidth: 1.5,
        labelText: '!',
        labelColor: 0xffffff,
        labelFontSize: 11,
      },
    ],
  },
  // Pinned — a pin badge at the top-right corner: in the board's pinned set.
  pinned: {
    badges: [
      {
        id: 'canonical-pinned-badge',
        placement: 'top-right',
        origin: 'center',
        shape: { kind: 'circle', radius: 9 },
        fill: 0x2563eb,
        strokeColor: 0xffffff,
        strokeWidth: 1.5,
        icon: { kind: 'svg-url', url: PIN_ICON_URL, color: 0xffffff, sizeRatio: 0.6 },
      },
    ],
  },
  // Deliberately empty: a closed frame's *geometry* default is the resolved
  // shape's own minimal form (`ShapeCtor.collapsedOf`), which no static style
  // could express — it differs per silhouette. This entry exists so consumers
  // can override `state.collapsed` like any other canonical state.
  collapsed:   {},
};

/**
 * Canonical edge-state overlays — sibling of {@link DEFAULT_NODE_STATES}.
 * Auto-merged into every `GraphLayer`'s `options.edge.state` catalogue
 * unless `GraphLayerOptions.useDefaultStates: false`.
 */
export const DEFAULT_EDGE_STATES: Readonly<Record<CanonicalStateName, EdgeStyle>> = {
  hovered:     { strokeColor: 0x111827, strokeWidth: 3 },
  // The theme's rings, as the node states wear them; the numbers are the fallbacks.
  selected:    { strokeColor: 0xfacc15, strokeWidth: 3, colorRoles: { strokeColor: 'selectionRing' } },
  highlighted: { strokeColor: 0xfde68a, strokeWidth: 2, colorRoles: { strokeColor: 'hoverRing' } },
  dimmed:      { strokeAlpha: 0.2 },
  disabled:    { strokeColor: 0x9ca3af, strokeAlpha: 0.6, arrowTargetShape: 'none' },
  proposed:    { strokeColor: 0x8b5cf6, strokeWidth: 2, strokeDashArray: [6, 4] },
  staged:      { strokeColor: 0x3b82f6, strokeWidth: 3 },
  added:       { strokeColor: 0x22c55e, strokeWidth: 3 },
  drift:       { strokeColor: 0xf59e0b, strokeWidth: 3 },
  // Edges are never containers; the state exists on the shared canonical union.
  collapsed:   {},
  // Only nodes are pinned; an edge has no pinned look.
  pinned:      {},
};

/** Constructor options for `GraphLayer`. */
export interface GraphLayerOptions {
  /**
   * Node and edge **types** drawn hidden — every element of a listed type, and
   * those that arrive later; an edge whose endpoint's type is hidden goes with
   * it. A layer option, so hiding a type through `canvas.update` is one undo
   * step, rides an export and is captured by a walkthrough step. Each list is
   * replaced whole. The legend and the `graph.typeVisible` command write it.
   */
  hiddenTypes?: { node?: string[]; edge?: string[] };

  /**
   * The **filter**: rules on node fields; the nodes that do not match are
   * dimmed (the canonical `dimmed` state, held as owner `'filter'` so no other
   * dimmer clears it) or hidden (a derived hide, never the explicit `hidden`
   * flag, so *Show all* and a person's own hides are untouched). A layer
   * option like {@link hiddenTypes}: written through `canvas.update` it is one
   * undo step (`edit:filter:*`), rides an export and a walkthrough step. Replaced
   * whole; `undefined` or no rules clears it. The Filter panel and the
   * `graph.filter*` commands write it. See {@link GraphFilter}.
   */
  filter?: GraphFilter;

  /**
   * Node and edge **types** left out of {@link GraphLayer.exportData} — scenery
   * a host draws into the graph that is not data, so a saved state never
   * carries it. Replaced whole by `setOptions`.
   */
  exportSkipTypes?: readonly string[];

  /**
   * Optional pre-built store. If omitted, the layer creates its own with
   * default options (`flushMode: 'sync'`, `unknownEndpoint: 'throw'`). Pass
   * a store you own to share data with other layers / sync code.
   */
  store?: import('../store/GraphStore').GraphStore;

  /**
   * Initial graph content (`{ nodes, edges }`), loaded when the layer mounts —
   * equivalent to calling `setData` right after mount. The *initial* seed only;
   * the live dataset streams / changes later via `layer.setData(...)` or store
   * mutations. Content, not style — lives here on the layer, not in the
   * serialisable canvas config.
   */
  initData?: GraphData;

  /**
   * Layer-level node template (G6's `node` field). Carries `style` (base
   * appearance) and `state` (catalogue of named overlays applied while a
   * state in `node.states[]` is active). Resolver-aware: every field on
   * `style` / each `state[name]` may be a static value or a function
   * `(node: GraphNode) => value` that fires every render.
   */
  node?: NodeOption;

  /** Sibling of {@link node} for edges. */
  edge?: EdgeOption;

  /**
   * Auto-merge {@link DEFAULT_NODE_STATES} / {@link DEFAULT_EDGE_STATES}
   * into `options.node.state` / `options.edge.state` on construction so
   * every canonical state has a sensible default appearance even when the
   * consumer supplied no state overlays. Consumer entries win on a
   * per-name basis (no per-field deep merge here — declare a full
   * `NodeStyle` if you want to replace a default entry). Default `true`.
   */
  useDefaultStates?: boolean;

  /**
   * Minimum hover/click target in screen pixels, forwarded to the
   * internal `PrimitivesRenderer`. Default `6`.
   *
   * Behaves as a *fallback*: exact geometric hits always win; only
   * when no shape contains the cursor does the dispatcher pick the
   * closest candidate within `hitFloorPx` screen pixels. See
   * `PrimitivesRendererOptions.hitFloorPx` for details.
   */
  hitFloorPx?: number;

  /**
   * Reusable node **structure** templates (skeletons: shape / slots / card
   * rows), keyed by name. Referenced by {@link nodeTypes}. No colours.
   */
  nodeStructureTemplates?: NodeStructureRegistry;

  /**
   * Reusable node **styling** templates (roles + typography), keyed by name.
   * Referenced by {@link nodeTypes}. Roles resolve to numbers against the
   * active theme before the renderer; no hex needed (direct colours allowed).
   */
  nodeStylingTemplates?: NodeStylingRegistry;

  /**
   * Per-node-**type** bindings — each maps a node `type` to a structure +
   * styling template and binds its slots to dotted data paths. A node whose
   * `type` has a binding is resolved through it (card → composite shape,
   * simple → shape + label) on top of the layer-level {@link node} template.
   */
  nodeTypes?: NodeTypeRegistry;

  /**
   * Per-edge-**type** styles — `{ read: { strokeColor: 0x2563eb, strokeWidth: 1.25 } }`.
   * An edge whose `type` is a key here takes that style on top of the layer
   * template ({@link edge}) and under its own `style` and active states:
   * template → edge type → layout geometry → per-edge `style` → states. `shape`
   * merges field by field; decorations and badges concatenate, as everywhere else.
   *
   * Plain data, so a saved visualisation carries it, and `GraphLegendLayer`'s
   * edge rows draw each type's swatch from it with no second palette. Merged by
   * `setOptions` — `canvas.update({ layers: { graph: { edgeTypes } } })` adds or
   * replaces a type live.
   */
  edgeTypes?: Readonly<Record<string, Partial<EdgeStyle>>>;

  /**
   * Icons by **name** — `{ waves: '<svg …>…</svg>' }`, name → SVG markup. A
   * node's `icon: { kind: 'named', name: 'waves' }` (set in a styling template,
   * the layer template, per node or in a state overlay) is looked up here and
   * drawn as an `svg-url` inset over a `data:` URL, so it needs no network.
   *
   * Plain data: a saved visualisation carries its icons. Merged by
   * `setOptions`, so `canvas.update({ layers: { graph: { iconSet } } })` adds or
   * replaces icons live. Only the drawing primitives the renderer keeps survive
   * (`path` · `circle` · `ellipse` · `rect` · `line` · `polyline` · `polygon`),
   * stroked in the icon's `color` — an outline set such as Lucide fits. An app
   * builds one from a component library with `iconSetFromLucide` in
   * `@invana/canvas-ui`.
   */
  iconSet?: Readonly<Record<string, string>>;
}

/**
 * Layer-level event payloads (separate from store events). Pointer/drag/etc.
 * arrive in later phases; today this is just the aggregated lifecycle.
 */
export interface GraphLayerEvents {
  'data:changed': {
    addedNodes: number;
    removedNodes: number;
    updatedNodes: number;
    addedEdges: number;
    removedEdges: number;
    updatedEdges: number;
    /**
     * Nodes whose **explicit** hidden flag was set / cleared in this flush
     * (`hideNodes` / `showNodes` / a delta's `hidden` / `shown`). Visibility
     * derived from a collapsed ancestor or pending placement is not counted.
     */
    hiddenNodes: number;
    shownNodes: number;
  };
  'positions:updated': { count: number };
  /**
   * The filter's last pass changed its result ({@link GraphLayer.filterResult}):
   * the match count, the count it looked at, or the mode. `null` when the
   * filter has no rules.
   */
  'filter:changed': { result: FilterResult | null };
  /**
   * A user-driven node drag began. Behaviours emitting this signal the
   * intent to hold a node's position against any physics / layout that
   * would otherwise move it. Layouts (e.g. `D3ForceLayout`) subscribe and
   * apply a *transient* lock — they MUST NOT mutate the store's
   * `GraphNode.locked` flag in response, since that is reserved for
   * user-data semantics (a permanent position lock). The matching `node:drag-end`
   * releases the transient lock.
   *
   * `nodeId` is the *grabbed* node (the gesture's primary). `nodeIds` is the
   * full set of primary nodes being dragged together — `[nodeId]` for a plain
   * single-node drag, or every selected node for a multi-selection drag. Group
   * descendants are NOT listed here; consumers that care about them expand via
   * `store.descendantsOf(id)`.
   */
  'node:drag-start': { nodeId: string; nodeIds: readonly string[] };
  'node:drag-end': { nodeId: string; nodeIds: readonly string[] };
  /**
   * The layer-level style template changed (node / edge defaults or the state
   * catalogue) — emitted by `setNodeDefaults` / `setEdgeDefaults` /
   * `setStateConfigs` (and therefore by any `applyOptions` patch or behaviour
   * that writes the template, e.g. `ColorByBehaviour`). Distinct from
   * `data:changed` (topology / positions). Dependents that mirror resolved
   * styling — e.g. `MiniMapLayer` — subscribe to repaint. See
   * `unified-canvas-options-plan.md` §7.2.
   */
  'style:changed': { scope: 'node' | 'edge' | 'state' };
  /**
   * A group **container** was hidden/shown as a unit via `hideGroup(s)` /
   * `showGroup(s)` / `toggleGroupHidden`. `hidden` is the container's
   * post-change state; fired once per group whose container actually
   * transitioned (no-op calls emit nothing). A convenience signal for a
   * "hidden groups" panel so it needn't filter every member's store
   * `node:visibility`. It is *not* a cache — read the truth from
   * `isGroupHidden(id)` / `hiddenGroups()`. Note: hiding a container via the
   * per-node `hideNode` (which does not sweep the subtree) emits the store's
   * `node:visibility`, not this — subscribe to both if you must catch every
   * path, or just derive from `hiddenGroups()` on `node:visibility`.
   */
  'group:visibility': { groupId: string; hidden: boolean };
  [event: string]: unknown;
}
