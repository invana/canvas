/**
 * Toolbar states **in a column**: normal, pressed, disabled with its reason and
 * a badge, on a toolbar down the left edge. Tooltips open to the right.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import type { Canvas } from '@invana/canvas';
import { Toolbar } from '@invana/canvas-react';
import { GraphCanvasApp, catalogItems } from '@invana/canvas-ui';
import { lesMiserables } from '@invana/graph-datasets';

const meta: Meta = { title: 'canvas-ui/apps/GraphCanvasApp/ToolbarStates/Vertical' };
export default meta;
type Story = StoryObj;

const register = (canvas: Canvas | null): void => {
  if (!canvas) return;
  canvas.commands.register('story.changes', { label: 'Changes', value: () => '3', run: () => {} });
  void canvas.commands.run('view.lock');
};

const ITEMS = catalogItems([
  'zoom-in',
  'zoom-out',
  { key: 'fit', shortcut: '⇧1' },
  { type: 'divider', key: 'd' },
  'lock',
  { key: 'undo', disabledReason: 'Nothing to undo yet' },
  { type: 'toggle', key: 'changes', command: 'story.changes', icon: 'changes', label: 'Changes', badge: 'story.changes' },
]);

export const Vertical: Story = {
  render: () => (
    <GraphCanvasApp data={lesMiserables} showHeader={false} onReady={register}>
      <Toolbar id="states" position="left" orientation="vertical" items={ITEMS} />
    </GraphCanvasApp>
  ),
};
