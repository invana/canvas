/**
 * The Explorer's rail panels, as the shell's `PanelSpec`s: Legend · Filter ·
 * Styling · Element · Pinned · Annotations · Changes · Export, in that order.
 * Changes is the board's steps in Explore and Annotate (`board-changes`) and
 * the unsaved content in Edit (`changes`); the canvas history folds into it. Filter's count is the filter's matches while it has a rule. Find is
 * declared too, off the rail: the *Find* tool and `/` open it. Each names
 * a body in the panel catalog and takes its props as `options`, so a host adds
 * what only it knows — a model to edit against, a save, a block under the
 * element — without rebuilding the rail. A host's own panel is an ordinary
 * `PanelSpec` whose component it registers by name (`panelComponents`);
 * `ExplorerApp`'s `panels` hands it this list to insert into.
 */

import type { PanelSpec } from '@invana/canvas';
import { UNSAVED_COUNT_COMMAND } from '@invana/graph';
import { HISTORY_TOOLBAR_ITEMS } from '../../toolbar';
import { ANNOTATIONS_COUNT_COMMAND } from '../../annotations/AnnotationsCountCommand';
import type { ChangesViewPanelProps } from '../../view-panels/changes';
import type { ElementViewPanelProps } from '../../view-panels/element';
import type { ExportViewPanelProps } from '../../view-panels/export';
import type { FilterViewPanelProps } from '../../view-panels/filter';
import type { LegendViewPanelProps } from '../../view-panels/legend';
import type { TypeStylingPatch } from '../../view-panels/styling/types';
import { EXPLORER_FIND_PANEL, EXPLORER_IDS } from './presets';

export interface DefaultExplorerPanelsOptions {
  /** The board's styling, controlled — the Styling panel edits it, the board paints it. */
  styling: TypeStylingPatch;
  onStylingChange: (next: TypeStylingPatch) => void;
  /** Legend props. */
  legend?: Omit<LegendViewPanelProps, 'canvas'>;
  /**
   * Element props. `editable` defaults to the board being in Edit: the panel
   * reads in Explore and edits in Edit.
   */
  element?: Omit<ElementViewPanelProps, 'canvas'>;
  /** Filter props — `fields` when the host knows its model. */
  filter?: Omit<FilterViewPanelProps, 'canvas'>;
  /** Changes props — `onSave`, `saveDisabledReason`, `saveTarget`. */
  changes?: Omit<ChangesViewPanelProps, 'canvas'>;
  /** Export props. */
  export?: Omit<ExportViewPanelProps, 'canvas'>;
  /** Panel width, px. Default `320`. */
  width?: number;
}

/** The board's rail, in order. */
export function defaultExplorerPanels(options: DefaultExplorerPanelsOptions): PanelSpec[] {
  const { styling, onStylingChange, legend, filter, element, changes, width = 320 } = options;
  return [
    { id: 'legend', component: 'legend', title: 'Legend', icon: 'legend', width, options: { ...legend } },
    { id: 'filter', component: 'filter', title: 'Filter', icon: 'filter', width, count: 'graph.filterCount', options: { ...filter } },
    {
      id: 'styling',
      component: 'styling',
      title: 'Styling',
      icon: 'palette',
      width,
      actions: [
        {
          type: 'toggle',
          command: 'behaviour.toggle',
          args: { id: EXPLORER_IDS.sizeByConnections },
          icon: 'size-by-connections',
          label: 'Size by connections',
        },
      ],
      // The board paints the styling; the panel only edits it.
      options: { value: styling, onChange: onStylingChange, apply: false },
    },
    {
      id: 'element',
      component: 'element',
      title: 'Element',
      icon: 'properties',
      width,
      modes: ['explore', 'edit'],
      options: { ...element },
    },
    { id: 'pinned', component: 'pinned', title: 'Pinned', icon: 'pin', width, count: 'graph.pinnedCount' },
    {
      id: 'annotations',
      component: 'annotations',
      title: 'Annotations',
      icon: 'annotations',
      width,
      count: ANNOTATIONS_COUNT_COMMAND,
    },
    // Changes, per mode. Exploring, it is what was done on the board — expands,
    // hides, pins, filters — each taken back on its own. Editing, it is the
    // unsaved content and its Save. One rail icon either way.
    {
      id: 'board-changes',
      component: 'board-changes',
      title: 'Changes',
      icon: 'changes',
      width,
      modes: ['explore', 'annotate'],
      actions: [...HISTORY_TOOLBAR_ITEMS],
    },
    {
      id: 'changes',
      component: 'changes',
      title: 'Changes',
      icon: 'changes',
      width,
      modes: ['edit'],
      badge: UNSAVED_COUNT_COMMAND,
      count: UNSAVED_COUNT_COMMAND,
      // Session undo: step back through what this session changed, before it is saved.
      actions: [...HISTORY_TOOLBAR_ITEMS],
      options: { ...changes },
    },
    // Off the rail: the *Find* tool in the row and `/` open it.
    { id: EXPLORER_FIND_PANEL, component: 'find', title: 'Find', icon: 'search', width, rail: false },
    { id: 'export', component: 'export', title: 'Export', icon: 'download', width, separatorBefore: true, options: { ...options.export } },
  ];
}
