/**
 * **Floating, footer drawn by the host**: the app fills the space it is given
 * and draws no footer; the page around it draws its own status bar below.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import type { AppSpec } from '@invana/canvas-ui';
import { GraphCanvasApp } from '@invana/canvas-ui';
import { lesMiserables } from '@invana/graph-datasets';

const meta: Meta = { title: 'canvas-ui/apps/GraphCanvasApp/Layouts/HostFooter' };
export default meta;
type Story = StoryObj;

const APP: AppSpec = {
  layout: 'floating',
  regions: { 'top-left': { surface: 'hairline', items: ['select-mode', 'edge-type', { type: 'divider', key: 'd' }, 'fit'] } },
  panels: [
    { id: 'legend', component: 'legend', title: 'Legend', icon: 'legend' },
    { id: 'styling', component: 'styling', title: 'Styling', icon: 'palette' },
    { id: 'history', component: 'history', title: 'Canvas history', icon: 'history', actions: [{ type: 'command', key: 'undo', command: 'history.undo', icon: 'undo', label: 'Undo' }] },
  ],
};

export const HostFooter: Story = {
  render: () => (
    <div className="flex h-full flex-col">
      <div className="min-h-0 flex-1">
        <GraphCanvasApp data={lesMiserables} app={APP} />
      </div>
      <footer className="border-border text-muted-foreground border-t px-3 py-1 text-xs">Host footer — drawn by the page, not the app</footer>
    </div>
  ),
};
