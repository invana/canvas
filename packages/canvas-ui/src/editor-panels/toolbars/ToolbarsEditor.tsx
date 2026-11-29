import { useCallback, useMemo, useSyncExternalStore } from 'react';
import type { Canvas, CommandArgSpec, ToolbarItemSpec, ToolbarSpec } from '@invana/canvas';
import { useToolbars, useResolvedCanvas } from '@invana/canvas-react';

import type { ToolbarIcon } from '../../components';
import { DEFAULT_TOOLBAR_ICONS } from '../../toolbar/icons';
import {
  CANVAS_TOOLBAR_ITEMS,
  EDGE_TYPE_TOOLBAR_ITEMS,
  EDIT_TOOLBAR_ITEMS,
  EXPLORER_TOOLBAR_ITEMS,
  GRAPH_TOOLBAR_ITEMS,
  GRID_TOOLBAR_ITEMS,
  HISTORY_TOOLBAR_ITEMS,
  INPUT_TOOLBAR_ITEMS,
  LAYOUT_TOOLBAR_ITEMS,
  MODELLER_TOOLBAR_ITEMS,
  NAVIGATION_TOOLBAR_ITEMS,
  PAN_TOOLBAR_ITEMS,
  PAN_PAD_TOOLBAR_ITEMS,
  SELECT_MODE_TOOLBAR_ITEMS,
  THEME_TOOLBAR_ITEMS,
  VIEW_TOOLBAR_ITEMS,
  ZOOM_TOOLBAR_ITEMS,
  ZOOM_LEVEL_TOOLBAR_ITEMS,
} from '../../toolbar/presets';
import { DEFAULT_TOOLBAR_WIDGETS, controlWidgetOptionsSpecs, type ToolbarWidget } from '../../toolbar/widgets';
import { ToolbarsEditorPanel } from './ToolbarsEditorPanel';

/** The canvas-ui presets, by display name — the default "Insert preset" list. */
export const DEFAULT_TOOLBAR_PRESETS: Readonly<Record<string, readonly ToolbarItemSpec[]>> = {
  Zoom: ZOOM_TOOLBAR_ITEMS,
  'Zoom level': ZOOM_LEVEL_TOOLBAR_ITEMS,
  View: VIEW_TOOLBAR_ITEMS,
  Pan: PAN_TOOLBAR_ITEMS,
  'Pan pad': PAN_PAD_TOOLBAR_ITEMS,
  Navigation: NAVIGATION_TOOLBAR_ITEMS,
  Input: INPUT_TOOLBAR_ITEMS,
  Canvas: CANVAS_TOOLBAR_ITEMS,
  Explorer: EXPLORER_TOOLBAR_ITEMS,
  Modeller: MODELLER_TOOLBAR_ITEMS,
  Graph: GRAPH_TOOLBAR_ITEMS,
  History: HISTORY_TOOLBAR_ITEMS,
  Edit: EDIT_TOOLBAR_ITEMS,
  'Select mode': SELECT_MODE_TOOLBAR_ITEMS,
  'Edge type': EDGE_TYPE_TOOLBAR_ITEMS,
  Layout: LAYOUT_TOOLBAR_ITEMS,
  Grid: GRID_TOOLBAR_ITEMS,
  Theme: THEME_TOOLBAR_ITEMS,
};

/** Snapshot of the canvas's layer / behaviour / layout ids, refreshed on (un)registration. */
function useRegistryIds(canvas: Canvas): { layers: string[]; behaviours: string[]; layouts: string[] } {
  const subscribe = useCallback(
    (onChange: () => void) => {
      // The registries' bus events.
      const offs = [
        canvas.events.on('scene:layer:add', onChange),
        canvas.events.on('scene:layer:remove', onChange),
        canvas.events.on('scene:behaviour:register', onChange),
        canvas.events.on('scene:behaviour:unregister', onChange),
        canvas.events.on('scene:layout:add', onChange),
        canvas.events.on('scene:layout:remove', onChange),
      ];
      return () => {
        for (const off of offs) off();
      };
    },
    [canvas],
  );
  const read = useCallback(
    () =>
      [canvas.layers.list(), canvas.behaviours.list(), canvas.layouts.list()]
        .map((list) => list.map((i) => i.id).join(','))
        .join('|'),
    [canvas],
  );
  const key = useSyncExternalStore(subscribe, read, read);
  return useMemo(() => {
    const [layers = '', behaviours = '', layouts = ''] = key.split('|');
    const split = (s: string) => (s ? s.split(',') : []);
    return { layers: split(layers), behaviours: split(behaviours), layouts: split(layouts) };
  }, [key]);
}

export interface ToolbarsEditorProps {
  /** Extra icons the host's `<Toolbars icons>` registers, so the pickers offer them. */
  icons?: Record<string, ToolbarIcon>;
  /** Extra widgets the host's `<Toolbars widgets>` registers. */
  widgets?: Record<string, ToolbarWidget>;
  /** "Insert preset" choices. Default {@link DEFAULT_TOOLBAR_PRESETS}; `{}` hides the picker. */
  presets?: Readonly<Record<string, readonly ToolbarItemSpec[]>>;
  /** Explicit canvas; defaults to the context canvas. */
  canvas?: Canvas | null;
  className?: string;
}

/**
 * The **connected** toolbar editor: reads `definition.toolbars` and
 * the live command registry from the canvas, and applies every edit with
 * `canvas.update({ toolbars }, 'edit:toolbars')` — so `canvas.history`
 * (and the `history.undo` command) can undo it, and it exports like any other
 * definition change, and `<Toolbars>` redraws at once. Drop it in
 * anywhere under a canvas root (or pass `canvas`).
 *
 * A panel declared by a mounted `<Toolbar>` is re-declared when that
 * component's `items` change; edit such panels in code, or remove the
 * component.
 */
export function ToolbarsEditor({ icons, widgets, presets = DEFAULT_TOOLBAR_PRESETS, canvas, className }: ToolbarsEditorProps) {
  const resolved = useResolvedCanvas(canvas);
  const panels = useToolbars(resolved);

  // Registered command names, re-read whenever a registration changes.
  const subscribe = useCallback((onChange: () => void) => resolved.commands.subscribe(onChange), [resolved]);
  const getNames = useCallback(() => resolved.commands.list().join('\n'), [resolved]);
  const names = useSyncExternalStore(subscribe, getNames, getNames);
  const commands = useMemo(() => (names ? names.split('\n') : []), [names]);
  // Each command's arg descriptor — re-read with the names, so an override
  // (the undoable `graph.clear`) shows its own.
  const commandArgs = useMemo(() => {
    const out: Record<string, Readonly<Record<string, CommandArgSpec>>> = {};
    for (const name of commands) {
      const args = resolved.commands.get(name)?.args;
      if (args) out[name] = args;
    }
    return out;
  }, [resolved, commands]);
  // Registry ids for the layer / behaviour / layout argument pickers.
  const ids = useRegistryIds(resolved);

  const iconNames = useMemo(() => Object.keys({ ...DEFAULT_TOOLBAR_ICONS, ...icons }), [icons]);
  const widgetMap = useMemo(() => ({ ...DEFAULT_TOOLBAR_WIDGETS, ...widgets }), [widgets]);
  const widgetNames = useMemo(() => Object.keys(widgetMap), [widgetMap]);
  // Each widget's `optionsSpec` — its options become fields, like command args.
  const widgetOptions = useMemo(() => controlWidgetOptionsSpecs(widgetMap), [widgetMap]);
  const apply = useCallback(
    (patch: Record<string, ToolbarSpec | null>) => resolved.update({ toolbars: patch }, 'edit:toolbars'),
    [resolved],
  );

  return (
    <ToolbarsEditorPanel
      panels={panels}
      commands={commands}
      icons={iconNames}
      widgets={widgetNames}
      widgetOptions={widgetOptions}
      commandArgs={commandArgs}
      layers={ids.layers}
      behaviours={ids.behaviours}
      layouts={ids.layouts}
      presets={presets}
      onSubmit={apply}
      {...(className ? { className } : {})}
    />
  );
}
