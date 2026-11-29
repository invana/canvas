/**
 * A toolbar's **size**: `'sm'` (28 px, the canvas default, top) and `'md'`
 * (32 px, bottom) — every control in a toolbar alike.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { Toolbar } from '@invana/canvas-react';
import { GraphCanvasApp, catalogItems } from '@invana/canvas-ui';
import { lesMiserables } from '@invana/graph-datasets';

const meta: Meta = { title: 'canvas-ui/apps/GraphCanvasApp/ToolbarStates/Size' };
export default meta;
type Story = StoryObj;

const ITEMS = catalogItems(['zoom-in', 'zoom-out', 'fit', { type: 'divider', key: 'd' }, 'lock', 'grid']);

export const Size: Story = {
  render: () => (
    <GraphCanvasApp data={lesMiserables} showHeader={false}>
      <Toolbar id="sm" position="top" size="sm" items={ITEMS} />
      <Toolbar id="md" position="bottom" size="md" items={ITEMS} />
    </GraphCanvasApp>
  ),
};
