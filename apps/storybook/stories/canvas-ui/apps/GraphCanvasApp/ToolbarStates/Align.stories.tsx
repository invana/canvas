/**
 * A toolbar's **align** along a stretched toolbar: its items packed to the
 * start (top), the centre (bottom) and the end (right column). Without
 * `align`, a fixed `width` spreads the items across it.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { Toolbar } from '@invana/canvas-react';
import { GraphCanvasApp, catalogItems } from '@invana/canvas-ui';
import { lesMiserables } from '@invana/graph-datasets';

const meta: Meta = { title: 'canvas-ui/apps/GraphCanvasApp/ToolbarStates/Align' };
export default meta;
type Story = StoryObj;

const ITEMS = catalogItems(['zoom-in', 'zoom-out', 'fit']);

export const Align: Story = {
  render: () => (
    <GraphCanvasApp data={lesMiserables} showHeader={false}>
      <Toolbar id="start" position="top" stretch align="start" items={ITEMS} />
      <Toolbar id="center" position="bottom" stretch align="center" items={ITEMS} />
      <Toolbar id="end" position="right" stretch align="end" items={ITEMS} />
    </GraphCanvasApp>
  ),
};
