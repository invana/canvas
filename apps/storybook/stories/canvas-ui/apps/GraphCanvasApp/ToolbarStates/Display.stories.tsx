/**
 * A toolbar's **display**: the same items as icons only (top-left), icon and
 * text (top-right) and text only (bottom). An item with no icon shows its text
 * whatever the display.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { Toolbar } from '@invana/canvas-react';
import { GraphCanvasApp, catalogItems } from '@invana/canvas-ui';
import { lesMiserables } from '@invana/graph-datasets';

const meta: Meta = { title: 'canvas-ui/apps/GraphCanvasApp/ToolbarStates/Display' };
export default meta;
type Story = StoryObj;

const ITEMS = catalogItems(['zoom-in', 'zoom-out', 'fit', 'lock']);

export const Display: Story = {
  render: () => (
    <GraphCanvasApp data={lesMiserables} showHeader={false}>
      <Toolbar id="icon" position="top-left" display="icon" items={ITEMS} />
      <Toolbar id="icon-text" position="top-right" display="icon-text" items={ITEMS} />
      <Toolbar id="text" position="bottom" display="text" items={ITEMS} />
    </GraphCanvasApp>
  ),
};
