/**
 * Toolbar state: **normal**. Catalog items by key, at rest — zoom in / out,
 * fit, a divider, undo / redo. Hover one for its tooltip.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { Toolbar } from '@invana/canvas-react';
import { GraphCanvasApp, catalogItems } from '@invana/canvas-ui';
import { lesMiserables } from '@invana/graph-datasets';

const meta: Meta = { title: 'canvas-ui/apps/GraphCanvasApp/ToolbarStates/Normal' };
export default meta;
type Story = StoryObj;

const ITEMS = catalogItems(['zoom-in', 'zoom-out', 'fit', { type: 'divider', key: 'd' }, 'undo', 'redo']);

export const Normal: Story = {
  render: () => (
    <GraphCanvasApp data={lesMiserables} showHeader={false}>
      <Toolbar id="states" position="top" items={ITEMS} />
    </GraphCanvasApp>
  ),
};
