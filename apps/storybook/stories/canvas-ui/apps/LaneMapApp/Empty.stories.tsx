/**
 * **`<LaneMapApp>` with nothing to draw** — `emptyHint` stands in for the
 * board, so a host's empty map says what to do next instead of a blank canvas.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { LaneMapApp } from '@invana/canvas-ui';
import { EDGE_TYPES, LANES } from './data';

const meta: Meta = { title: 'canvas-ui/apps/LaneMapApp/Empty' };
export default meta;
type Story = StoryObj;

export const EmptyStory: Story = {
  name: 'Empty',
  render: () => (
    <div className="h-screen">
      <LaneMapApp lanes={LANES} nodes={[]} edges={[]} edgeTypes={EDGE_TYPES} emptyHint="Nothing is connected yet. Add a source, then link it." />
    </div>
  ),
};
