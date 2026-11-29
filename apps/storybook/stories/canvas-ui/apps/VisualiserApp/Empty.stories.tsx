/**
 * **`<VisualiserApp>` with nothing to draw** — `emptyHint` stands in for the
 * board, so a host's empty plan says what to do next instead of showing a
 * blank canvas.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { VisualiserApp } from '@invana/canvas-ui';

const meta: Meta = { title: 'canvas-ui/apps/VisualiserApp/Empty' };
export default meta;
type Story = StoryObj;

export const EmptyStory: Story = {
  name: 'Empty',
  render: () => (
    <div className="h-screen">
      <VisualiserApp
        data={{ nodes: [], edges: [] }}
        chrome="panel"
        emptyHint="No tasks in this project yet. Add one, then use Connect to say what waits on what."
      />
    </div>
  ),
};
