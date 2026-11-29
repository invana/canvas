/**
 * Toolbar state: **active**. A toggle draws pressed (`aria-pressed`) while its
 * command is active: the view is locked on load, so Lock reads *Unlock view*
 * with its closed-lock face. Click it, or Grid, to flip them.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import type { Canvas } from '@invana/canvas';
import { Toolbar } from '@invana/canvas-react';
import { GraphCanvasApp, catalogItems } from '@invana/canvas-ui';
import { lesMiserables } from '@invana/graph-datasets';

const meta: Meta = { title: 'canvas-ui/apps/GraphCanvasApp/ToolbarStates/Active' };
export default meta;
type Story = StoryObj;

const ITEMS = catalogItems(['lock', 'grid']);

const lockOnLoad = (canvas: Canvas | null): void => {
  if (canvas) void canvas.commands.run('view.lock');
};

export const Active: Story = {
  render: () => (
    <GraphCanvasApp data={lesMiserables} showHeader={false} onReady={lockOnLoad}>
      <Toolbar id="states" position="top" items={ITEMS} />
    </GraphCanvasApp>
  ),
};
