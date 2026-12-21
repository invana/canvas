/**
 * The board's presets — its modes, rows, dock and config — as data.
 *
 * `ExplorerApp` composes them; a host that builds its own board from the
 * pieces (`AppModes`, `Toolbar`, …) reuses them so the
 * two read the same. Everything here is serialisable except the resolvers in
 * {@link explorerConfig}, which are what a config may carry.
 *
 * | Region | Preset |
 * |---|---|
 * | modes | {@link EXPLORER_MODES} — Explore · Edit · Annotate work; Focus · Present view |
 * | top-left, working | {@link EXPLORER_ROW_ITEMS} — the picker, Select ▾ · Hand, Layout ▾, Edit's and Annotate's tools, undo · redo · redraw |
 * | top-left, viewing | {@link EXPLORER_VIEW_ROW_ITEMS} — the picker; in Present, the stepper |
 * | bottom-left | {@link EXPLORER_DOCK_ITEMS} under the minimap — zoom, fit, lock |
 */

import type { CanvasConfig, KeyboardShortcutBinding, ToolbarItemPatch, ToolbarItemSpec } from '@invana/canvas';
import type { AppModeSpec } from '@invana/canvas-react';
import { catalogItems } from '../../toolbar/catalog';
import type { AppMenus } from '../../menus/AppContextMenus';
import type { AppSpec } from '../../shell/appSpec';
import {
  DEFAULT_LAYOUT_PRESETS,
  type GraphEdge,
  type GraphNode,
  readableLabel,
  remapLayoutPresets,
} from '@invana/graph';

/** Explore · Edit · Annotate are work modes; Focus and Present are view modes. */
export const EXPLORER_MODES: readonly AppModeSpec[] = [
  { id: 'explore', label: 'Explore', icon: 'compass', description: 'Look, ask and expand' },
  { id: 'edit', label: 'Edit', icon: 'pencil', description: 'Add, change and delete data' },
  { id: 'annotate', label: 'Annotate', icon: 'sticky-note', description: 'Annotate the data: records, values, paths' },
  {
    id: 'focus',
    label: 'Focus',
    icon: 'scan-eye',
    description: 'Just the graph — no tools',
    group: 'view',
    shortcut: { key: '\\', mod: true },
  },
  { id: 'present', label: 'Present', icon: 'presentation', description: 'Walk through the answers', group: 'view' },
];
/** The modes with tools: the rail, the row and the dock show in these. */
export const WORK_MODES: readonly string[] = ['explore', 'edit', 'annotate'];
/** The modes that yield the board to the drawing. */
export const VIEW_MODES: readonly string[] = ['focus', 'present'];


/** Ids the board registers its pieces under — config and commands key on them. */
export const EXPLORER_IDS = {
  graph: 'graph',
  background: 'background',
  layout: 'board-force',
  elk: 'elk',
  minimap: 'minimap',
  sizeByConnections: 'size-by-connections',
  edgeThin: 'edge-thin',
  clickSelect: 'click-select',
  /** The app's key bindings ({@link EXPLORER_SHORTCUTS}). */
  keys: 'keys',
  clickInspect: 'click-inspect',
  hoverPreview: 'element-preview',
} as const;

/** The Find panel's id: opened by the *Find* tool and `/`, never listed on the rail. */
export const EXPLORER_FIND_PANEL = 'find';

/**
 * Explorer's key bindings, as JSON (`KeyboardShortcutsBehaviour`): *P* pins the
 * selection, else the hovered node — or unpins them when all are pinned; *⇧2*
 * fits the camera to the pinned nodes (*Show all pinned*); `/` opens Find.
 */
export const EXPLORER_SHORTCUTS: readonly KeyboardShortcutBinding[] = [
  { keys: 'p', command: 'graph.pin' },
  { keys: 'shift+2', command: 'graph.fitPinned' },
  { keys: '/', command: 'app.panel', args: { value: EXPLORER_FIND_PANEL } },
];

/** Annotate's keys: A · H · G toggle the tools, as N · C do Edit's. */
export const ANNOTATE_TOOL_KEYS = { a: 'annotate', h: 'highlight', g: 'group' } as const;

/**
 * Annotate's tools, on `tool.active` like Edit's: *Annotate* a node or a
 * relationship, *Highlight* a node or a drag over several, *Group* a drag
 * around two or more. Every annotation is on data — there is no free shape.
 */
export const ANNOTATE_TOOLS: readonly ToolbarItemSpec[] = (
  [
    ['annotate', 'sticky-note', 'Annotate (A)'],
    ['highlight', 'highlight', 'Highlight (H)'],
    ['group', 'annotation-group', 'Group (G)'],
  ] as const
).map(([value, icon, label]) => ({
  type: 'toggle' as const,
  key: `annotate-${value}`,
  command: 'tool.active',
  args: { value },
  icon,
  label,
  modes: ['annotate'],
}));

/** The row while working: the picker, then the mode's tools. */
export const EXPLORER_ROW_ITEMS: readonly ToolbarItemSpec[] = catalogItems([
  'app-mode',
  { type: 'divider' },
  'pointer-tools',
  // Find — a tool that opens the Find panel (`app.panel`); the panel is off the rail.
  { type: 'panel', key: 'find', panel: EXPLORER_FIND_PANEL, icon: 'search', label: 'Find (/)' },
  // Layout ▾ — the preset cards over `layout.preset`, the same binding as right-click *Layout…*.
  { type: 'divider' },
  { key: 'layout-presets', density: 'full' },
  { type: 'divider', modes: ['edit', 'annotate'] },
  { type: 'toggle', key: 'add', command: 'tool.active', args: { value: 'add' }, icon: 'node-add', label: 'Add node (N)', modes: ['edit'] },
  { type: 'toggle', key: 'connect', command: 'tool.active', args: { value: 'connect' }, icon: 'connect', label: 'Connect (C)', modes: ['edit'] },
  ...ANNOTATE_TOOLS,
  { type: 'divider', modes: ['edit', 'annotate'] },
  { key: 'undo', label: 'Undo (⌘Z)', modes: ['edit', 'annotate'] },
  { key: 'redo', label: 'Redo (⇧⌘Z)', modes: ['edit', 'annotate'] },
  { key: 'redraw', modes: ['edit', 'annotate'] },
]);

/** The row while viewing: the picker alone (Focus), or with the stepper (Present). */
export const EXPLORER_VIEW_ROW_ITEMS: readonly ToolbarItemSpec[] = catalogItems([
  'app-mode',
  { type: 'divider', modes: ['present'] },
  { key: 'playbook-stepper', modes: ['present'], density: 'full' },
]);

/** The view dock's bar, under the minimap. On a board, zoom · fit · show all pinned are its hover dock. */
export const EXPLORER_DOCK_ITEMS: readonly ToolbarItemSpec[] = catalogItems([
  { key: 'zoom-field', density: 'hover' },
  { key: 'fit', icon: 'fit', label: 'Fit to screen (⇧1)', density: 'hover' },
  { key: 'fit-pinned', density: 'hover' },
  { key: 'lock', label: 'Lock the view', activeLabel: 'Unlock the view' },
]);

/** Delete — Edit only, the destructive colour, last in its menu. */
const ERASE: ToolbarItemPatch = { key: 'erase', label: 'Delete', shortcut: '⌫', destructive: true, modes: ['edit'] };
const line = (key: string, modes?: string[]) => ({ type: 'divider' as const, key, ...(modes ? { modes } : {}) });

/** Expand out · Expand in — `graph.expand` one way; the arrow is the row's aside. */
const EXPAND_OUT: ToolbarItemSpec = { type: 'command', key: 'expand-out', command: 'graph.expand', args: { direction: 'out' }, label: 'Expand out', shortcut: '→' };
const EXPAND_IN: ToolbarItemSpec = { type: 'command', key: 'expand-in', command: 'graph.expand', args: { direction: 'in' }, label: 'Expand in', shortcut: '←' };
/** Rows `ExplorerApp` fills from its `ExpandSource` (`useExpand`'s slots). */
const slot = (name: string): ToolbarItemSpec => ({ type: 'slot', key: name, slot: name });

/**
 * The board's right-click menus, as item-catalog keys: every verb it offers on
 * its own — layout, fit, history, the minimap and grid, hide, focus, copy, and
 * in Edit add · edit · delete. The expand rows — Expand · out · in · along ▸ ·
 * Collapse on a node, Expand along on a relationship, Expand all · Collapse all
 * on a selection — appear once the board has an `ExpandSource` (`ExplorerApp`'s
 * `expand`). A host changes them by key (`ExplorerApp`'s `menus`).
 */
export const EXPLORER_MENUS: Required<AppMenus> = {
  canvas: [
    { key: 'add-here', modes: ['edit'] },
    line('d-add', ['edit']),
    'layout-menu',
    { key: 'fit', label: 'Fit to screen', shortcut: '⇧1' },
    line('d-history'),
    { key: 'undo', shortcut: '⌘Z' },
    { key: 'redo', shortcut: '⇧⌘Z' },
    line('d-view'),
    'show-minimap',
    'show-background',
    { key: 'lock', label: 'Lock the view' },
    line('d-export'),
    'export',
  ],
  node: [
    { key: 'expand', label: 'Expand', shortcut: '25' },
    EXPAND_OUT,
    EXPAND_IN,
    slot('expand-along'),
    slot('collapse'),
    line('d-expand'),
    'focus',
    'pin',
    line('d-hide'),
    { key: 'hide', shortcut: 'H' },
    'hide-type',
    'style-type',
    line('d-copy'),
    'copy-id',
    line('d-edit', ['edit']),
    { key: 'edit-element', label: 'Edit node', shortcut: '↵', modes: ['edit'] },
    ERASE,
  ],
  edge: [
    slot('expand-edge'),
    line('d-expand'),
    'select-ends',
    line('d-hide'),
    'hide',
    'hide-type',
    line('d-edit', ['edit']),
    { key: 'edit-element', label: 'Edit relationship', modes: ['edit'] },
    ERASE,
  ],
  selection: [
    { key: 'expand', label: 'Expand all', shortcut: '25 each' },
    EXPAND_OUT,
    EXPAND_IN,
    slot('collapse'),
    line('d-expand'),
    { key: 'pin', label: 'Pin all' },
    'hide',
    { key: 'export', label: 'Export the selection…', shortcut: false },
    line('d-clear'),
    'clear-selection',
    line('d-edit', ['edit']),
    ERASE,
  ],
};

/** Network · Tree · Flow · Radial — Network on the board's own force layout. */
export const EXPLORER_LAYOUT_PRESETS = remapLayoutPresets(DEFAULT_LAYOUT_PRESETS, {
  network: EXPLORER_IDS.layout,
});

/** A node's drawn radius when nothing sizes it, and the clear space kept round it for its label. */
const NODE_RADIUS = 8;
const NODE_GAP = 22;

/** Size by connections: a leaf at the default size, the best-connected node at 28. */
export const EXPLORER_CENTRALITY = { minSize: NODE_RADIUS, maxSize: 28 } as const;

/**
 * The board's config — keyed by {@link EXPLORER_IDS}, deep-merged under a host's.
 *
 * The force is tuned for hub-and-spoke results linked into a larger graph:
 * `charge.distanceMax` caps repulsion to a local radius so distant clusters are
 * not shoved to opposite corners; `collide.radius` is each node's drawn size
 * plus room for its label, so a hub sized by its connections keeps clear
 * space; `alphaDecay` / `alphaMin` give ~150 ticks, enough to pull ~1,000 nodes
 * apart. `animate: false` solves off-screen and draws once, settled.
 *
 * Colour, label and edge colour are resolvers over `colorFor` — the host's type
 * palette — and {@link readableLabel}; the Styling panel's per-type choices sit
 * over them.
 */
export function explorerConfig(colorFor: (type: string, kind: 'node' | 'edge') => number | undefined): CanvasConfig {
  const edgeColor = (e: GraphEdge) => colorFor(String(e.type ?? ''), 'edge');
  return {
    activeLayout: EXPLORER_IDS.layout,
    layers: {
      [EXPLORER_IDS.background]: { type: 'pattern', patternType: 'dots', alpha: 0.5 },
      [EXPLORER_IDS.minimap]: {
        borderColor: { role: 'divider', fallback: 0x444444 },
        viewportFill: { role: 'accent', fallback: 0x4a90d9 },
        viewportStroke: { role: 'accent', fallback: 0x2a70b9 },
      },
      [EXPLORER_IDS.graph]: {
        node: {
          style: {
            shape: { kind: 'circle', radius: NODE_RADIUS },
            bgStrokeWidth: 1.5,
            labelFontSize: 11,
            labelPlacement: 'bottom',
            labelOffsetY: 4,
            bgFill: (n: GraphNode) => colorFor(String(n.type ?? ''), 'node'),
            labelText: (n: GraphNode) => readableLabel(n),
          },
        },
        edge: {
          style: {
            strokeWidth: 1,
            arrowTargetShape: 'none',
            strokeColor: edgeColor,
            arrowTargetColor: edgeColor,
          },
        },
      },
    },
    layouts: {
      [EXPLORER_IDS.layout]: {
        animate: false,
        charge: { strength: -600, distanceMax: 600 },
        link: { distance: 150 },
        center: { x: 0, y: 0 },
        collide: {
          radius: (node: GraphNode) => ((node.style as { size?: number } | undefined)?.size ?? NODE_RADIUS) + NODE_GAP,
          iterations: 2,
        },
        alphaDecay: 0.035,
        alphaMin: 0.005,
        velocityDecay: 0.5,
      },
    },
    behaviours: {
      pan: { enabled: true },
      'drag-node': { enabled: true },
      wheel: { enabled: true },
      pinch: { enabled: true },
      hover: { enabled: true },
      [EXPLORER_IDS.clickSelect]: { enabled: true },
      'brush-select': { enabled: false },
      'lasso-select': { enabled: false },
      'click-view': { enabled: true },
      'label-lod': { enabled: true },
      [EXPLORER_IDS.keys]: { enabled: true },
    },
  } as CanvasConfig;
}

/**
 * The app's JSON, floating: the mode picker, tools, view dock and panel rail
 * all sit over the canvas. A host changes it by `overrides`;
 * `{ layout: 'framed' }` moves the picker and tools into a header and the view
 * dock into a footer.
 */
export const EXPLORER_APP: AppSpec = {
  layout: 'floating',
  regions: { 'top-right': { rail: true, orientation: 'vertical', surface: 'hairline', modes: [...WORK_MODES] } },
};
