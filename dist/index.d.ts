import { EventMap, Layer, LayerOptions, CanvasContext, ResolvedTheme, Behaviour, BehaviourOptions, WorldLayer, WorldLayerHit } from '@invana/canvas';
import maplibregl from 'maplibre-gl';

/**
 * `@invana/graph-layer-maplibre` — public types.
 *
 * The MapLayer owns a MapLibre GL JS map mounted as a sibling DOM element
 * underneath the Pixi canvas, and keeps the canvas camera mirrored to the
 * map's transform every time the user pans / zooms the map. Domain layers
 * (typically `GraphLayer` from `@invana/graph`) pin their content to
 * geographic coordinates via {@link MapLayer.project}.
 */

/** Geographic coordinate as `[longitude, latitude]` in degrees. */
type LngLat = readonly [number, number];
/** A world-coordinate point (mercator pixels at the layer's reference zoom). */
interface WorldPoint {
    x: number;
    y: number;
}
/**
 * Construction-time options for {@link MapLayer}.
 *
 * The layer is intentionally thin: it hosts a MapLibre map, projects
 * `[lng, lat]` to stable world coords (web-mercator pixels at zoom 0), and
 * syncs the canvas camera so anything drawn at those world coords lines up
 * pixel-accurately with the basemap as the user pans / zooms.
 */
interface MapLayerOptions {
    /**
     * MapLibre style URL, or a full StyleSpecification object. **Required for a
     * basemap**: with none, the layer loads a plain blank style and makes no outside
     * request (an air-gapped canvas must not call out unasked). For hosted vector
     * tiles, https://openfreemap.org is free and keyless, e.g.
     * `https://tiles.openfreemap.org/styles/liberty`. `null` clears a previously set
     * style (so {@link basemap} applies again).
     */
    styleUrl?: string | object | null;
    /**
     * The basemap style used while the canvas theme is **dark** — `styleUrl` stays
     * the light / default one. The layer follows the canvas theme signal
     * (`ctx.theme`, `theme:change`): it loads the matching style at mount and
     * `setStyle`s on every flip. With none set, `styleUrl` is used for both kinds
     * (the basemap ignores the theme, as before). e.g.
     * `https://tiles.openfreemap.org/styles/dark`.
     */
    styleUrlDark?: string | object | null;
    /**
     * A built-in basemap, so a canvas needs no tile URL of its own. Used when no
     * explicit `styleUrl` (or, in dark, `styleUrlDark`) applies — an explicit style
     * always wins.
     *
     * | Value | Basemap |
     * |---|---|
     * | `'light'` | OpenFreeMap *Positron*, always |
     * | `'dark'` | OpenFreeMap *Dark*, always |
     * | `'auto'` | Positron while the canvas theme is light, Dark while dark |
     * | `'themed'` | `'auto'`, **plus** a tint from the published palette — water, land, roads, buildings, boundaries and labels take the design-kit family's colours (Rose, Ocean, …), and re-tint on every `theme:change` |
     *
     * `'themed'` tints whatever style is loaded, built-in or explicit, by layer id
     * (the ids the OpenFreeMap styles share); a style lacking a layer skips it. It
     * does nothing under a theme with an empty palette (the `ThemeBehaviour`
     * `{ light, dark }` shorthand). Needs a theme publisher on the canvas — the
     * `ThemeBehaviour`, or `<GraphCanvasApp theme>` — or it stays on the light style.
     *
     * With none set, only `styleUrl` / `styleUrlDark` apply (the blank style if
     * neither is). The built-ins load from `tiles.openfreemap.org`, so — like any
     * hosted style — they are an outside request the app opts into.
     */
    basemap?: 'light' | 'dark' | 'auto' | 'themed';
    /** Initial map centre as `[lng, lat]`. Default `[0, 20]`. */
    center?: LngLat;
    /** Initial MapLibre zoom level (0..22). Default `1.5`. */
    zoom?: number;
    /**
     * Minimum / maximum allowed MapLibre zoom. Defaults `0` / `22`. The canvas
     * camera mirrors `2^zoom` as its scale, so these implicitly clamp how far
     * the user can zoom the engine view too.
     */
    minZoom?: number;
    maxZoom?: number;
    /**
     * Optional DOM element the map is mounted into. If omitted, the layer
     * inserts a new `<div>` as the first child of the Pixi canvas's parent
     * element (so the basemap renders *behind* the Pixi canvas).
     */
    mountTarget?: HTMLElement;
    /**
     * Make the Pixi canvas pointer-event-transparent so MapLibre receives all
     * mouse / touch input (pan, zoom, click). Default `true`. Set `false` if
     * you want Pixi-layer behaviours (hover, click-select) to take input
     * priority — you'll then have to drive map pan/zoom by other means.
     */
    passInputToMap?: boolean;
}
/** {@link MapLayer} state — exposed via `layer.state.getState()`. */
interface MapLayerState {
    /** True after the MapLibre `load` event has fired (style + first tiles in). */
    ready: boolean;
}
/** Event payloads emitted by {@link MapLayer}. */
interface MapLayerEvents extends EventMap {
    /** Fired once after MapLibre's `load` event — style + initial tiles ready. */
    'map:ready': {
        center: [number, number];
        zoom: number;
    };
    /** Fired each time the map transform changes (move / zoom / resize). */
    'map:move': {
        center: [number, number];
        zoom: number;
    };
    /** The map was clicked. `world` is the same point in canvas world units. */
    'map:click': {
        lngLat: [number, number];
        world: WorldPoint;
    };
    /** The pointer moved over the map — at most once per frame. */
    'map:hover': {
        lngLat: [number, number];
        world: WorldPoint;
    };
    /**
     * The raw pointer, for drawing tools. Sent always, but only useful while a tool
     * holds the map's gestures (`MapLayer.suspendGestures`). `move` is at most once
     * per frame; `button` is the DOM button (`down` / `up` / `dblclick`) or the
     * `buttons` bitmask (`move`).
     */
    'map:pointer': {
        phase: 'down' | 'move' | 'up' | 'dblclick';
        lngLat: [number, number];
        world: WorldPoint;
        button: number;
    };
}
/**
 * How a follow camera moves the map — structurally the `TrackingCameraDriver` of
 * `@invana/graph`, declared here so this package needs no dependency on it.
 */
interface MapCameraDriver {
    /** Centre the map on a world point, keeping the zoom. */
    centerOn(x: number, y: number): void;
    /** Subscribe to the user taking the map back (pressing on it). Returns the unsubscribe. */
    onUserGesture(cb: () => void): () => void;
}

/**
 * `MapLayer` — hosts a MapLibre GL JS basemap underneath the Pixi canvas
 * and mirrors its camera transform into `canvas.camera` every frame the map
 * moves. Domain layers (graph, contours, anything drawing in world coords)
 * pin their content to geographic positions via {@link MapLayer.project}.
 *
 * ## Why a Layer at all
 *
 * MapLibre owns its own canvas, camera, and input handling — none of which
 * compose with PixiJS directly. We model the integration as a two-stack
 * overlay:
 *
 * ```
 *   ┌─ host element (the user's container) ─────────────────────────────┐
 *   │  ┌─ MapLibre <div> ────────────────────────────────────────────┐  │
 *   │  │  basemap tiles  (MapLibre's own webgl canvas)               │  │
 *   │  └─────────────────────────────────────────────────────────────┘  │
 *   │  ┌─ Pixi <canvas> (this engine, transparent) ──────────────────┐  │
 *   │  │  graph nodes / edges / overlays                             │  │
 *   │  └─────────────────────────────────────────────────────────────┘  │
 *   └────────────────────────────────────────────────────────────────────┘
 * ```
 *
 * MapLibre drives all pan / zoom — the Pixi canvas is pointer-event-
 * transparent by default so the map receives clicks and drags natively.
 * The MapLayer subscribes to `map.on('move', ...)` and rewrites the
 * `pixi-viewport` transform so the two canvases stay pixel-aligned. Result:
 * a node at world `(x, y)` (= the mercator-pixel projection of some
 * `[lng, lat]`) always lands on the same screen pixel as MapLibre's own
 * `map.project([lng, lat])`.
 *
 * ## Coordinate model
 *
 * The MapLayer projects `[lng, lat]` to **web-mercator pixel coordinates at
 * zoom 0**, where the entire world is a 512×512 px square (MapLibre's tile
 * convention). Two consequences worth understanding:
 *
 * 1. **World positions are stable.** A node's world `(x, y)` doesn't change
 *    when the user zooms the map — only the camera transform does. That
 *    means downstream layers (graph, contours, layouts) don't need to be
 *    re-fed on zoom; they just keep their cached positions.
 * 2. **Canvas scale = `2^zoom`.** The mirrored transform is
 *    `viewport.scale = 2^map.getZoom()`, and `viewport.position` is solved
 *    so the reference point `(lng=0, lat=0)` lands where MapLibre projects
 *    it. Bearing and pitch are locked to 0 because the canvas camera is
 *    affine + uniform-scale; map rotation/tilt would desync the two stacks.
 *
 * ## Constraints
 *
 * - Requires `canvas.init(...)` — the headless `initWithStage` path has no
 *   DOM, so there's nowhere to mount the map. The layer throws on mount
 *   in that case.
 * - Don't register `DragPanBehaviour` / `WheelZoomBehaviour` /
 *   `PinchZoomBehaviour` alongside this layer. They'd fight the map for
 *   the camera, and on a pointer-events-none canvas they'd never see input
 *   anyway.
 * - Cross-layer dependencies (e.g. a graph layer needing the projection)
 *   declare their dep with an explicit `mapLayerId` option and resolve it
 *   via `ctx.layers.get<MapLayer>(...)`. Don't reach for the layer by
 *   guessing — see `architecture-proposal.md` §2.4.
 */

/**
 * The style a `MapLayer` loads when it is not given one: a plain background, no
 * tiles, no sources — so a canvas makes **no outside request** unless the app
 * asks for a basemap with `styleUrl`.
 */
declare const BLANK_STYLE: {
    readonly version: 8;
    readonly name: "invana-blank";
    readonly sources: {};
    readonly layers: readonly [{
        readonly id: "background";
        readonly type: "background";
        readonly paint: {
            readonly 'background-color': "#eef0f3";
        };
    }];
};
/** {@link BLANK_STYLE} on a dark surface: what `basemap: 'none'` draws while the canvas theme is dark. */
declare const BLANK_STYLE_DARK: {
    readonly name: "invana-blank-dark";
    readonly layers: readonly [{
        readonly id: "background";
        readonly type: "background";
        readonly paint: {
            readonly 'background-color': "#1a1c20";
        };
    }];
    readonly version: 8;
    readonly sources: {};
};
/**
 * The built-in basemaps behind `MapLayerOptions.basemap` — free, keyless
 * [OpenFreeMap](https://openfreemap.org) styles. Exported so an app can name them
 * (a basemap picker's list) instead of repeating the URLs.
 */
declare const OPENFREEMAP_STYLES: {
    readonly light: "https://tiles.openfreemap.org/styles/positron";
    readonly dark: "https://tiles.openfreemap.org/styles/dark";
    readonly liberty: "https://tiles.openfreemap.org/styles/liberty";
};
declare class MapLayer extends Layer<MapLayerOptions, MapLayerState, MapLayerEvents> {
    readonly kind = "map-layer";
    private map;
    private mapContainer;
    private ownsMapContainer;
    private originalCanvasPointerEvents;
    private originalCanvasPosition;
    private originalCanvasZIndex;
    /** Callbacks for a user drag of the map — see {@link cameraDriver}. */
    private readonly gestureListeners;
    /** How many tools currently hold the map's drag / double-click-zoom / box-zoom. */
    private gestureHolds;
    private readonly handleMapMove;
    /** Unsubscribe from `theme:change` — set on mount, cleared on unmount. */
    private offTheme;
    /** The style last handed to MapLibre, so a no-op re-resolve skips `setStyle`. */
    private appliedStyle;
    /** Whether the live style carries our `'themed'` paint overrides (so turning it off can reload a clean one). */
    private tinted;
    /** The tint found no layer to dress — warned once, not per theme change. */
    private warnedNoTint;
    constructor(opts: LayerOptions<MapLayerOptions>);
    /** The underlying MapLibre Map. `null` before mount / after unmount. */
    get maplibre(): maplibregl.Map | null;
    protected createState(): MapLayerState;
    /**
     * Project a geographic coordinate to canvas world coordinates.
     *
     * Returns mercator pixels at zoom 0 (a 512×512 square for the whole
     * earth). Stable across map zoom — pin nodes once at setup and let the
     * camera handle the rest.
     *
     * @example
     *   const { x, y } = mapLayer.project([airport.lng, airport.lat]);
     *   graphLayer.setData({ nodes: [{ id, position: { x, y }, ... }], ... });
     */
    project(lngLat: LngLat): WorldPoint;
    /**
     * Inverse of {@link project} — world coords back to `[lng, lat]`. Useful
     * for hit-testing or reporting the geographic location under a cursor.
     */
    unproject(world: WorldPoint): [number, number];
    /**
     * Apply a config patch — the seam `canvas.update({ layers: { [id]: … } })`
     * (and therefore the settings editors + the React wrapper) drives. Merges
     * over the current options, then pushes the live-changeable ones to MapLibre:
     * `styleUrl` swaps the basemap, `center` / `zoom` jump the view, `minZoom` /
     * `maxZoom` re-clamp it.
     *
     * Mount-time-only fields (`mountTarget`, `passInputToMap`) are stored but not
     * re-applied — remove and re-add the layer to change those.
     */
    setOptions(patch: Partial<MapLayerOptions>): void;
    /**
     * The style for the canvas's current theme. An explicit style wins —
     * `styleUrlDark` while dark (when set), otherwise `styleUrl` — then the
     * {@link MapLayerOptions.basemap} built-in, then the blank style.
     */
    private resolveStyle;
    /** Whether the resolved style is a blank one: it takes the theme's surface like a themed basemap does. */
    private isBlank;
    /**
     * `setStyle` only when the theme-resolved style actually changed (or `force`).
     * A swap drops the tint with the old style; the `style.load` handler re-applies it.
     */
    private applyThemedStyle;
    /**
     * Dress the loaded style in the published palette — `basemap: 'themed'` only.
     * Safe to call at any time: before the style is parsed, with no theme yet, or
     * under an empty palette it does nothing. Idempotent, so every `theme:change`
     * (including a family switch that leaves the style URL alone) can call it.
     */
    private applyTint;
    /** Pan/zoom the basemap to a new view. Camera follows automatically via `move`. */
    flyTo(opts: {
        center?: LngLat;
        zoom?: number;
        duration?: number;
    }): void;
    /**
     * Stop the map panning, double-click-zooming and box-zooming under a drawing
     * tool, and start reporting its raw pointer as `map:pointer` events. Returns the
     * **release** function. It is refcounted: two tools can hold the map, and it is
     * handed back only when the last lets go. Releasing twice is harmless, and an
     * unmounted layer restores everything itself.
     *
     * The wheel still zooms and the keyboard still works — a tool does not need
     * them off, and an analyst can zoom while drawing.
     *
     * ```ts
     * const release = map.suspendGestures();
     * // … draw …
     * release(); // always: on Escape, on tool exit, on unmount
     * ```
     */
    suspendGestures(): () => void;
    /** Whether any tool currently holds the map's gestures. */
    get gesturesSuspended(): boolean;
    /** Disable or re-enable the three handlers to match the current holds. */
    private applyGestureHolds;
    /**
     * A camera driver for `@invana/graph`'s `TrackingBehaviour` follow mode. Under
     * a `MapLayer` the canvas camera is a mirror of the map, so following means
     * moving the **map**; the canvas camera then follows through `move`.
     *
     * ```ts
     * new TrackingBehaviour({ id: 'tracking', targetLayerId: 'vessels', cameraDriver: map.cameraDriver() });
     * ```
     *
     * `centerOn` takes world coordinates and keeps the zoom; `onUserGesture` fires
     * when the user **presses on the map** (a wheel zoom keeps the follow). It is a
     * press, not a drag: a follow camera re-centres every frame, which would stop a
     * drag from ever starting.
     */
    cameraDriver(): MapCameraDriver;
    protected onMount(ctx: CanvasContext): void;
    protected onUnmount(ctx: CanvasContext): void;
    /**
     * Solve for the pixi-viewport transform that lines our world axes up with
     * MapLibre's screen pixels.
     *
     * Pixi viewport projects `world -> screen` as `s = w * scale + position`.
     * We pick a fixed reference point (`lng=0, lat=0` — the mercator equator
     * meridian intersection, world coord `(256, 256)` at our reference zoom)
     * and solve:
     *
     *   screen_of_lat0lng0  =  worldRef * (2 ** map.zoom)  +  viewport.position
     *
     * `screen_of_lat0lng0` comes straight from `map.project([0, 0])` —
     * MapLibre handles all the map's internal padding / world-wrap / pixel
     * ratio for us. We then rewrite `viewport.position` to match.
     */
    private syncCameraFromMap;
}

/**
 * Basemap tint — turns the canvas's published theme palette into MapLibre paint
 * overrides, so a basemap wears the active design-kit family (Rose, Ocean, …) and
 * not just a light / dark flip.
 *
 * Pure: {@link computeTint} maps `(style layer list, theme)` → a list of
 * `setPaintProperty` operations and touches no map, so it is unit-tested with a
 * stub layer list. `MapLayer` applies the result.
 *
 * ## What it matches
 *
 * Layers are matched by **id and type**, against the ids the OpenFreeMap styles
 * (`positron` / `dark` / `liberty`) share: a `background`, a `water` fill,
 * `landcover` / `landuse` / `park` fills, `building`, road / rail / bridge / tunnel
 * lines (casings separately), `boundary` lines, and every `symbol` layer. A style
 * that lacks a layer simply gets nothing for it; a style that matches none yields
 * no operations, which `MapLayer` reports once.
 *
 * @module
 */

/** The slice of a MapLibre style layer the tint needs. */
interface TintLayer {
    /** Style layer id. */
    id: string;
    /** Style layer type (`background` · `fill` · `line` · `symbol` · …). */
    type: string;
}
/** One `map.setPaintProperty(layer, prop, value)` call. */
interface TintOp {
    /** Style layer id. */
    layer: string;
    /** Paint property name, e.g. `'fill-color'`. */
    prop: string;
    /** CSS colour string. */
    value: string;
}
/** The theme fields the tint reads. */
type TintTheme = Pick<ResolvedTheme, 'kind' | 'palette'>;
/**
 * The paint overrides that dress `layers` in `theme`'s palette.
 *
 * Needs at least `surface` and `foreground`; with a sparse palette — the
 * `{ light, dark }` shorthand publishes an **empty** one on purpose — returns
 * `[]` and the style is left as authored. `muted` and `accent` fall back to
 * `foreground` when absent.
 *
 * @param layers  The style's layers (`map.getStyle().layers`).
 * @param theme   The published theme (`ctx.theme.current()`).
 */
declare function computeTint(layers: readonly TintLayer[], theme: TintTheme): TintOp[];

/**
 * `GeoPositionBehaviour` — "I'm at this longitude / latitude" as **data**. Nodes
 * whose `data.lng` and `data.lat` are numbers are projected to canvas world
 * coordinates (`projectLngLat`) on load and whenever the layer's data changes, so
 * a story or an app no longer projects in code.
 *
 * Only positions are written, through `store.internal.setPositionsBulk` (the same
 * unrecorded bulk path layouts use) — never the node's `.data`, which is the
 * user's. A node without both numbers is left where it is.
 *
 * The target layer is typed structurally (a store with `nodes()` and
 * `internal.setPositionsBulk`, and a `data:changed` event), so this package
 * needs no dependency on `@invana/graph`. Default `enabled: false`.
 *
 * Note: node positions are `Float32`, so near 512-unit mercator coordinates the
 * resolution is ~3e-5 world units — sub-pixel up to map zoom ~13, a pixel or two
 * at zoom 17. A feed that needs finer than that belongs on `GeoFeaturesLayer`.
 */

/** Constructor options for {@link GeoPositionBehaviour}. */
interface GeoPositionBehaviourOptions extends BehaviourOptions {
    /** Required — id of the `GraphLayer` whose nodes are positioned. */
    targetLayerId: string;
    /** Dotted path of the longitude on the record. Default `'data.lng'`. */
    lngPath?: string;
    /** Dotted path of the latitude on the record. Default `'data.lat'`. */
    latPath?: string;
}
declare class GeoPositionBehaviour extends Behaviour<GeoPositionBehaviourOptions> {
    readonly kind = "geo-position";
    private layer;
    private off;
    constructor(opts: GeoPositionBehaviourOptions);
    /**
     * Project every node that has a longitude and latitude. Returns how many were
     * moved. Called on load and on `data:changed`; callable directly after an edit
     * that does not fire it.
     */
    apply(): number;
    protected onRegister(ctx: CanvasContext): void;
    protected onEnable(): void;
    protected onOptionsChanged(): void;
    protected onDestroy(): void;
}

/**
 * Standalone web-mercator projection — the same math `MapLayer.project` /
 * `MapLayer.unproject` use, exported as free functions so callers can pin data
 * to world coordinates **without holding a layer instance**.
 *
 * That matters for declarative hosts: a React tree builds its `data` before any
 * layer exists (the `<MapLayer>` wrapper constructs the engine layer inside its
 * own effect), so `map.project(...)` isn't reachable at data-shaping time. The
 * projection is pure and camera-independent, so it needs no instance.
 */

/**
 * Edge of the mercator world in canvas world units: mercator pixels at zoom 0,
 * i.e. a 512×512 square for the whole earth (MapLibre's tile convention).
 */
declare const WORLD_SIZE = 512;
/**
 * Project a geographic coordinate to canvas world coordinates (mercator pixels
 * at zoom 0). Stable across map zoom — pin nodes once at setup and let the
 * camera handle the rest.
 *
 * @example
 *   const { x, y } = projectLngLat([airport.lng, airport.lat]);
 *   nodes.push({ id, position: { x, y }, data: { … } });
 */
declare function projectLngLat(lngLat: LngLat): WorldPoint;
/** Inverse of {@link projectLngLat} — world coords back to `[lng, lat]`. */
declare function unprojectWorld(world: WorldPoint): [number, number];

/**
 * Geographic fixes → world fixes, for `@invana/graph`'s `TrackingBehaviour`.
 *
 * The behaviour speaks world units, milliseconds and compass degrees. A GPS or
 * AIS feed speaks longitude / latitude, knots and the same degrees. This is the
 * conversion between them, so `@invana/graph` stays domain-free.
 */
/** A position report as a geographic feed delivers it. */
interface LngLatFix {
    /** Id of the node this fix moves. */
    id: string;
    /** When the object was here, ms. */
    t: number;
    lng: number;
    lat: number;
    /** Compass heading in degrees, 0 = north, clockwise. */
    course?: number;
    /** Ground speed in knots. */
    speedKn?: number;
    /** Ground speed in metres per second — used when `speedKn` is absent. */
    speedMps?: number;
}
/** The same report in world units — what `TrackingBehaviour.pushFixes` takes. */
interface WorldFix {
    id: string;
    t: number;
    x: number;
    y: number;
    course?: number;
    /** World units per second. */
    speed?: number;
}
/**
 * World units covered by one metre of ground at `lat`. Web mercator stretches both
 * axes by `1 / cos(lat)` (it is conformal), so one factor serves any direction and
 * a compass course maps to the same angle on the canvas.
 */
declare function worldUnitsPerMetre(lat: number): number;
/** Convert one geographic fix to a world fix. */
declare function lngLatFix(fix: LngLatFix): WorldFix;
/** Convert a batch — `tracking.pushFixes(lngLatFixes(feed))`. */
declare function lngLatFixes(fixes: readonly LngLatFix[]): WorldFix[];

/**
 * Spherical interpolation between two `[lng, lat]` points along the
 * great-circle (shortest path on the sphere). Returns `n` evenly-spaced
 * samples *including* both endpoints.
 *
 * Used by stories drawing flight routes / airline arcs: the projected
 * polyline of these samples reads as a smooth curve on a mercator basemap.
 * Pure function, no engine dependency — exposed from
 * `@invana/graph-layer-maplibre` because it pairs with {@link MapLayer.project},
 * but works fine without the layer too.
 *
 * Algorithm: classic Slerp on unit-sphere 3-vectors derived from
 * `(lng, lat)`. Falls back to linear interpolation when the two points are
 * effectively coincident (angle ≈ 0), which keeps tiny self-loops from
 * dividing by zero in `sin(0)`.
 */
type LngLatTuple = readonly [number, number];
/**
 * Sample `n` points (`n >= 2`) along the great circle from `from` to `to`.
 *
 * - `n = 2` returns just the endpoints.
 * - `n = 32` (the typical default for flight arcs) gives a visually-smooth
 *   curve at most map zooms; bump to 64+ for long transoceanic routes.
 */
declare function greatCircleSamples(from: LngLatTuple, to: LngLatTuple, n: number): [number, number][];

/**
 * Types for `GeoFeaturesLayer` — GeoJSON (RFC 7946) features plus the few
 * properties the layer reads. Declared here rather than taken from
 * `@types/geojson`: the layer needs seven shapes and no dependency.
 */
/** `[longitude, latitude]` in degrees. */
type Position = readonly [number, number];
interface PointGeometry {
    type: 'Point';
    coordinates: Position;
}
interface LineStringGeometry {
    type: 'LineString';
    coordinates: readonly Position[];
}
interface MultiLineStringGeometry {
    type: 'MultiLineString';
    coordinates: readonly (readonly Position[])[];
}
/** `coordinates[0]` is the outer ring, the rest are holes. Rings are closed (first = last). */
interface PolygonGeometry {
    type: 'Polygon';
    coordinates: readonly (readonly Position[])[];
}
interface MultiPolygonGeometry {
    type: 'MultiPolygon';
    coordinates: readonly (readonly (readonly Position[])[])[];
}
/** The geometry kinds the layer draws. */
type GeoGeometry = PointGeometry | LineStringGeometry | MultiLineStringGeometry | PolygonGeometry | MultiPolygonGeometry;
/**
 * Properties the layer reads. Anything else rides along untouched and comes back
 * out of `toGeoJSON()`.
 *
 * **Style** follows [simplestyle-spec](https://github.com/mapbox/simplestyle-spec):
 * `stroke`, `stroke-width`, `stroke-opacity`, `fill`, `fill-opacity`. A colour is
 * `'#rrggbb'` (or a `0xRRGGBB` number). `stroke-width` is **screen pixels**.
 *
 * **Provenance** (all optional): where a feature came from and how far to trust it.
 */
interface GeoFeatureProperties {
    [key: string]: unknown;
    stroke?: string | number;
    'stroke-width'?: number;
    'stroke-opacity'?: number;
    fill?: string | number;
    'fill-opacity'?: number;
    /** A `Point` with this is drawn as a circle of this ground radius. */
    radiusKm?: number;
    /** A `Point` with this also draws a translucent ring of this radius: "somewhere within". */
    uncertaintyKm?: number;
    /** Where it came from — a sensor, a report, a person. */
    source?: string;
    /** When it was reported, ISO 8601. */
    reportedAt?: string;
    /** Who recorded it. */
    author?: string;
    /** 0–1. Below the layer's `unconfirmed.below` the feature draws dashed and faded. */
    confidence?: number;
    /** Admiralty code: source grade A–F then information grade 1–6, e.g. `'B2'`. */
    reliability?: string;
    /** Free text (a banner such as `'RESTRICTED'`); the app decides what it means. */
    classification?: string;
    /** `false` forces the unconfirmed look regardless of `confidence`. */
    confirmed?: boolean;
}
/** One feature. `id` is required (unlike plain GeoJSON): the layer addresses features by it. */
interface GeoFeature {
    type: 'Feature';
    id: string | number;
    geometry: GeoGeometry;
    properties?: GeoFeatureProperties | null;
}
/** A feature collection, as `toGeoJSON()` returns it. */
interface GeoFeatureCollection {
    type: 'FeatureCollection';
    features: GeoFeature[];
}
/** How one kind of feature looks by default. Every field is optional. */
interface GeoFeatureStyle {
    /** `'#rrggbb'` or `0xRRGGBB`. */
    stroke?: string | number;
    /** Stroke width in screen pixels. */
    strokeWidthPx?: number;
    strokeOpacity?: number;
    /** `'#rrggbb'` or `0xRRGGBB`. Lines have no fill. */
    fill?: string | number;
    fillOpacity?: number;
    /** `[dash, gap]` in screen pixels. */
    dash?: readonly [number, number];
    /** Radius of a `Point` with no `radiusKm`, in screen pixels. */
    pointRadiusPx?: number;
}

/**
 * Geometry for `GeoFeaturesLayer` — pure, no canvas, no clock. GeoJSON in, world
 * coordinates out (`projectLngLat`, the 512-unit Web-Mercator the basemap uses).
 *
 * A polygon with holes is drawn without a renderer change: the **fill** is one
 * closed ring whose outer boundary is joined to each hole by a zero-width bridge
 * (a keyhole polygon), and the **outline** is one stroke-only ring per boundary,
 * so a bridge is filled over but never stroked.
 */

/** A point in world coordinates. */
interface Pt {
    x: number;
    y: number;
}

/**
 * Style resolution for `GeoFeaturesLayer`: a feature's `properties` (simplestyle)
 * over the layer's per-kind defaults over built-in defaults — then the
 * "unconfirmed" rule, which fades and dashes a feature that is not confirmed.
 */

/** What `GeoFeaturesLayer` reads from `options.unconfirmed`. */
interface UnconfirmedRule {
    /** A feature with `confidence` below this draws unconfirmed. Default `0.5`. */
    below?: number;
    /** Stroke dash `[dash, gap]` in screen pixels. Default `[6, 4]`. */
    dash?: readonly [number, number];
    /** Multiplier on stroke and fill opacity. Default `0.6`. */
    alpha?: number;
}

/**
 * `GeoFeaturesLayer` — areas, routes and radii from GeoJSON. A `WorldLayer` that
 * owns a set of features (RFC 7946: `Polygon` with holes, `MultiPolygon`,
 * `LineString`, `MultiLineString`, `Point` with `radiusKm`) and publishes them as
 * specs. A feature is **not a node**: it never enters a layout, a legend count or
 * the unsaved tracker (the `GroupFramesLayer` pattern).
 *
 * - **Style** comes from a feature's simplestyle `properties`, else the per-kind
 *   `defaults` in config. Widths are **screen pixels**: the layer republishes on
 *   zoom *settle*, so a border is one thickness at every zoom.
 * - **Labels** sit at the visual centre of the largest polygon (holes respected),
 *   from `properties[labelKey]`, in a renderer label policy that keeps them one
 *   size on screen.
 * - **Trust.** Provenance fields ride on `properties`; a feature that is
 *   `confirmed: false` or has `confidence` under `unconfirmed.below` draws dashed
 *   and faded, and `uncertaintyKm` draws a translucent ring around a point.
 * - **Events.** `feature:click` / `feature:hover`. Under a `MapLayer` the map owns
 *   the pointer, so pass its id as `mapLayerId` and the layer listens to the map's
 *   forwarded `map:click` / `map:hover`; on a plain canvas it listens to the canvas.
 * - **Data.** Features live in this layer (not the kernel's annotation
 *   collection, which has no undo path), addressed by `id`. `toGeoJSON()` gives
 *   them back.
 *
 * Geometry is cached per feature, so a zoom changes paint only.
 */

/** Options for {@link GeoFeaturesLayer}. Everything but `mapLayerId` is a setting (`config.layers.<id>`). */
interface GeoFeaturesLayerOptions {
    /** Wiring: id of the `MapLayer` whose forwarded clicks / hovers pick features. Omit on a plain canvas. */
    mapLayerId?: string;
    /** The features to draw. Setting it again replaces them all. */
    features?: readonly GeoFeature[];
    /** How each kind of feature looks when its `properties` do not say. */
    defaults?: {
        polygon?: GeoFeatureStyle;
        line?: GeoFeatureStyle;
        point?: GeoFeatureStyle;
    };
    /** The property a label reads. Default `'name'`. */
    labelKey?: string;
    /** Label size in screen pixels. Default `12`. */
    labelFontPx?: number;
    /** Label colour, `'#rrggbb'` or `0xRRGGBB`. Default near-black. */
    labelColor?: string | number;
    /** A white pill behind the label. Default `true`. */
    labelBackground?: boolean;
    /** Labels show from this camera scale (`2 ** mapZoom`). Default: always. */
    labelMinZoom?: number;
    /** Labels hide above this camera scale. Default: never. */
    labelMaxZoom?: number;
    /** The unconfirmed look. */
    unconfirmed?: UnconfirmedRule;
    /** Opacity of the `uncertaintyKm` ring's fill. Default `0.12`. */
    uncertaintyFillOpacity?: number;
    /** A click or hover within this many screen pixels of a line or point hits it. Default `6`. */
    hitTolerancePx?: number;
    /** Wait this long after a zoom or an edit before republishing. Default `100` ms. */
    republishDebounceMs?: number;
}
/** Events emitted by {@link GeoFeaturesLayer}. */
interface GeoFeaturesLayerEvents extends EventMap {
    /** A feature was clicked. */
    'feature:click': {
        id: string;
        feature: GeoFeature;
        lngLat: [number, number];
        world: Pt;
    };
    /** The feature under the pointer changed (`null` id when it left every feature). */
    'feature:hover': {
        id: string | null;
        feature: GeoFeature | null;
        lngLat: [number, number];
        world: Pt;
    };
    /** A feature was added, updated or removed — or all of them replaced (`'reset'`, `id` null). Fired for edits, undo and redo alike. */
    'feature:change': {
        kind: 'add' | 'update' | 'remove' | 'reset';
        id: string | null;
    };
    /** A repaint finished — `features` repainted, `specs` published, and how long it took. For diagnostics and budgets. */
    publish: {
        features: number;
        specs: number;
        durationMs: number;
    };
}
/** Defaults for {@link GeoFeaturesLayerOptions}. */
declare const GEO_FEATURES_LAYER_DEFAULTS: {
    readonly labelKey: "name";
    readonly labelFontPx: 12;
    readonly labelColor: 1120295;
    readonly labelBackground: true;
    readonly uncertaintyFillOpacity: 0.12;
    readonly hitTolerancePx: 6;
    readonly republishDebounceMs: 100;
};
/** One recorded edit — what the operation log replays forward and back. */
type GeoFeatureOp = {
    kind: 'add';
    feature: GeoFeature;
    index: number;
} | {
    kind: 'remove';
    feature: GeoFeature;
    index: number;
} | {
    kind: 'update';
    id: string;
    before: GeoFeature;
    after: GeoFeature;
};
declare class GeoFeaturesLayer extends WorldLayer<GeoFeaturesLayerOptions, object, GeoFeaturesLayerEvents, never, WorldLayerHit> {
    readonly kind = "geo-features-layer";
    private readonly entries;
    private specs;
    private projector;
    private readonly subs;
    private timer;
    /** The camera scale the last publish was made at. */
    private paintedScale;
    private labelTier;
    private hovered;
    private readonly warned;
    /** The transient shape being drawn or measured — drawn, never stored, never recorded. */
    private draft;
    /** Unregisters this layer as a source of the canvas's operation log. */
    private offLog;
    constructor(opts: LayerOptions<GeoFeaturesLayerOptions>);
    protected createState(): object;
    /** Replace every feature. Bad ones are dropped with one warning per id. */
    setFeatures(features: readonly GeoFeature[]): void;
    /** Add a feature. `false` (with a warning) when the id exists or the geometry is unusable. */
    addFeature(feature: GeoFeature): boolean;
    /** Replace a feature's geometry and/or properties. `false` when the id is unknown or the result is unusable. */
    updateFeature(id: string | number, patch: Partial<Omit<GeoFeature, 'id' | 'type'>>): boolean;
    /** Remove a feature. `true` if it existed. */
    removeFeature(id: string | number): boolean;
    /** One feature by id. */
    getFeature(id: string | number): GeoFeature | undefined;
    /** Every feature, in the order they were added. */
    features(): GeoFeature[];
    /** The features as a GeoJSON `FeatureCollection` — what was put in, `properties` and all. */
    toGeoJSON(): GeoFeatureCollection;
    /** The features as a GeoJSON string, ready to save or send. `pretty` indents by two spaces. */
    toGeoJSONString(opts?: {
        pretty?: boolean;
    }): string;
    /**
     * Show a **draft**: one transient shape — what is being drawn, or a measurement
     * readout (its `name` is the text). It is drawn dashed and faded, is never in
     * `features()` or `toGeoJSON()`, never picked by `featureAt`, and never
     * recorded. `null` clears it. Unusable geometry clears it too, with no warning:
     * a draft is often one vertex short.
     */
    setDraft(feature: GeoFeature | null): void;
    /**
     * Apply a config patch — the seam `canvas.update({ layers: { [id]: … } })` and
     * the settings editor drive. `features`, when present, replaces them all;
     * `mapLayerId` is wiring, read once on mount. Everything else repaints.
     */
    setOptions(patch: Partial<GeoFeaturesLayerOptions>): void;
    protected onMount(ctx: CanvasContext): void;
    protected onUnmount(): void;
    /** Called by the canvas every frame: keeps labels sharp as the zoom crosses a tier. */
    tickAnimations(dt: number): void;
    hitTest(worldX: number, worldY: number): WorldLayerHit | null;
    /** The id of the feature at a world point, or `null`. Points beat lines beat areas; later beats earlier. */
    featureAt(worldX: number, worldY: number): string | null;
    /** Number of specs currently published — for tests and diagnostics. */
    get publishedCount(): number;
    private warnOnce;
    /** Validate, project and store one feature. `false` when it is unusable. */
    private ingest;
    /** Ids to republish on the next pass (when not repainting everything). */
    private readonly stale;
    private repaintAll;
    private schedule;
    /** The visual-centre label point of a feature (pole of inaccessibility / line midpoint), or `null`. */
    private labelPoint;
    /** Journal ops that have just been applied, unless there is no log or a replay is running. */
    private record;
    /** Move an existing entry to draw-order position `index` (the `Map` keeps insertion order). */
    private moveTo;
    /**
     * Replay recorded ops — forward in order, or their inverses in reverse. Nothing
     * written here is recorded again (the log is replaying), and each change is
     * announced so an app listening to `feature:change` follows undo and redo.
     */
    private applyOps;
    /** Take every spec an entry published off the map (also used for the draft). */
    private retireEntry;
    /** Take every spec a feature published off the map. */
    private retire;
    private publish;
    /** Build and publish every spec for one feature at `scale`. */
    private paint;
    /** The label style for a feature at `scale`, or `null` when it has no text or is out of its zoom band. */
    private labelFor;
    private click;
    private hover;
}

/**
 * `AreaQueryBehaviour` — "which of these were inside that area?" Ask it for the
 * nodes of a graph layer that are inside a feature, within N km of a feature, of a
 * point, or of a route, and it selects them.
 *
 * - **A node is where its position is.** Positions are world units, converted to
 *   longitude / latitude; a node's drawn size is not consulted, so the answer does
 *   not change with zoom. (Positions are `Float32`: a node a few metres from a
 *   boundary may land on either side.)
 * - **Distances are geodesic** (the sphere), never world units.
 * - **Selection goes through `ClickSelectBehaviour`**, found by the explicit
 *   `clickSelectId`, as `LassoSelectBehaviour` does — selection stays that
 *   behaviour's. Without one the nodes get the `selected` state.
 * - **`autoQuery`** (off by default) re-selects whenever a feature is added or
 *   changed on the features layer — so drawing a polygon selects what is in it.
 *
 * `query` only reads and works any time; `select` changes the selection and needs
 * the behaviour enabled. The graph layer is typed structurally (a store with
 * `nodes()` and `setNodeState`), so this package needs no dependency on
 * `@invana/graph`.
 *
 * ```ts
 * const q = new AreaQueryBehaviour({ id: 'query', targetLayerId: 'graph', featuresLayerId: 'geo', clickSelectId: 'select' });
 * q.select({ featureId: 'zone-1', km: 5 }); // inside zone-1 or within 5 km of it
 * q.select({ point: [78.49, 17.38], km: 25 });
 * q.select({ line: route, km: 2 });
 * ```
 */

/** What to ask for. `km` widens "inside" to "or within this far of it". */
type AreaQuery = {
    featureId: string | number;
    km?: number;
} | {
    point: Position;
    km: number;
} | {
    line: readonly Position[];
    km: number;
};
/** Options for {@link AreaQueryBehaviour}. */
interface AreaQueryBehaviourOptions extends BehaviourOptions {
    /** Required — id of the `GraphLayer` whose nodes are queried. */
    targetLayerId: string;
    /** Required — id of the `GeoFeaturesLayer` that holds the features a query names. */
    featuresLayerId: string;
    /** Id of the `ClickSelectBehaviour` the result is selected through. Without one nodes get the `selected` state. */
    clickSelectId?: string;
    /** Re-select on every feature added or changed. Default `false`. */
    autoQuery?: boolean;
    /** The `km` used by `autoQuery`: `0` selects what is inside, more adds what is near. Default `0`. */
    withinKm?: number;
}
declare class AreaQueryBehaviour extends Behaviour<AreaQueryBehaviourOptions> {
    readonly kind = "area-query";
    private layer;
    private features;
    private off;
    constructor(opts: AreaQueryBehaviourOptions);
    /**
     * The ids of the nodes that match, without selecting them. Empty for an unknown
     * feature id. A line or point query needs `km > 0` (a line has no inside).
     */
    query(q: AreaQuery): string[];
    /**
     * Select the nodes that match, **replacing** the selection, and return their ids.
     * Does nothing (returns `[]`) while the behaviour is disabled.
     */
    select(q: AreaQuery): string[];
    protected onRegister(ctx: CanvasContext): void;
    protected onDestroy(): void;
    private get clickSelectId();
    private matcherFor;
}

/**
 * `PointerCollector` — the pure state machine behind the drawing and measuring
 * tools. It knows nothing about maps, layers or the DOM: it is fed clicks, pointer
 * moves and three keys, and says what shape is being built.
 *
 * | Shape | Vertices | Finishes on |
 * |---|---|---|
 * | `polygon` | 3 or more | double-click or Enter |
 * | `line` | 2 or more | double-click or Enter |
 * | `circle` | centre, then a radius point | the second click, or Enter |
 *
 * Backspace drops the last vertex; Escape abandons the shape. A finish with too
 * few vertices does nothing, so a stray double-click never makes a sliver.
 */

/** What is being built. */
type ShapeKind = 'polygon' | 'line' | 'circle';
/** A finished shape. A circle's `points` is `[centre]` and `radiusKm` is set. */
interface CollectedShape {
    kind: ShapeKind;
    points: Position[];
    radiusKm?: number;
}
declare class PointerCollector {
    readonly kind: ShapeKind;
    private vertices;
    private cursorAt;
    constructor(kind: ShapeKind);
    /** The vertices placed so far. */
    get points(): readonly Position[];
    /** Where the pointer is now, or `null` before it has moved. */
    get cursor(): Position | null;
    /** Whether anything has been placed. */
    get active(): boolean;
    /**
     * Place a vertex. A click within `minSeparationKm` of the last vertex is ignored
     * — the two clicks of a double-click land on the same spot, and must not make a
     * zero-length edge. For a circle the second click finishes it and is returned.
     */
    click(p: Position, minSeparationKm?: number): CollectedShape | null;
    /** The pointer moved. */
    move(p: Position): void;
    /** Finish the shape if it has enough vertices; `null` (and no change) if not. */
    finish(): CollectedShape | null;
    /** Drop the last vertex. */
    undoLast(): void;
    /** Abandon the shape. */
    cancel(): void;
    /**
     * The shape as it would be if it finished now, pointer included — for the
     * dashed preview. `null` until there is something to show.
     */
    preview(): {
        geometry: 'point' | 'line' | 'polygon';
        points: Position[];
        radiusKm?: number;
    } | null;
    private done;
}

/**
 * `GeoToolBehaviour` — what the drawing and measuring tools share. A tool is a
 * behaviour you point at a `MapLayer` and a `GeoFeaturesLayer` (both by explicit
 * id); while it has a tool set and is enabled it
 *
 * - **holds the map's gestures** (`MapLayer.suspendGestures`) so the map does not
 *   pan or double-click-zoom under the pen — the wheel still zooms — and gives
 *   them back the moment the tool is cleared, disabled, or the behaviour is
 *   destroyed;
 * - feeds clicks, pointer moves, double-clicks and three keys into a
 *   {@link PointerCollector};
 * - shows the shape as it would be as a **draft** on the features layer, which is
 *   never stored and never recorded; and
 * - hands a finished shape to the subclass.
 *
 * Keys, while a tool is live: **Enter** finishes, **Backspace** drops the last
 * vertex, **Escape** abandons the shape — and, with nothing in progress, leaves the
 * tool. Keystrokes typed into an input or text area are left alone.
 *
 * Behaviours never auto-enable: register, then enable.
 */

/** Options every geo tool takes. */
interface GeoToolOptions extends BehaviourOptions {
    /** Required — id of the `MapLayer` the tool draws on. */
    mapLayerId: string;
    /** Required — id of the `GeoFeaturesLayer` that shows the draft and receives drawn features. */
    featuresLayerId: string;
}
declare abstract class GeoToolBehaviour<TOptions extends GeoToolOptions> extends Behaviour<TOptions> {
    protected map: MapLayer | null;
    protected features: GeoFeaturesLayer | null;
    protected collector: PointerCollector | null;
    private release;
    private readonly subs;
    private keyHandler;
    private readonly listeners;
    /** The tool the options ask for, or `null`/`undefined` for none. */
    protected abstract currentTool(): string | null | undefined;
    /** The shape a tool builds, or `null` for an unknown tool. */
    protected abstract shapeOf(tool: string): ShapeKind | null;
    /** A shape was finished. */
    protected abstract onShape(shape: CollectedShape): void;
    /** Text for the draft's label (a measurement readout), or `undefined` for none. */
    protected draftName?(preview: NonNullable<ReturnType<PointerCollector['preview']>>): string | undefined;
    /** Whether the tool is live: enabled, with a known tool set. */
    get live(): boolean;
    /** Whether a shape is partly drawn. */
    get drawing(): boolean;
    /** Subscribe to changes of the tool or of the shape in progress — for a toolbar. Returns the unsubscribe. */
    subscribe(cb: () => void): () => void;
    protected onRegister(ctx: CanvasContext): void;
    protected onEnable(): void;
    protected onDisable(): void;
    protected onOptionsChanged(): void;
    protected onDestroy(): void;
    /** Bring the map hold, the key listener and the collector in line with "is a tool live?". */
    protected sync(): void;
    /** Called when the collector is replaced (a different tool). */
    protected afterReset(): void;
    /** Give everything back: map gestures, key listener, draft. Safe to call at any time, repeatedly. */
    protected stop(): void;
    private click;
    private move;
    private doubleClick;
    private onKey;
    /** Hook: a subclass keeping a finished result on screen clears it on the next input. */
    protected beforeInput(): void;
    protected hasFrozen(): boolean;
    protected clearFrozen(): void;
    /** Hook: a finished result a subclass wants kept as the draft. */
    protected frozenDraft(): GeoFeature | null;
    /** Push the shape as it stands to the features layer as the draft. */
    protected showDraft(): void;
    /** Kilometres that `SAME_SPOT_PX` screen pixels span at this latitude and zoom. */
    private samespotKm;
    /** Tell subscribers the tool or the shape in progress changed. */
    protected notify(): void;
    private installKeys;
    private removeKeys;
}

/**
 * `DrawGeoFeatureBehaviour` — draw a polygon, a line or a circle on the map and
 * keep it. Set `tool` to `'polygon'`, `'line'` or `'circle'`; click to place
 * vertices (a circle is centre then radius), double-click or press Enter to finish.
 * The finished shape is added to the features layer as **one** `addFeature` — one
 * undo step, however many vertices — with the provenance an analyst needs:
 * `author` (the `author` option, omitted when unset), `reportedAt` (now, ISO 8601)
 * and `tool`. A circle is a `Point` with `radiusKm`.
 *
 * While a tool is set the map is held (see {@link GeoToolBehaviour}); `tool: null`,
 * `disable()`, Escape with nothing in progress, or destroying the behaviour gives
 * it back. The shape being drawn is a draft: never stored, never in the history.
 *
 * ```ts
 * canvas.behaviours.register(new DrawGeoFeatureBehaviour({ id: 'draw', mapLayerId: 'map', featuresLayerId: 'geo' }));
 * canvas.update({ behaviours: { draw: { enabled: true, tool: 'polygon', author: 'analyst-3' } } });
 * ```
 */

/** The tools this behaviour draws. */
type DrawTool = 'polygon' | 'line' | 'circle';
/** Options for {@link DrawGeoFeatureBehaviour}. Everything but the two layer ids is a setting. */
interface DrawGeoFeatureBehaviourOptions extends GeoToolOptions {
    /** What to draw now. `null` / unset: nothing, and the map is not held. */
    tool?: DrawTool | null;
    /** Written to each drawn feature's `author`. Omitted from the feature when unset. */
    author?: string;
    /** Prefix of generated feature ids. Default `'feature-'`. */
    idPrefix?: string;
    /** Extra properties on every drawn feature — typically simplestyle (`stroke`, `fill`). */
    properties?: Record<string, unknown>;
}
declare class DrawGeoFeatureBehaviour extends GeoToolBehaviour<DrawGeoFeatureBehaviourOptions> {
    readonly kind = "draw-geo-feature";
    private counter;
    constructor(opts: DrawGeoFeatureBehaviourOptions);
    protected currentTool(): string | null | undefined;
    protected shapeOf(tool: string): ShapeKind | null;
    protected onShape(shape: CollectedShape): void;
}

/**
 * `MeasureBehaviour` — measure on the map. Set `tool` to `'distance'` (a line:
 * total length in km and the bearing of the last leg) or `'area'` (a polygon: km²).
 * The reading follows the pointer as a label on a dashed draft, and stays on the
 * finished shape until the next click or Escape.
 *
 * Distances and areas are computed on the sphere, never from world units. Nothing
 * is stored and nothing is recorded: a measurement is a look, not an edit. The map
 * is held while a tool is set, as for drawing (see {@link GeoToolBehaviour}).
 */

/** The tools this behaviour offers. */
type MeasureTool = 'distance' | 'area';
/** Options for {@link MeasureBehaviour}. Everything but the two layer ids is a setting. */
interface MeasureBehaviourOptions extends GeoToolOptions {
    /** What to measure now. `null` / unset: nothing, and the map is not held. */
    tool?: MeasureTool | null;
}
/** Text for a measured polyline: total length and the bearing of its last leg. */
declare function distanceReadout(points: readonly Position[]): string;
/** Text for a measured ring. */
declare function areaReadout(ring: readonly Position[]): string;
declare class MeasureBehaviour extends GeoToolBehaviour<MeasureBehaviourOptions> {
    readonly kind = "measure";
    private frozen;
    constructor(opts: MeasureBehaviourOptions);
    /** The text of the measurement on screen, or `undefined` for none — for a toolbar or a test. */
    get reading(): string | undefined;
    protected currentTool(): string | null | undefined;
    protected shapeOf(tool: string): ShapeKind | null;
    protected draftName(preview: NonNullable<ReturnType<PointerCollector['preview']>>): string | undefined;
    protected onShape(shape: CollectedShape): void;
    protected afterReset(): void;
    protected beforeInput(): void;
    protected hasFrozen(): boolean;
    protected clearFrozen(): void;
    protected frozenDraft(): GeoFeature | null;
    protected stop(): void;
}

/**
 * Geodesy on a sphere — distance, bearing, polygon area and "how far is this from
 * that line". Pure: `[lng, lat]` degrees in, kilometres / degrees / km² out.
 *
 * The earth is a **sphere** of mean radius 6,371.0088 km. Against the WGS-84
 * ellipsoid that is within about 0.5 % for distances and areas — inside the
 * accuracy of the data these tools serve — and costs no dependency. World units
 * (Web-Mercator pixels) are never used here: a metre is a different number of
 * them at every latitude.
 */

/** Great-circle distance between two points, km (haversine). */
declare function haversineKm(a: Position, b: Position): number;
/** Initial compass bearing from `a` to `b`, degrees in `[0, 360)` — 0 north, 90 east. */
declare function initialBearing(a: Position, b: Position): number;
/** The point `km` from `from` along `bearingDeg` (a great circle). */
declare function destinationPoint(from: Position, bearingDeg: number, km: number): [number, number];
/** Total length of a polyline, km. */
declare function polylineLengthKm(line: readonly Position[]): number;
/**
 * Area of a ring on the sphere, km² (Chamberlain & Duquette's formula). Edges are
 * straight in longitude / latitude — which is how GeoJSON defines them, and, up to
 * a rhumb line, how a Web-Mercator canvas draws them — so a very large ring that
 * touches a pole is not meaningful. The ring may repeat its first point or not;
 * its direction does not matter (the result is positive).
 */
declare function sphericalRingAreaKm2(ring: readonly Position[]): number;
/** Area of a polygon (outer ring first, holes after), km² — holes subtracted. */
declare function sphericalPolygonAreaKm2(rings: readonly (readonly Position[])[]): number;
/**
 * Distance from a point to the segment `a–b`, km. The perpendicular (cross-track)
 * distance when the foot of the perpendicular falls on the segment, else the
 * distance to the nearer end.
 */
declare function distanceToSegmentKm(p: Position, a: Position, b: Position): number;
/** Distance from a point to a polyline, km (the nearest segment). A single point is a point. */
declare function distanceToPolylineKm(p: Position, line: readonly Position[]): number;

/**
 * Saving drawn features: a GeoJSON file the analyst can attach to a brief.
 * Browser only — it creates a `Blob` and clicks a temporary link.
 */

/**
 * Download a feature collection as a `.geojson` file. Returns the file name used.
 * `name` gets `.geojson` appended when it does not end in `.geojson` or `.json`.
 */
declare function downloadGeoJSON(collection: GeoFeatureCollection, name?: string): string;

/**
 * Provenance — where a feature came from and how far to trust it. Types live on
 * {@link GeoFeatureProperties}; this module is the checks and the one reading of
 * the Admiralty code.
 */

/** A parsed Admiralty reliability code. */
interface Reliability {
    /** Source grade: `A` (completely reliable) … `F` (cannot be judged). */
    source: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
    /** Information grade: `1` (confirmed) … `6` (cannot be judged). */
    information: 1 | 2 | 3 | 4 | 5 | 6;
}
/** Parse `'B2'` → `{ source: 'B', information: 2 }`; `null` when it is not a valid code. */
declare function parseReliability(code: unknown): Reliability | null;
/**
 * Problems with a feature's provenance, as short messages. Empty when it is fine;
 * every field is optional, so only a value that is present and wrong is reported.
 */
declare function provenanceProblems(p: GeoFeatureProperties | null | undefined): string[];

export { type AreaQuery, AreaQueryBehaviour, type AreaQueryBehaviourOptions, BLANK_STYLE, BLANK_STYLE_DARK, type CollectedShape, DrawGeoFeatureBehaviour, type DrawGeoFeatureBehaviourOptions, type DrawTool, GEO_FEATURES_LAYER_DEFAULTS, type GeoFeature, type GeoFeatureCollection, type GeoFeatureOp, type GeoFeatureProperties, type GeoFeatureStyle, GeoFeaturesLayer, type GeoFeaturesLayerEvents, type GeoFeaturesLayerOptions, type GeoGeometry, GeoPositionBehaviour, type GeoPositionBehaviourOptions, type LineStringGeometry, type LngLat, type LngLatFix, type LngLatTuple, type MapCameraDriver, MapLayer, type MapLayerEvents, type MapLayerOptions, type MapLayerState, MeasureBehaviour, type MeasureBehaviourOptions, type MeasureTool, type MultiLineStringGeometry, type MultiPolygonGeometry, OPENFREEMAP_STYLES, type PointGeometry, PointerCollector, type PolygonGeometry, type Position, type Reliability, type ShapeKind, type TintLayer, type TintOp, type TintTheme, type UnconfirmedRule, WORLD_SIZE, type WorldFix, type WorldPoint, areaReadout, computeTint, destinationPoint, distanceReadout, distanceToPolylineKm, distanceToSegmentKm, downloadGeoJSON, greatCircleSamples, haversineKm, initialBearing, lngLatFix, lngLatFixes, parseReliability, polylineLengthKm, projectLngLat, provenanceProblems, sphericalPolygonAreaKm2, sphericalRingAreaKm2, unprojectWorld, worldUnitsPerMetre };
