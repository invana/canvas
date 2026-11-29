import type { ToolbarItemEntry, ToolbarItemSpec } from '@invana/canvas';

import { catalogItems } from './catalog';

/**
 * Serialisable **toolbar presets** — each a list of item-catalog keys
 * (`TOOLBAR_ITEM_CATALOG`), resolved to full `ToolbarItemSpec[]`, so a toolbar
 * made from them saves, exports and loads intact.
 *
 * Spread them to compose: `items={[...ZOOM_TOOLBAR_ITEMS, { type: 'divider' }, …]}`,
 * or merge by key to change one item: `mergeItems(VIEW_TOOLBAR_ITEMS, [{ key: 'lock', hidden: true }])`.
 * Where each item's command comes from: see `TOOLBAR_ITEM_CATALOG`.
 */

const divider = (key: string): ToolbarItemEntry => ({ type: 'divider', key });

const preset = (entries: readonly ToolbarItemEntry[]): readonly ToolbarItemSpec[] => Object.freeze(catalogItems(entries));

const LAYOUT: readonly string[] = ['layout', 'run-layout'];

/** Zoom in · live zoom % · zoom out. */
export const ZOOM_TOOLBAR_ITEMS = preset(['zoom-in', 'zoom', 'zoom-out']);

/**
 * The view bar — zoom in / out, fit to content, lock view. Lock disables `pan`
 * + `drag-node` (the `view.lock` default) and leaves wheel zoom live.
 */
export const VIEW_TOOLBAR_ITEMS = preset(['zoom-in', 'zoom-out', 'fit', 'lock']);

/** Undo · redo — graph edits and Studio edits on a `GraphCanvas` (Studio edits alone on a plain `Canvas`). */
export const HISTORY_TOOLBAR_ITEMS = preset(['undo', 'redo']);

/**
 * Cut · copy · paste · delete the selection, undoably — built into every
 * `GraphCanvas` (a plain `Canvas` needs a `<GraphClipboardProvider>`).
 */
export const EDIT_TOOLBAR_ITEMS = preset(['cut', 'copy', 'paste', 'delete']);

/** Click / brush / lasso selection mode. Options come from the `select.mode` command. */
export const SELECT_MODE_TOOLBAR_ITEMS = preset(['select-mode']);

/** Edge routing for the `graph` layer. Options come from the `graph.edgeType` command. */
export const EDGE_TYPE_TOOLBAR_ITEMS = preset(['edge-type']);

/**
 * Pick a **registered** layout (`canvas.layouts`) · Run, which reads Stop while
 * a layout runs (`layout.toggle`). Factory layouts passed to
 * `GraphControlsToolbar` aren't serialisable and stay a toolbar feature.
 */
export const LAYOUT_TOOLBAR_ITEMS = preset(LAYOUT);

/** Background grid on/off (the `'background'` layer). */
export const GRID_TOOLBAR_ITEMS = preset(['grid']);

/** The full graph bar: layout · undo / redo · select mode · edge routing · delete · fit / lock · grid. */
export const GRAPH_TOOLBAR_ITEMS = preset([
  ...LAYOUT,
  divider('d-history'),
  'undo',
  'redo',
  divider('d-select'),
  'select-mode',
  'edge-type',
  'delete',
  divider('d-view'),
  'fit',
  'lock',
  'grid',
]);

/**
 * Pan ← ↑ ↓ → one step (80 px) · reset. Each arrow reveals what lies that way,
 * so the content moves the other way (`camera.pan` moves the content by `dx`/`dy`).
 */
export const PAN_TOOLBAR_ITEMS = preset(['pan-left', 'pan-up', 'pan-down', 'pan-right', 'reset']);

/** The arrows + reset as one 3×3 pad (the `pan-pad` widget). Set `options.step` to change the step. */
export const PAN_PAD_TOOLBAR_ITEMS = preset(['pan-pad']);

/** Zoom out · a zoom-level picker (25–400 %) · zoom in · 100 %. */
export const ZOOM_LEVEL_TOOLBAR_ITEMS = preset(['zoom-out', 'zoom-level', 'zoom-in', 'zoom-100']);

/**
 * Turn each camera gesture on / off through `behaviour.toggle`: drag-pan
 * (`pan`), wheel zoom (`zoom`) and keyboard camera (`keyboard-camera`) — the
 * canvas-react wrappers' default ids. A behaviour that isn't registered renders
 * disabled; for other ids, override the item's `args` by key.
 */
export const INPUT_TOOLBAR_ITEMS = preset(['input-pan', 'input-zoom', 'input-keyboard']);

/** Pan pad · zoom in / readout / out · fit — every way to move the camera, in one toolbar. */
export const NAVIGATION_TOOLBAR_ITEMS = preset(['pan-pad', divider('d-zoom'), 'zoom-in', 'zoom', 'zoom-out', divider('d-fit'), 'fit']);

/** Theme light / dark. Needs `<CanvasThemeSync>` under a `<ThemeProvider>` (`GraphCanvasApp` mounts both). */
export const THEME_TOOLBAR_ITEMS = preset(['theme']);

// ── App modes ─────────────────────────────────────────────────────────────

/** A plain canvas: zoom in / out · fit · reset · lock · grid. Engine commands only. */
export const CANVAS_TOOLBAR_ITEMS = preset(['zoom-in', 'zoom-out', 'fit', 'reset', divider('d-lock'), 'lock', 'grid']);

/**
 * Read-only graph exploring: layout · select mode · edge routing · fit · lock.
 * No history or delete — nothing here edits the graph. Needs a `GraphCanvas`.
 */
export const EXPLORER_TOOLBAR_ITEMS = preset([...LAYOUT, divider('d-select'), 'select-mode', 'edge-type', divider('d-view'), 'fit', 'lock']);

/**
 * Graph modelling: tool (select / add / connect / delete) · node shape (while
 * adding) · undo / redo · delete selection · clear · fit. The tool works on any
 * `GraphCanvas`; draw behaviours follow it through their `modes`. Undo and
 * delete are built into `GraphCanvas`. Give the shape picker its kinds by key:
 * `{ key: 'node-kind', args: { kinds: { circle: 'Circle', … } } }`.
 */
export const MODELLER_TOOLBAR_ITEMS = preset(['tool', 'node-kind', divider('d-history'), 'undo', 'redo', divider('d-edit'), 'delete', 'clear', divider('d-view'), 'fit']);
