/**
 * **A host's overrides**, merged over the app's JSON by name — nothing copied:
 *
 * - the History panel is removed (`hidden: true`) and Legend is renamed *Key*;
 * - a new panel, Export, is added before Styling;
 * - in the top-left bar, Edges is removed and Fit added after Select.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import type { AppSpec } from '@invana/canvas-ui';
import { GraphCanvasApp } from '@invana/canvas-ui';
import { lesMiserables } from '@invana/graph-datasets';

const meta: Meta = { title: 'canvas-ui/apps/GraphCanvasApp/Layouts/Overrides' };
export default meta;
type Story = StoryObj;

const APP: AppSpec = {
  layout: 'floating',
  regions: {
    'top-left': { surface: 'hairline', items: ['layout', 'run-layout', { type: 'divider', key: 'd' }, 'select-mode', 'edge-type'] },
  },
  panels: [
    { id: 'legend', component: 'legend', title: 'Legend', icon: 'legend' },
    { id: 'styling', component: 'styling', title: 'Styling', icon: 'palette' },
    { id: 'history', component: 'history', title: 'Canvas history', icon: 'history', actions: [{ type: 'command', key: 'undo', command: 'history.undo', icon: 'undo', label: 'Undo' }] },
  ],
  defaultPanel: 'legend',
};

const OVERRIDES: AppSpec = {
  regions: { 'top-left': { items: [{ key: 'edge-type', hidden: true }, { key: 'fit', after: 'select-mode' }] } },
  panels: [
    { id: 'history', hidden: true },
    { id: 'legend', title: 'Key' },
    { id: 'export', component: 'export', title: 'Export', icon: 'download', before: 'styling' },
  ],
};

export const Overrides: Story = {
  render: () => <GraphCanvasApp data={lesMiserables} app={APP} overrides={OVERRIDES} />,
};
