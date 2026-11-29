/**
 * The **custom** layout: only what `regions` says. A header from its
 * `header-center` region, a column of camera controls down the left edge, the
 * rail bottom-left (its open panel beside it) and a centred bar at the bottom.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import type { AppSpec } from '@invana/canvas-ui';
import { GraphCanvasApp } from '@invana/canvas-ui';
import { lesMiserables } from '@invana/graph-datasets';

const meta: Meta = { title: 'canvas-ui/apps/GraphCanvasApp/Layouts/CustomRegions' };
export default meta;
type Story = StoryObj;

const APP: AppSpec = {
  layout: 'custom',
  regions: {
    'header-center': { items: ['layout', 'run-layout'] },
    left: { items: ['zoom-in', 'zoom-out', 'fit', 'reset'] },
    'bottom-left': { rail: true, orientation: 'horizontal', surface: 'hairline' },
    bottom: { items: ['select-mode', 'edge-type'] },
  },
  panels: [
    { id: 'legend', component: 'legend', title: 'Legend', icon: 'legend' },
    { id: 'styling', component: 'styling', title: 'Styling', icon: 'palette' },
    { id: 'history', component: 'history', title: 'Canvas history', icon: 'history', actions: [{ type: 'command', key: 'undo', command: 'history.undo', icon: 'undo', label: 'Undo' }] },
  ],
};

export const CustomRegions: Story = {
  render: () => <GraphCanvasApp data={lesMiserables} app={APP} />,
};
