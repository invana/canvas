import { mergeItems, type ToolbarItemEntry, type ToolbarItemSpec } from '@invana/canvas';

import { defineToolbarItems } from './defineToolbarItems';

/**
 * The **item catalog** — every built-in toolbar item, once, keyed by name.
 * Presets are lists of these keys, and an app or host names an item by its key:
 * a plain string is the catalog item with its defaults (`'fit'`), and
 * `{ key: 'fit', args: { layerId } }` is the same item with other fields. Pass
 * {@link resolveToolbarItem} to `mergeItems` / `mergeConfig` to resolve them.
 *
 * Where the commands come from:
 * - engine (every canvas): `camera.*` (zoom / fit / pan / zoomTo / reset),
 *   `view.lock`, `behaviour.toggle`, `layout.*`, `background.grid`,
 *   `history.*` (graph edits included on a `GraphCanvas` — one log);
 * - `GraphCanvas`: `select.mode`, `graph.edgeType`, undoable `graph.clear` /
 *   `graph.erase`, `clipboard.*`, and the modeller tool `tool.active` /
 *   `tool.nodeKind` (the store's `interaction.viewMode`), `graph.collapseAll` /
 *   `graph.expandAll`;
 * - `<AppModes>` while mounted: `app.mode` (`present`);
 * - on a plain `Canvas`: `<GraphClipboardProvider>` while mounted adds
 *   `clipboard.*` / `graph.erase`;
 * - `<CanvasThemeSync>` under a `<ThemeProvider>`: `theme.toggle`.
 *
 * An item whose command isn't registered renders disabled.
 */

/** Default `camera.pan` step for the arrow items, in screen px. */
const PAN_STEP = 80;

const ITEMS = defineToolbarItems([
  // Camera
  { type: 'command', key: 'zoom-in', command: 'camera.zoomIn', icon: 'zoom-in', label: 'Zoom in' },
  { type: 'command', key: 'zoom-out', command: 'camera.zoomOut', icon: 'zoom-out', label: 'Zoom out' },
  { type: 'widget', key: 'zoom', widget: 'zoom-readout' },
  { type: 'choice', key: 'zoom-level', command: 'camera.zoomTo', label: 'Zoom' },
  { type: 'command', key: 'zoom-100', command: 'camera.zoomTo', args: { value: 1 }, label: 'Zoom to 100%', text: '100%' },
  { type: 'command', key: 'fit', command: 'camera.fit', icon: 'maximize', label: 'Fit to content' },
  { type: 'command', key: 'fit-pinned', command: 'graph.fitPinned', icon: 'pin', label: 'Show all pinned', shortcut: '⇧2' },
  { type: 'command', key: 'reset', command: 'camera.reset', icon: 'locate', label: 'Reset view' },
  // Each arrow reveals what lies that way, so the content moves the other way.
  { type: 'command', key: 'pan-left', command: 'camera.pan', args: { dx: PAN_STEP }, icon: 'arrow-left', label: 'Pan left' },
  { type: 'command', key: 'pan-up', command: 'camera.pan', args: { dy: PAN_STEP }, icon: 'arrow-up', label: 'Pan up' },
  { type: 'command', key: 'pan-down', command: 'camera.pan', args: { dy: -PAN_STEP }, icon: 'arrow-down', label: 'Pan down' },
  { type: 'command', key: 'pan-right', command: 'camera.pan', args: { dx: -PAN_STEP }, icon: 'arrow-right', label: 'Pan right' },
  { type: 'widget', key: 'pan-pad', widget: 'pan-pad' },
  // View + input
  {
    type: 'toggle',
    key: 'lock',
    command: 'view.lock',
    icon: 'lock-open',
    activeIcon: 'lock',
    label: 'Lock view',
    activeLabel: 'Unlock view',
  },
  { type: 'toggle', key: 'grid', command: 'background.grid', icon: 'grid', label: 'Toggle grid' },
  { type: 'toggle', key: 'input-pan', command: 'behaviour.toggle', args: { id: 'pan' }, icon: 'hand', label: 'Drag to pan' },
  { type: 'toggle', key: 'input-zoom', command: 'behaviour.toggle', args: { id: 'zoom' }, icon: 'mouse', label: 'Wheel zoom' },
  {
    type: 'toggle',
    key: 'input-keyboard',
    command: 'behaviour.toggle',
    args: { id: 'keyboard-camera' },
    icon: 'keyboard',
    label: 'Keyboard camera',
  },
  {
    type: 'toggle',
    key: 'theme',
    command: 'theme.toggle',
    icon: 'moon',
    activeIcon: 'sun',
    label: 'Switch to dark theme',
    activeLabel: 'Switch to light theme',
  },
  // History + edit
  { type: 'command', key: 'undo', command: 'history.undo', icon: 'undo', label: 'Undo' },
  { type: 'command', key: 'redo', command: 'history.redo', icon: 'redo', label: 'Redo' },
  { type: 'command', key: 'cut', command: 'clipboard.cut', icon: 'scissors', label: 'Cut' },
  { type: 'command', key: 'copy', command: 'clipboard.copy', icon: 'copy', label: 'Copy' },
  { type: 'command', key: 'paste', command: 'clipboard.paste', icon: 'clipboard-paste', label: 'Paste' },
  { type: 'command', key: 'delete', command: 'clipboard.delete', icon: 'eraser', label: 'Delete selection' },
  { type: 'command', key: 'clear', command: 'graph.clear', icon: 'trash', label: 'Clear canvas' },
  // "Clear canvas", or "Erase selection" with a "Selection" caption while something is selected.
  {
    type: 'command',
    key: 'erase',
    command: 'graph.erase',
    icon: 'eraser',
    label: 'Clear canvas',
    activeLabel: 'Erase selection',
    activeText: 'Selection',
  },
  // Graph
  { type: 'choice', key: 'select-mode', command: 'select.mode', label: 'Select' },
  { type: 'choice', key: 'edge-type', command: 'graph.edgeType', label: 'Edges' },
  { type: 'choice', key: 'layout', command: 'layout.activate', label: 'Layout' },
  {
    type: 'command',
    key: 'run-layout',
    command: 'layout.toggle',
    icon: 'play',
    activeIcon: 'stop',
    label: 'Run layout',
    activeLabel: 'Stop layout',
  },
  { type: 'command', key: 'redraw', command: 'graph.redraw', icon: 'refresh', label: 'Redraw' },
  // Modeller
  { type: 'choice', key: 'tool', command: 'tool.active', label: 'Tool', display: 'segmented' },
  { type: 'choice', key: 'node-kind', command: 'tool.nodeKind', label: 'Shape' },
  // One tool each, on `tool.active` — pressed while it is in hand. N · C are `<AppToolKeys>`' defaults.
  { type: 'toggle', key: 'node-tool', command: 'tool.active', args: { value: 'add' }, icon: 'node-add', label: 'Add node (N)' },
  { type: 'toggle', key: 'connect-tool', command: 'tool.active', args: { value: 'connect' }, icon: 'connect', label: 'Connect (C)' },
  // App modes — the board's `<AppModes>` holds `app.mode`; Esc comes back.
  { type: 'toggle', key: 'present', command: 'app.mode', args: { value: 'present' }, icon: 'presentation', label: 'Present', shortcut: '⌘\\' },
  // Menu verbs — a right-click menu adds `args.target` (what was clicked); `{type}` in a label is the target's.
  { type: 'command', key: 'add-here', command: 'element.add', label: 'Add a node here', shortcut: 'N' },
  { type: 'command', key: 'edit-element', command: 'element.edit', label: 'Edit' },
  { type: 'command', key: 'layout-menu', command: 'app.layoutPresets', label: 'Layout…' },
  { type: 'command', key: 'expand', command: 'graph.expand', label: 'Expand neighbours' },
  { type: 'command', key: 'focus', command: 'graph.focus', label: 'Centre on it' },
  // 'Pin' on an unpinned target, 'Unpin' once it is pinned.
  { type: 'command', key: 'pin', command: 'graph.pin', icon: 'pin', label: 'Pin', activeLabel: 'Unpin', shortcut: 'P' },
  { type: 'toggle', key: 'only-pinned', command: 'graph.onlyPinned', icon: 'pin', label: 'Only pinned' },
  { type: 'command', key: 'hide', command: 'graph.hide', label: 'Hide' },
  { type: 'command', key: 'hide-type', command: 'graph.hideType', label: 'Hide every {type}' },
  { type: 'panel', key: 'style-type', panel: 'styling', icon: 'palette', label: 'Style {type}…' },
  { type: 'command', key: 'copy-id', command: 'graph.copyId', label: 'Copy id' },
  { type: 'command', key: 'select-ends', command: 'graph.selectEnds', label: 'Select its two nodes' },
  { type: 'command', key: 'clear-selection', command: 'select.clear', label: 'Clear selection', shortcut: 'Esc' },
  { type: 'toggle', key: 'show-minimap', command: 'layer.visible', args: { id: 'minimap' }, icon: 'minimap', label: 'Minimap' },
  { type: 'toggle', key: 'show-background', command: 'layer.visible', args: { id: 'background' }, icon: 'grid', label: 'Background grid' },
  { type: 'toggle', key: 'highlight-neighbours', command: 'behaviour.toggle', args: { id: 'hover' }, icon: 'highlight', label: 'Highlight neighbours' },
  { type: 'command', key: 'collapse-all', command: 'graph.collapseAll', label: 'Collapse all groups' },
  { type: 'command', key: 'expand-all', command: 'graph.expandAll', label: 'Expand all groups' },
  { type: 'panel', key: 'export', panel: 'export', icon: 'download', label: 'Export…', shortcut: '⇧⌘E' },
  // Widgets — each draws itself; `options` override by key (`{ key: 'export-image', options: { filename } }`).
  { type: 'widget', key: 'export-image', widget: 'export-image' },
  { type: 'widget', key: 'export-state', widget: 'export-state' },
  { type: 'widget', key: 'minimap-toggle', widget: 'minimap-toggle' },
  { type: 'widget', key: 'devinfo-toggle', widget: 'devinfo-toggle' },
  { type: 'widget', key: 'layout-presets', widget: 'layout-presets' },
  { type: 'widget', key: 'playbook-stepper', widget: 'playbook-stepper' },
  { type: 'widget', key: 'view-readout', widget: 'view-readout' },
  { type: 'widget', key: 'fullscreen', widget: 'fullscreen' },
  { type: 'widget', key: 'graph-legend', widget: 'graph-legend' },
  { type: 'widget', key: 'hidden-chip', widget: 'hidden-chip' },
  { type: 'widget', key: 'app-mode', widget: 'app-mode' },
  { type: 'widget', key: 'pointer-tools', widget: 'pointer-tools' },
  { type: 'widget', key: 'zoom-field', widget: 'zoom-field' },
]);

/** Every built-in toolbar item, keyed by name (its `key`). */
export const TOOLBAR_ITEM_CATALOG: Readonly<Record<string, ToolbarItemSpec>> = Object.freeze(
  Object.fromEntries(ITEMS.map((item) => [item.key as string, item])),
);

/** The catalog item of that name, or `undefined` — the `resolve` for `mergeItems` / `mergeConfig`. */
export function resolveToolbarItem(key: string): ToolbarItemSpec | undefined {
  return Object.hasOwn(TOOLBAR_ITEM_CATALOG, key) ? TOOLBAR_ITEM_CATALOG[key] : undefined;
}

/**
 * Full items from catalog keys, patches by key and full items —
 * `catalogItems(['fit', { key: 'lock', args: { behaviourIds } }])`. A key the
 * catalog lacks is dropped.
 */
export function catalogItems(entries: readonly ToolbarItemEntry[]): ToolbarItemSpec[] {
  return mergeItems([], entries, resolveToolbarItem);
}
