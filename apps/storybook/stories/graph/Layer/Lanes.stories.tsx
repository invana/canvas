/**
 * **`LanesLayer` — one titled band per lane, painted under the graph.** Which
 * lane a node sits in is data (`laneBy: 'data.lane'`); the layer never places
 * a node, so ELK's `partition` over the same field keeps each lane's nodes in
 * one column. Bands tile left to right and share one height, so every title
 * sits on one line.
 *
 * | Do | What happens |
 * |---|---|
 * | *Add an empty lane* | an `AUDIT` lane with no nodes still gets a band and its title |
 * | drag a node | its lane's band follows it |
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { LanesLayer } from '@invana/canvas-react';
import { ElkLayout } from '@invana/canvas-react/elk';
import { GraphCanvasApp } from '@invana/canvas-ui';
import type { GraphData } from '@invana/graph';
import { accessMap, accessMapLanes, accessMapSettings } from '@invana/graph-datasets/usecase-demos';
import { Button } from '@invana/ui';

const meta: Meta = { title: 'graph/Layer/Lanes' };
export default meta;
type Story = StoryObj;

export const LanesStory: Story = {
  name: 'Lanes',
  render: function Render() {
    const [withEmpty, setWithEmpty] = useState(false);
    const lanes = withEmpty ? [...accessMapLanes, { key: 'audit', title: 'AUDIT' }] : accessMapLanes;
    return (
      <GraphCanvasApp data={accessMap as unknown as GraphData} config={accessMapSettings} header={{ title: 'Lanes' }}>
        <ElkLayout id="elk" targetLayerId="graph" fitPadding={null} />
        <LanesLayer laneBy="data.lane" lanes={lanes} />
        <div className="absolute bottom-3 left-1/2 z-10 -translate-x-1/2">
          <Button onClick={() => setWithEmpty((on) => !on)}>{withEmpty ? 'Drop the empty lane' : 'Add an empty lane'}</Button>
        </div>
      </GraphCanvasApp>
    );
  },
};
