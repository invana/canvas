/**
 * **Widgets by catalog key.** Every built-in widget is in the item catalog
 * under its own name, so an app's JSON names it like any item: export image /
 * state, minimap and dev-info toggles, the view readout and full screen top
 * left; Redraw (`graph.redraw`) beside Fit, bottom centre. A widget's `options` override by
 * key — the export filename here.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { GraphCanvasApp, type AppSpec } from '@invana/canvas-ui';
import { lesMiserables } from '@invana/graph-datasets';

const meta: Meta = { title: 'canvas-ui/apps/GraphCanvasApp/CatalogWidgets' };
export default meta;
type Story = StoryObj;

const APP: AppSpec = {
  layout: 'floating',
  regions: {
    'top-left': {
      surface: 'hairline',
      items: [
        { key: 'export-image', options: { filename: 'les-miserables' } },
        { key: 'export-state', options: { filename: 'les-miserables' } },
        { type: 'divider', key: 'd-toggles' },
        'minimap-toggle',
        'devinfo-toggle',
        'fullscreen',
      ],
    },
    bottom: { items: ['fit', 'redraw'] },
    'bottom-left': { items: ['view-readout'] },
  },
};

export const CatalogWidgets: Story = {
  render: () => <GraphCanvasApp data={lesMiserables} app={APP} />,
};
