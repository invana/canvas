import { PanelRendererProps, PanelRegistry } from '@invana/boards';
import * as react from 'react';
import { ReactNode } from 'react';
import { CanvasDensity, CanvasConfig } from '@invana/canvas';
import { RenderPreference } from '@invana/canvas-react';
import { T as TypeStylingPatch, E as ExpandSource, A as AppMenus } from './AppContextMenus-ea22a8Yw.js';
export { a as EXPAND_PAGE_SIZE, b as ExpandDirection, c as ExpandOption, d as ExpandPage, e as ExpandRequest } from './AppContextMenus-ea22a8Yw.js';
import { GraphData, GraphCanvas } from '@invana/graph';
import '@invana/forms';
import '@invana/ui';

/** The `canvasId` a panel binds to when its options name none. */
declare const DEFAULT_CANVAS_ID = "canvas";
/** The apps a `canvas` panel can show. */
type PanelAppName = 'explorer' | 'modeller' | 'visualiser';
/**
 * Options of a `kind: "canvas"` panel — one app (`ExplorerApp` by default) as a panel of a kit board.
 *
 * JSON by design, like every board panel: the graph arrives as a **reference**
 * (`dataRef`) that the host resolves through `AppPanelsProvider`'s
 * `resolveData`, so a board spec can be stored, diffed and sent over the wire.
 * No height: the panel takes its row's, so give it a `fill` row.
 */
interface AppCanvasPanelOptions {
    /** The app to show. Default `'explorer'`. */
    app?: PanelAppName;
    /**
     * Names this canvas, so host code finds its engine with `usePanelApp(canvasId)`.
     * Default `"canvas"`. Unique per `AppPanelsProvider`.
     */
    canvasId?: string;
    /** The graph, by reference — resolved with the provider's `resolveData`. */
    dataRef: string;
    /**
     * Explorer only: where the styling starts — per node type a colour and the
     * value that labels it (`labelKey`), per edge type a colour, a width, `dashed`.
     */
    styling?: TypeStylingPatch;
    /** Explorer only: the rail panel open at first. Default none: a panel is small, the graph comes first. */
    defaultPanel?: string | null;
    /**
     * How much chrome the panel starts with. `'quiet'` (default): the graph and a
     * legend chip. `'hover'`: a small dock while the pointer is over the panel.
     * `'on'`: the condensed row and the icon rail. The header's Controls button
     * toggles `'on'`; Maximise shows the app's whole layout (`'full'`) over the
     * board, and Esc returns. A panel 480px wide or less stays quiet, and its
     * Controls opens the maximised view instead.
     */
    density?: Exclude<CanvasDensity, 'full'>;
    /**
     * Explorer only: the rail's panels, by id and in this order (default: the
     * app's own). A panel the board draws beside the canvas — an Element card, say
     * — is left off the list.
     */
    panels?: string[];
    /** Deep-merged over the board's config. */
    config?: CanvasConfig;
    /** Pin the render backend (`'webgl'` / `'webgpu'`). Default: auto. */
    preference?: RenderPreference;
}
/** Which two values of a node type's `data` place it: its latitude and longitude, in degrees. */
interface MapGeo {
    lat: string;
    lon: string;
}
/**
 * Options of a `kind: "map"` panel — a graph placed on a map.
 *
 * JSON like every board panel: the graph by `dataRef`, and per node type the two
 * `data` values that place it (`geo`). A node without both is left off; an edge is
 * drawn when both of its ends are placed. The basemap follows the board's theme:
 * `themed` draws the built-in light or dark style tinted with the theme's palette;
 * `none` draws a plain background and makes no outside request.
 */
interface MapPanelOptions {
    /** Names this canvas on the board, as a `canvas` panel's does. Default `"canvas"`. */
    canvasId?: string;
    /** The graph, by reference — resolved with the provider's `resolveData`. */
    dataRef: string;
    /** Per node type, the `data` values that place it. A type not named is left off. */
    geo: Record<string, MapGeo>;
    /** `themed` (default): the built-in style for the theme, tinted with its palette; `none`: a plain background. */
    basemap?: 'themed' | 'none';
    /** A MapLibre style to load instead of the built-in one; still tinted while `basemap` is `themed`. */
    styleUrl?: string | null;
    /** Per node type a colour and the value that labels it; per edge type a colour. */
    styling?: TypeStylingPatch;
    /** A line under the map — how many nodes were left off, from the host. */
    note?: string;
}
/**
 * Kind → options for every panel this package registers. Pass it as the board
 * spec's type argument so a mistyped option is a compile error:
 *
 * ```ts
 * const spec: BoardSpec<AppPanelKinds> = {
 *   rows: [{ fill: true, panels: [{ id: 'g', kind: 'canvas', options: { dataRef: 'team' } }] }],
 * };
 * ```
 */
type AppPanelKinds = {
    canvas: AppCanvasPanelOptions;
    map: MapPanelOptions;
};

/**
 * `kind: "canvas"` — one app as a panel of a kit board, sized by the panel:
 * `ExplorerApp` by default, or `ModellerApp` / `VisualiserApp` by `app`.
 *
 * Resolves its graph from `dataRef` and registers its engine under `canvasId`,
 * so host code finds it with `usePanelApp(canvasId)`. It has no height of its
 * own: put it in a `fill` row and it takes what the board's other rows leave.
 *
 * An Explorer panel expands through the provider's `expand`, asked with this
 * panel's `canvasId`, and its right-click menus take the provider's `menus`.
 *
 * Explorer's `styling` is where the panel starts — each type's colour and
 * label, an edge type dashed. What a viewer changes in the Styling rail stays
 * on this panel and is not written back to the spec.
 *
 * **Density.** An Explorer panel is quiet — the graph and a legend chip — until
 * `density` says more or the viewer asks: the panel's header holds *Controls*
 * (the condensed row and the icon rail), and the board's own *Maximise* grows
 * the panel to the whole screen and draws the app's whole layout — the same engine,
 * never remounted, so moved nodes and the board's story carry over; Esc
 * returns. A panel with no title has no header and no Maximise, so Controls
 * floats at the top right of its body instead.
 * A click on a node opens its Element card at the node in every density
 * ({@link ExplorerPolicies.inspect} `'popover'`), and nothing while the panel is narrow.
 * `panels` names the rail's panels. Modeller and Visualiser panels
 * draw their whole app, as before.
 */
declare function AppCanvasPanel({ options }: PanelRendererProps<AppCanvasPanelOptions>): react.JSX.Element;
declare namespace AppCanvasPanel {
    var expandable: boolean;
}

/**
 * Turns a `canvas` panel's `dataRef` into a graph. Return `undefined` for an
 * unknown reference — the panel then says so instead of drawing an empty canvas.
 */
type ResolveCanvasData = (dataRef: string) => GraphData | undefined;
/** Props of {@link AppPanelsProvider}. */
interface AppPanelsProviderProps {
    /** Resolves each `canvas` panel's `dataRef`. Keep the reference stable. */
    resolveData: ResolveCanvasData;
    /**
     * Where every Explorer `canvas` panel's neighbours come from — asked with the
     * panel's `canvasId`. Given, a node's right-click offers Expand · out · in ·
     * along ▸ · Collapse; without it those rows do not show. Keep the reference stable.
     */
    expand?: ExpandSource;
    /** How a type reads in every Explorer panel's right-click menus — "airport" for `AirRoutes.airport`. Keep the reference stable. */
    typeName?: (type: string) => string;
    /**
     * The host's changes to every Explorer panel's right-click menus, merged by key over the board's own
     * (`ExplorerApp`'s `menus`): a `command` row runs a command the host registers on the panel's engine
     * (`usePanelApp(canvasId)`), and drops out while none is registered. `{label}` in a label is the node's.
     * Keep the reference stable.
     */
    menus?: AppMenus;
    /** One `Board`, a `BoardPages`, or anything that renders this package's panels. */
    children?: ReactNode;
}
/**
 * The shared state a board's app panels need: how to resolve a `dataRef`,
 * and which live engine answers to which `canvasId`. A `canvas` panel registers
 * its engine here once ready; host code reads it with `usePanelApp(canvasId)`.
 *
 * Board panels only receive their own JSON options, so the engine — and the
 * host's seams, `resolveData` and `expand` — travel through something the panel
 * and the host share. This is that, scoped to the
 * subtree — no module state, so any number of boards can sit on one page.
 * `canvasId`s must be unique within
 * one provider (wrap `BoardPages` in one, and give each page's canvas its own id).
 */
declare function AppPanelsProvider({ resolveData, expand, typeName, menus, children }: AppPanelsProviderProps): react.JSX.Element;
/**
 * The live engine of the board canvas named `canvasId` (default `"canvas"`), or
 * `null` until that canvas has mounted and registered.
 */
declare function usePanelApp(canvasId?: string): GraphCanvas | null;

/** Where a canvas looks on a step: all of it, or the records lit. */
type StoryCamera = 'fit' | 'focus';
/** What a step lights on one board canvas: node ids, and where the camera goes. */
interface CanvasLit {
    /** The `canvasId` of the `canvas` panel. */
    canvasId: string;
    /** The nodes lit; the rest of that canvas dims. Empty lights nothing. */
    ids: readonly string[];
    /** Where the canvas looks. Omit it and the camera stays. */
    camera?: StoryCamera;
}
/** One step of a {@link AppStory}: what is said, over which panel, and what is lit on a canvas. */
interface AppStoryStep {
    id: string;
    /** The step's heading. */
    title: ReactNode;
    /** What is said over the step. */
    narration?: ReactNode;
    /**
     * The panel in focus. The host draws it — it passes `focus` on that panel's spec, and calls out
     * any record inside it through the kind's own `highlight` — as only the host knows its kinds.
     */
    panel: string;
    /** The canvas this step lights, if any. Other canvases are cleared. */
    canvas?: CanvasLit;
}
/**
 * Drive the camera and focus of a board's canvases from a script, and give them back.
 *
 * `show` focuses the given nodes on a canvas (the rest dim) and asks for the camera; every other
 * canvas the script touched is cleared. `release` clears the focus on all of them and returns each
 * camera to where it was before the script first touched it. Focus is a runtime state, so nothing
 * the viewer did (expanded or hidden nodes) is changed.
 *
 * Needs a {@link AppPanelsProvider} above it and a `FocusBehaviour` on the canvas
 * (`ExplorerApp` has one).
 */
declare function useCanvasScript(): {
    show: (lit: CanvasLit | undefined) => void;
    release: () => void;
};
/** Props of {@link AppStory}. */
interface AppStoryProps {
    steps: readonly AppStoryStep[];
    /** The step on show, or `null` once the story is closed. Draw the panel focus from it. */
    onStep: (step: AppStoryStep | null) => void;
    /** The ✕. Unmount the story in it. */
    onClose: () => void;
    /** The presenter's accessible name. */
    label?: string;
    /** Play's pace in ms. Default 5000. */
    playEvery?: number;
}
/**
 * A board walked step by step: the kit's `Presenter` over the board's bottom edge, with each step's
 * canvas lit and framed as it says. Closing it clears the canvases and puts their cameras back.
 *
 * It knows nothing of where a step comes from. A step is applied again whenever `steps` changes
 * while it shows — a re-read hands it new steps — so keep `steps` memoised: a new array every
 * render re-lights the canvas every render. Mount it inside the board's
 * {@link AppPanelsProvider}, in a `relative` container.
 */
declare function AppStory({ steps, onStep, onClose, label, playEvery }: AppStoryProps): react.JSX.Element;

/** A placed node's degrees, kept beside its projected position. */
interface Placed {
    lng: number;
    lat: number;
}
/** `data` with each node of a type in `geo` pinned at its mercator position; the rest, and their edges, left off. */
declare function placeOnMap(data: GraphData, geo: Record<string, MapGeo>): {
    graph: GraphData;
    at: Placed[];
};
/** Where the map opens: the middle of the placed points, zoomed to hold them. */
declare function mapView(at: Placed[]): {
    center: [number, number];
    zoom: number;
};
/**
 * `kind: "map"` — a graph on a map: each node placed by its type's latitude and
 * longitude (`geo`), its edges drawn between placed nodes, over a MapLibre basemap
 * that follows the board's theme (light or dark, tinted with its palette), or a
 * plain background with `basemap: 'none'`.
 *
 * Registers its engine under `canvasId`, as a `canvas` panel does, so a host's
 * selection, focus and camera reach it the same way. MapLibre owns pan and zoom,
 * so the canvas's own pan and wheel behaviours are not mounted.
 */
declare function MapPanel({ options }: PanelRendererProps<MapPanelOptions>): react.JSX.Element;

/**
 * The panel kinds this entry adds, for a kit `Board`'s or `BoardPages`'
 * `registry`: `canvas` (an app) and `map`. Their renderers need an
 * {@link AppPanelsProvider} above them.
 */
declare const APP_PANELS: PanelRegistry;

export { APP_PANELS, AppCanvasPanel, type AppCanvasPanelOptions, type AppPanelKinds, AppPanelsProvider, type AppPanelsProviderProps, AppStory, type AppStoryProps, type AppStoryStep, type CanvasLit, DEFAULT_CANVAS_ID, ExpandSource, type MapGeo, MapPanel, type MapPanelOptions, type ResolveCanvasData, type StoryCamera, mapView, placeOnMap, useCanvasScript, usePanelApp };
