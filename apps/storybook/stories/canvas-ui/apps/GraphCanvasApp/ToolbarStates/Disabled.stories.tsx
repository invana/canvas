/**
 * Toolbar state: **disabled**. Muted, not clickable, still focusable — Tab to
 * one and its tooltip says why (`disabledReason`):
 *
 * - Undo / Redo — their command reports nothing to undo (`isEnabled() === false`);
 * - Paste — `disabled: true` set on the item;
 * - Export — `disabledWhen` names a command whose value is on (`story.busy`).
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import type { Canvas } from '@invana/canvas';
import { Toolbar } from '@invana/canvas-react';
import { GraphCanvasApp, catalogItems } from '@invana/canvas-ui';
import { lesMiserables } from '@invana/graph-datasets';

const meta: Meta = { title: 'canvas-ui/apps/GraphCanvasApp/ToolbarStates/Disabled' };
export default meta;
type Story = StoryObj;

const ITEMS = catalogItems([
  { key: 'undo', disabledReason: 'Nothing to undo yet' },
  { key: 'redo', disabledReason: 'Nothing to redo' },
  { type: 'divider', key: 'd' },
  { key: 'paste', disabled: true, disabledReason: 'Copy something first' },
  {
    type: 'command',
    key: 'export',
    command: 'story.export',
    icon: 'download',
    label: 'Export',
    disabledWhen: 'story.busy',
    disabledReason: 'Wait for the layout to finish',
  },
]);

const register = (canvas: Canvas | null): void => {
  if (!canvas) return;
  canvas.commands.register('story.busy', { label: 'Busy', value: () => 'layout', run: () => {} });
  canvas.commands.register('story.export', { label: 'Export', run: () => {} });
};

export const Disabled: Story = {
  render: () => (
    <GraphCanvasApp data={lesMiserables} showHeader={false} onReady={register}>
      <Toolbar id="states" position="top" items={ITEMS} />
    </GraphCanvasApp>
  ),
};
