/**
 * **Floating, with a footer**: the floating layout keeps the canvas clear, and
 * a toolbar in a `footer-*` region brings the footer row back — here the view
 * readout, bottom right.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import type { AppSpec } from '@invana/canvas-ui';
import { GraphCanvasApp } from '@invana/canvas-ui';
import { lesMiserables } from '@invana/graph-datasets';

const meta: Meta = { title: 'canvas-ui/apps/GraphCanvasApp/Layouts/FloatingFooter' };
export default meta;
type Story = StoryObj;

const APP: AppSpec = {
  layout: 'floating',
  regions: {
    'top-left': { surface: 'hairline', items: ['select-mode', 'edge-type', { type: 'divider', key: 'd' }, 'fit'] },
    'footer-right': { items: [{ type: 'widget', key: 'readout', widget: 'view-readout' }] },
  },
  panels: [
    { id: 'legend', component: 'legend', title: 'Legend', icon: 'legend' },
    { id: 'styling', component: 'styling', title: 'Styling', icon: 'palette' },
    { id: 'history', component: 'history', title: 'Canvas history', icon: 'history', actions: [{ type: 'command', key: 'undo', command: 'history.undo', icon: 'undo', label: 'Undo' }] },
  ],
};

export const FloatingFooter: Story = {
  render: () => <GraphCanvasApp data={lesMiserables} app={APP} />,
};
