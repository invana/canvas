/**
 * The **floating** layout: no header, the controls over the canvas — the
 * explorer bar top-left, zoom bottom-right — and a rail top-right the shell
 * adds for the app's panels. One panel is open at a time beside the rail
 * (Legend on load); its icon or ✕ closes it.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import type { AppSpec } from '@invana/canvas-ui';
import { GraphCanvasApp } from '@invana/canvas-ui';
import { lesMiserables } from '@invana/graph-datasets';

const meta: Meta = { title: 'canvas-ui/apps/GraphCanvasApp/Layouts/Floating' };
export default meta;
type Story = StoryObj;

const APP: AppSpec = {
  layout: 'floating',
  regions: {
    'top-left': { surface: 'hairline', items: ['layout', 'run-layout', { type: 'divider', key: 'd' }, 'select-mode', 'edge-type'] },
    'bottom-right': { items: ['zoom-out', 'zoom', 'zoom-in', 'fit'] },
  },
  panels: [
    { id: 'legend', component: 'legend', title: 'Legend', icon: 'legend' },
    { id: 'styling', component: 'styling', title: 'Styling', icon: 'palette' },
    { id: 'history', component: 'history', title: 'Canvas history', icon: 'history', actions: [{ type: 'command', key: 'undo', command: 'history.undo', icon: 'undo', label: 'Undo' }] },
  ],
  defaultPanel: 'legend',
};

export const Floating: Story = {
  render: () => <GraphCanvasApp data={lesMiserables} app={APP} />,
};
