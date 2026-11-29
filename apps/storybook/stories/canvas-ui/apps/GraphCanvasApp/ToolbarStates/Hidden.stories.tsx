/**
 * Toolbar state: **hidden**. Items leave the toolbar without rewriting it:
 *
 * - Grid — `hidden: true`, never drawn;
 * - Cut / Copy / Paste — `when: 'story.editing'`, drawn only while editing;
 * - Fit — `hiddenWhen: 'story.editing'`, gone while editing.
 *
 * Click Edit to flip `story.editing`. A divider left leading, trailing or
 * doubled goes with its group.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import type { Canvas } from '@invana/canvas';
import { Toolbar } from '@invana/canvas-react';
import { GraphCanvasApp, catalogItems } from '@invana/canvas-ui';
import { lesMiserables } from '@invana/graph-datasets';

const meta: Meta = { title: 'canvas-ui/apps/GraphCanvasApp/ToolbarStates/Hidden' };
export default meta;
type Story = StoryObj;

let editing = false;

const register = (canvas: Canvas | null): void => {
  if (!canvas) return;
  canvas.commands.register('story.editing', {
    label: 'Edit',
    value: () => (editing ? 'on' : null),
    isActive: () => editing,
    run: () => {
      editing = !editing;
      canvas.commands.invalidate();
    },
  });
};

const ITEMS = catalogItems([
  { type: 'toggle', key: 'edit', command: 'story.editing', icon: 'pencil', label: 'Edit', activeLabel: 'Stop editing' },
  { type: 'divider', key: 'd-edit' },
  { key: 'cut', when: 'story.editing' },
  { key: 'copy', when: 'story.editing' },
  { key: 'paste', when: 'story.editing' },
  { type: 'divider', key: 'd-view' },
  { key: 'fit', hiddenWhen: 'story.editing' },
  { key: 'grid', hidden: true },
]);

export const Hidden: Story = {
  render: () => (
    <GraphCanvasApp data={lesMiserables} showHeader={false} onReady={register}>
      <Toolbar id="states" position="top" items={ITEMS} />
    </GraphCanvasApp>
  ),
};
