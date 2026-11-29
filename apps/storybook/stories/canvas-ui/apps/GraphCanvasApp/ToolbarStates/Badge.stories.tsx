/**
 * Toolbar state: **badge**. A toggle or panel item draws the value of its
 * `badge` command on the icon's corner: 3 unsaved changes on Changes, 12
 * pinned on Pinned. Nothing is drawn while the value is `null` or `''`.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import type { Canvas } from '@invana/canvas';
import { Toolbar } from '@invana/canvas-react';
import { GraphCanvasApp } from '@invana/canvas-ui';
import { lesMiserables } from '@invana/graph-datasets';

const meta: Meta = { title: 'canvas-ui/apps/GraphCanvasApp/ToolbarStates/Badge' };
export default meta;
type Story = StoryObj;

let open: string | null = null;

const register = (canvas: Canvas | null): void => {
  if (!canvas) return;
  canvas.commands.register('app.panel', {
    label: 'Panel',
    value: () => open,
    isActive: (_c, args) => (args as { value?: string }).value === open,
    run: (_c, args) => {
      const value = (args as { value?: string }).value ?? null;
      open = value === open ? null : value;
      canvas.commands.invalidate();
    },
  });
  canvas.commands.register('story.changes', { label: 'Changes', value: () => '3', run: () => {} });
  canvas.commands.register('story.pinned', { label: 'Pinned', value: () => '12', run: () => {} });
};

export const Badge: Story = {
  render: () => (
    <GraphCanvasApp data={lesMiserables} showHeader={false} onReady={register}>
      <Toolbar
        id="states"
        position="top"
        items={[
          { type: 'panel', key: 'changes', panel: 'changes', icon: 'changes', label: 'Changes', badge: 'story.changes' },
          { type: 'panel', key: 'pinned', panel: 'pinned', icon: 'locate', label: 'Pinned', badge: 'story.pinned' },
        ]}
      />
    </GraphCanvasApp>
  ),
};
