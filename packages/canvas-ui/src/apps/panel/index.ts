// @invana/canvas-ui/app-panels — the apps as panels of the design kit's `@invana/boards`.
// A separate entry point so the main barrel never imports `@invana/boards`
// (an optional peer).

import type { PanelRegistry } from '@invana/boards';

import { AppCanvasPanel } from './AppCanvasPanel';
import { MapPanel } from './MapPanel';

/**
 * The panel kinds this entry adds, for a kit `Board`'s or `BoardPages`'
 * `registry`: `canvas` (an app) and `map`. Their renderers need an
 * {@link AppPanelsProvider} above them.
 */
export const APP_PANELS: PanelRegistry = {
  canvas: AppCanvasPanel,
  map: MapPanel,
};

export { AppPanelsProvider, usePanelApp } from './provider';
export type { AppPanelsProviderProps, ResolveCanvasData } from './provider';

export { AppStory, useCanvasScript } from './story';
export type { AppStoryProps, AppStoryStep, CanvasLit, StoryCamera } from './story';

export { AppCanvasPanel };
export { MapPanel, mapView, placeOnMap } from './MapPanel';

export { DEFAULT_CANVAS_ID } from './types';
export { EXPAND_PAGE_SIZE } from '../../expand/types';
export type { ExpandDirection, ExpandOption, ExpandPage, ExpandRequest, ExpandSource } from '../../expand/types';
export type { AppPanelKinds, AppCanvasPanelOptions, MapGeo, MapPanelOptions } from './types';
