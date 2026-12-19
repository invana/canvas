/**
 * **`<ModellerApp>` with models but no types yet.** `data` holds only frames —
 * here *Scratch*, an empty model (`SCHEMA_FRAME_EMPTY_TYPE`) — so the board
 * still counts as empty: the frame draws, and the host's `empty` card sits
 * centred over the canvas until the first type arrives.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import { ModellerApp, SCHEMA_FRAME_EMPTY_TYPE } from '@invana/canvas-ui';
import type { GraphData } from '@invana/graph';
import { Button, EmptyState } from '@invana/ui';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/EmptyBoard/OnlyFrames', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const OnlyFramesStory: Story = {
  name: 'OnlyFrames',
  render: function Render() {
    const data = useMemo<GraphData>(
      () => ({
        nodes: [{ id: 'Scratch', type: SCHEMA_FRAME_EMPTY_TYPE, data: { name: 'Scratch', hue: 6, version: 'v1 draft' } }],
        edges: [],
      }),
      [],
    );
    const empty = (
      <EmptyState
        className="w-[440px] items-start gap-3 rounded-lg border border-border bg-card p-6 text-left text-sm shadow-lg"
        title="Scratch has no types yet"
        description="Place a node type inside the model with the node tool (N), or draft them from the data."
        actions={<Button size="sm">Draft from the data</Button>}
      />
    );
    return (
      <div className="h-screen">
        <ModellerApp data={data} summary={{ title: 'Global model', facts: '1 model · no types' }} empty={empty} />
      </div>
    );
  },
};
