/**
 * Toolbar state: **shortcut**. An item's `shortcut` shows beside its tooltip
 * as a key cap. `shortcut: false` removes one the catalog gives.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { Toolbar } from '@invana/canvas-react';
import { GraphCanvasApp, catalogItems } from '@invana/canvas-ui';
import { lesMiserables } from '@invana/graph-datasets';

const meta: Meta = { title: 'canvas-ui/apps/GraphCanvasApp/ToolbarStates/Shortcut' };
export default meta;
type Story = StoryObj;

const ITEMS = catalogItems([
  { key: 'fit', shortcut: '⇧1' },
  { key: 'zoom-in', shortcut: '+' },
  { key: 'zoom-out', shortcut: '−' },
  { type: 'divider', key: 'd' },
  { key: 'undo', shortcut: '⌘Z' },
  { key: 'redo', shortcut: '⇧⌘Z' },
]);

export const Shortcut: Story = {
  render: () => (
    <GraphCanvasApp data={lesMiserables} showHeader={false}>
      <Toolbar id="states" position="top" items={ITEMS} />
    </GraphCanvasApp>
  ),
};
