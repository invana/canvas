/**
 * `<GraphCanvasApp>` with its controls in **saved toolbars** instead of a
 * header toolbar. The header is off. Every control over the canvas is a
 * `<Toolbar>` whose `items` are pure JSON (canvas-ui presets), so the panels
 * live in `store.view.definition.toolbars` and survive export → import.
 *
 * - **Top** — `GRAPH_TOOLBAR_ITEMS`, the saveable counterpart of
 *   `GraphControlsToolbar`: layout picker (the registered `graph-force` and
 *   `layered` layouts) · run / stop · undo / redo · select mode · edge routing ·
 *   delete · fit / lock · grid.
 * - **Left** — `EDIT_TOOLBAR_ITEMS` (cut / copy / paste / delete) plus the
 *   `export-state` and `export-image` widgets.
 * - **Bottom-right** — `ZOOM_TOOLBAR_ITEMS` and the `minimap-toggle` widget.
 *
 * Undo / redo are the canvas's own history. The clipboard commands come from
 * `<GraphClipboardProvider>`, which wraps the panels here (inside the canvas,
 * after the bundle's graph layer). Select a
 * node and delete it, then undo. Or save the state, reload it, and the panels
 * come back with it.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { Toolbar, GraphClipboardProvider } from '@invana/canvas-react';
import { ElkLayout } from '@invana/canvas-react/elk';
import {
  EDIT_TOOLBAR_ITEMS,
  GRAPH_TOOLBAR_ITEMS,
  GraphCanvasApp,
  ZOOM_TOOLBAR_ITEMS,
} from '@invana/canvas-ui';
import { lesMiserables } from '@invana/graph-datasets';

const meta: Meta = { title: 'canvas-ui/apps/GraphCanvasApp/Toolbars' };
export default meta;
type Story = StoryObj;

const DATA = lesMiserables;

export const ToolbarsStory: Story = {
  name: 'Toolbars',
  render: () => (
    <GraphCanvasApp data={DATA} showHeader={false}>
      {/* A second registered layout, so the layout picker has a choice. */}
      <ElkLayout id="layered" targetLayerId="graph" fitPadding={null} />

      <GraphClipboardProvider>
        <Toolbar id="graph-controls" region="top" items={GRAPH_TOOLBAR_ITEMS} />
        <Toolbar
          id="edit"
          region="left"
          items={[
            ...EDIT_TOOLBAR_ITEMS,
            { type: 'divider' },
            { type: 'widget', widget: 'export-state', options: { filename: 'toolbars' } },
            { type: 'widget', widget: 'export-image', options: { filename: 'toolbars' } }
          ]}
        />
        <Toolbar
          id="view"
          region="bottom-right"
          items={[...ZOOM_TOOLBAR_ITEMS, { type: 'divider' }, { type: 'widget', widget: 'minimap-toggle', options: { defaultOn: false } }]}
        />
      </GraphClipboardProvider>
    </GraphCanvasApp>
  )
};
