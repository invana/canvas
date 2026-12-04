/**
 * **`edgeTypes` — each edge drawn by its `type`.** The layer's `edgeTypes`
 * maps a type to a style that sits over the layer template and under an
 * edge's own `style`: solid for what a job reaches, dashed red for what it may
 * not, dotted for where an agent sends. The legend's edge rows draw each
 * type's swatch from the same map — no second palette.
 *
 * | Do | What happens |
 * |---|---|
 * | *Recolour "none"* | `canvas.update({ layers: { graph: { edgeTypes } } })` — the `none` edges and their legend row turn violet |
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect } from 'react';
import { useGraphCanvas } from '@invana/canvas-react';
import { ElkLayout } from '@invana/canvas-react/elk';
import { GraphCanvasApp } from '@invana/canvas-ui';
import { type GraphData, GraphLegendLayer } from '@invana/graph';
import { accessMap, accessMapSettings } from '@invana/graph-datasets/usecase-demos';
import { Button } from '@invana/ui';

const meta: Meta = { title: 'graph/Edges/Types/EdgeTypes' };
export default meta;
type Story = StoryObj;

function Legend() {
  const canvas = useGraphCanvas();
  useEffect(() => {
    canvas.layers.add(new GraphLegendLayer({ id: 'legend', options: { graphLayerId: 'graph', position: 'bottom-left', showNodes: false } }));
    return () => {
      canvas.layers.remove('legend');
    };
  }, [canvas]);
  return (
    <div className="absolute bottom-3 left-1/2 z-10 -translate-x-1/2">
      <Button onClick={() => canvas.update({ layers: { graph: { edgeTypes: { none: { strokeColor: 0x8b5cf6, strokeWidth: 2, strokeDashArray: [5, 4] } } } } })}>
        Recolour “none”
      </Button>
    </div>
  );
}

export const EdgeTypesStory: Story = {
  name: 'EdgeTypes',
  render: () => (
    <GraphCanvasApp data={accessMap as unknown as GraphData} config={accessMapSettings} header={{ title: 'Edge types' }}>
      <ElkLayout id="elk" targetLayerId="graph" fitPadding={null} />
      <Legend />
    </GraphCanvasApp>
  ),
};
