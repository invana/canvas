import type { CanvasConfig, CanvasDensity } from '@invana/canvas';
import type { RenderPreference } from '@invana/canvas-react';

import type { TypeStylingPatch } from '../../view-panels/styling/types';

/** The `canvasId` a panel binds to when its options name none. */
export const DEFAULT_CANVAS_ID = 'canvas';

/** The apps a `canvas` panel can show. */
export type PanelAppName = 'explorer' | 'modeller' | 'visualiser';

/**
 * Options of a `kind: "canvas"` panel — one app (`ExplorerApp` by default) as a panel of a kit board.
 *
 * JSON by design, like every board panel: the graph arrives as a **reference**
 * (`dataRef`) that the host resolves through `AppPanelsProvider`'s
 * `resolveData`, so a board spec can be stored, diffed and sent over the wire.
 * No height: the panel takes its row's, so give it a `fill` row.
 */
export interface AppCanvasPanelOptions {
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
export interface MapGeo {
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
export interface MapPanelOptions {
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
// A `type`, not an `interface`: an object type alias satisfies the kit's
// `ExtraPanels` (`Record<string, unknown>`) without an index signature, and an
// index signature would add a `kind: string` member that accepts any options.
export type AppPanelKinds = {
  canvas: AppCanvasPanelOptions;
  map: MapPanelOptions;
};
