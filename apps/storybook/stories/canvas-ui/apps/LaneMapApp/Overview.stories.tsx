/**
 * **`<LaneMapApp>` — a graph read left to right in titled lanes.** Every node
 * is pinned to its lane's column (ELK `partition`), the lanes are bands behind
 * the graph (`LanesLayer`), and each edge is drawn by its type (`edgeTypes`),
 * keyed in the legend.
 *
 * | Do | What happens |
 * |---|---|
 * | click a card | its path lights and the rest dims; the line under the board names it |
 * | click the empty board | the path clears |
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { LaneMapApp } from '@invana/canvas-ui';
import { Eyebrow } from '@invana/ui';
import { EDGES, EDGE_TYPES, LANES, LEGEND, NODES } from './data';

const meta: Meta = { title: 'canvas-ui/apps/LaneMapApp/Overview' };
export default meta;
type Story = StoryObj;

export const OverviewStory: Story = {
  name: 'Overview',
  render: function Render() {
    const [selected, setSelected] = useState<string | null>(null);
    return (
      <div className="flex h-screen flex-col">
        <div className="min-h-0 flex-1">
          <LaneMapApp
            lanes={LANES}
            nodes={NODES}
            edges={EDGES}
            edgeTypes={EDGE_TYPES}
            legend={LEGEND}
            selectedId={selected}
            onSelect={setSelected}
          />
        </div>
        <Eyebrow>{selected ? `Selected ${selected}` : 'Nothing selected'}</Eyebrow>
      </div>
    );
  },
};
