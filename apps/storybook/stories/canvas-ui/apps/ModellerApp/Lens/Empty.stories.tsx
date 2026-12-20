/**
 * **A lens that sees no type** — an empty board with nothing on it: no
 * chrome, no frames, no error. The host draws its own empty card over it when
 * it wants one.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { ModellerApp } from '@invana/canvas-ui';
import type { GraphData } from '@invana/graph';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/Lens/Empty', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

const NONE: GraphData = { nodes: [], edges: [] } as unknown as GraphData;

export const Empty: Story = {
  render: () => (
    <div className="h-[440px] w-[900px] border">
      <ModellerApp variant="lens" data={NONE} />
    </div>
  ),
};
