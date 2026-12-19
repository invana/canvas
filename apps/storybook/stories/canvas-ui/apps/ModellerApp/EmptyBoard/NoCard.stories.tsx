/**
 * **Control: `<ModellerApp>` with no models and no `empty` card.** The board
 * draws its chrome over the empty dotted canvas and nothing in the middle —
 * the empty slot is the host's to fill; the board says nothing of its own.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import { ModellerApp } from '@invana/canvas-ui';
import type { GraphData } from '@invana/graph';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/EmptyBoard/NoCard', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const NoCardStory: Story = {
  name: 'NoCard',
  render: function Render() {
    const data = useMemo<GraphData>(() => ({ nodes: [], edges: [] }), []);
    return (
      <div className="h-screen">
        <ModellerApp data={data} summary={{ title: 'Global model', facts: 'no models' }} />
      </div>
    );
  },
};
