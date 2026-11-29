/**
 * The **framed** layout: the header is on and the controls sit in its rows —
 * nothing floats. The header's right region is a rail (`rail: true`, no items),
 * so it lists the app's panels; the open one is a tab in the right section,
 * Legend on load. Pick another tab, or close the strip.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import type { AppSpec } from '@invana/canvas-ui';
import { GraphCanvasApp } from '@invana/canvas-ui';
import { lesMiserables } from '@invana/graph-datasets';

const meta: Meta = { title: 'canvas-ui/apps/GraphCanvasApp/Layouts/Framed' };
export default meta;
type Story = StoryObj;

const APP: AppSpec = {
  layout: 'framed',
  regions: {
    'header-center': { items: ['layout', 'run-layout', { type: 'divider', key: 'd' }, 'select-mode', 'edge-type'] },
    'header-right': { rail: true },
    'footer-right': { items: ['zoom-out', 'zoom', 'zoom-in', 'fit'] },
  },
  panels: [
    { id: 'legend', component: 'legend', title: 'Legend', icon: 'legend' },
    { id: 'styling', component: 'styling', title: 'Styling', icon: 'palette' },
    { id: 'history', component: 'history', title: 'Canvas history', icon: 'history', actions: [{ type: 'command', key: 'undo', command: 'history.undo', icon: 'undo', label: 'Undo' }] },
  ],
  defaultPanel: 'legend',
};

export const Framed: Story = {
  render: () => <GraphCanvasApp data={lesMiserables} app={APP} />,
};
