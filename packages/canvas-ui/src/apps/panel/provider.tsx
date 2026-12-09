import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import type { GraphCanvas, GraphData } from '@invana/graph';

import type { ExpandSource } from '../../expand/types';
import type { AppMenus } from '../../menus/AppContextMenus';
import { DEFAULT_CANVAS_ID } from './types';

/**
 * Turns a `canvas` panel's `dataRef` into a graph. Return `undefined` for an
 * unknown reference — the panel then says so instead of drawing an empty canvas.
 */
export type ResolveCanvasData = (dataRef: string) => GraphData | undefined;

interface AppPanelsValue {
  resolveData: ResolveCanvasData;
  expand: ExpandSource | undefined;
  typeName: ((type: string) => string) | undefined;
  menus: AppMenus | undefined;
  /** Live engine per `canvasId` — `null` while one is mounting or after it unmounts. */
  engines: Readonly<Record<string, GraphCanvas | null>>;
  register: (canvasId: string, canvas: GraphCanvas | null) => void;
}

const AppPanelsContext = createContext<AppPanelsValue | null>(null);

/** Props of {@link AppPanelsProvider}. */
export interface AppPanelsProviderProps {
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
export function AppPanelsProvider({ resolveData, expand, typeName, menus, children }: AppPanelsProviderProps) {
  const [engines, setEngines] = useState<Record<string, GraphCanvas | null>>({});
  const register = useCallback((canvasId: string, canvas: GraphCanvas | null) => {
    setEngines((prev) => (prev[canvasId] === canvas ? prev : { ...prev, [canvasId]: canvas }));
  }, []);
  const value = useMemo(
    () => ({ resolveData, expand, typeName, menus, engines, register }),
    [resolveData, expand, typeName, menus, engines, register],
  );
  return <AppPanelsContext.Provider value={value}>{children}</AppPanelsContext.Provider>;
}

/** The nearest provider, or a named error when a panel is rendered without one. */
export function useAppPanelsContext(kind: string): AppPanelsValue {
  const value = useContext(AppPanelsContext);
  if (!value) {
    throw new Error(
      `A "${kind}" panel must be rendered inside a <AppPanelsProvider>.`,
    );
  }
  return value;
}

/**
 * The live engine of the board canvas named `canvasId` (default `"canvas"`), or
 * `null` until that canvas has mounted and registered.
 */
export function usePanelApp(canvasId: string = DEFAULT_CANVAS_ID): GraphCanvas | null {
  return useAppPanelsContext('canvas-*').engines[canvasId] ?? null;
}
