/**
 * The **app registry** — the names an app's JSON can use, and the code behind
 * them: panel components, icons and toolbar widgets. One registry per app,
 * provided by `GraphCanvasApp` (or an {@link AppRegistryProvider} around a
 * custom shell), so two apps on one page never share one. A provider merges its
 * entries by name over its parent's, and the outermost parent is the built-in
 * catalogs.
 *
 * Commands are not held here: they live on the canvas (`canvas.commands`), and
 * {@link useRegisterCommands} puts an app's `commands` there.
 */

import { createContext, useContext, useEffect, useMemo, type ComponentType, type ReactNode } from 'react';
import type { Canvas, CanvasCommand } from '@invana/canvas';

import type { ToolbarIcon } from '../components';
import { DEFAULT_TOOLBAR_ICONS } from '../toolbar/icons';
import { DEFAULT_TOOLBAR_WIDGETS, type ToolbarWidget } from '../toolbar/widgets';
import { PANEL_CATALOG } from './panelCatalog';

/** What a panel component receives. */
export interface PanelComponentProps<O extends object = Record<string, unknown>> {
  /** The app's live canvas. */
  canvas: Canvas;
  /** The panel's JSON `options` (`{}` when it has none). */
  options: O;
  /** Closes the panel. */
  close: () => void;
}

/** A panel's body, registered by name. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any -- each panel narrows its own options.
export type PanelComponent = ComponentType<PanelComponentProps<any>>;

/** A command an app registers by name: a full command, or just its `run`. */
export type AppCommand = CanvasCommand<Canvas> | ((canvas: Canvas, args?: unknown) => void | Promise<void>);

/** The names an app's JSON can use. */
export interface AppRegistry {
  panels: Readonly<Record<string, PanelComponent>>;
  icons: Readonly<Record<string, ToolbarIcon>>;
  widgets: Readonly<Record<string, ToolbarWidget>>;
}

export interface AppRegistryProviderProps {
  /** Panel components by name, merged over the parent's (the panel catalog at the top). */
  panels?: Record<string, PanelComponent>;
  /** Icons by name, merged over the parent's (`DEFAULT_TOOLBAR_ICONS` at the top). */
  icons?: Record<string, ToolbarIcon>;
  /** Toolbar widgets by name, merged over the parent's (`DEFAULT_TOOLBAR_WIDGETS` at the top). */
  widgets?: Record<string, ToolbarWidget>;
  children?: ReactNode;
}

const AppRegistryContext = createContext<AppRegistry | null>(null);

/** Built lazily: the catalogs import components that import this module. */
let builtIns: AppRegistry | null = null;
function builtInRegistry(): AppRegistry {
  builtIns ??= { panels: PANEL_CATALOG, icons: DEFAULT_TOOLBAR_ICONS, widgets: DEFAULT_TOOLBAR_WIDGETS };
  return builtIns;
}

/** The nearest app's registry, or the built-in catalogs outside any app. */
export function useAppRegistry(): AppRegistry {
  return useContext(AppRegistryContext) ?? builtInRegistry();
}

/** Provides a registry: its entries merged by name over the parent's. */
export function AppRegistryProvider({ panels, icons, widgets, children }: AppRegistryProviderProps): ReactNode {
  const parent = useAppRegistry();
  const value = useMemo<AppRegistry>(
    () => ({
      panels: panels ? { ...parent.panels, ...panels } : parent.panels,
      icons: icons ? { ...parent.icons, ...icons } : parent.icons,
      widgets: widgets ? { ...parent.widgets, ...widgets } : parent.widgets,
    }),
    [parent, panels, icons, widgets],
  );
  return <AppRegistryContext.Provider value={value}>{children}</AppRegistryContext.Provider>;
}

/**
 * Register `commands` on `canvas` while it is mounted, so toolbar items, menus
 * and ⌘K can name them. A bare function is the command's `run`, labelled by its
 * name. Keep the map's reference stable: a new one re-registers.
 */
export function useRegisterCommands(canvas: Canvas | null, commands: Readonly<Record<string, AppCommand>> | undefined): void {
  useEffect(() => {
    if (!canvas || !commands) return;
    const offs = Object.entries(commands).map(([name, command]) =>
      canvas.commands.register(name, typeof command === 'function' ? { label: name, run: command } : command),
    );
    return () => {
      for (const off of offs) off();
    };
  }, [canvas, commands]);
}
