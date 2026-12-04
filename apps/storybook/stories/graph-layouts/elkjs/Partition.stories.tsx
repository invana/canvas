/**
 * **`ElkLayout` `partition` — every node pinned to a column.** The column is
 * read off the record as data: `{ bind: 'data.lane', map: { agents: 0, … } }`.
 * Without it ELK layers by the edges alone, so a node with no edge into the
 * next lane — a cap, an agent that holds no job — drifts into whatever column
 * the edges put it in.
 *
 * | Do | What happens |
 * |---|---|
 * | *Columns off / on* | the same graph re-laid without, then with, the partition |
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useGraphCanvas } from '@invana/canvas-react';
import { ElkLayout } from '@invana/canvas-react/elk';
import { GraphCanvasApp } from '@invana/canvas-ui';
import type { GraphData } from '@invana/graph';
import { accessMap, accessMapSettings } from '@invana/graph-datasets/usecase-demos';
import { Button } from '@invana/ui';
import { useState } from 'react';

const meta: Meta = { title: 'graph-layouts/elkjs/Partition' };
export default meta;
type Story = StoryObj;

function Toggle() {
  const canvas = useGraphCanvas();
  const [on, setOn] = useState(true);
  return (
    <div className="absolute bottom-3 left-1/2 z-10 -translate-x-1/2">
      <Button
        onClick={() => {
          const next = !on;
          setOn(next);
          // An unmatched lookup puts every node in column 0: one partition, so ELK layers by the edges alone.
          canvas.update({ layouts: { elk: { partition: next ? { bind: 'data.lane', map: { agents: 0, jobs: 1, reach: 2, caps: 3, destinations: 4 } } : { bind: 'data.lane', map: {} } } } });
          void canvas.runLayout('elk', { fitCamera: { padding: 60 } });
        }}
      >
        {on ? 'Columns off' : 'Columns on'}
      </Button>
    </div>
  );
}

export const PartitionStory: Story = {
  name: 'Partition',
  render: () => (
    <GraphCanvasApp data={accessMap as unknown as GraphData} config={accessMapSettings} header={{ title: 'ELK partition' }}>
      <ElkLayout id="elk" targetLayerId="graph" fitPadding={null} />
      <Toggle />
    </GraphCanvasApp>
  ),
};
