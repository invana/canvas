/**
 * **ElementPopover — flipped.** Once the layout settles, the camera puts Valjean
 * near the canvas's right edge: there is no room for the card on his right, so
 * it opens on his left. Pan him back to the middle and it moves to the right
 * again; near the top or bottom it stays inside the canvas.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useCallback, useMemo, useState } from 'react';
import { ElementPopover, ExplorerApp } from '@invana/canvas-ui';
import type { GraphCanvas, GraphLayer } from '@invana/graph';
import { valjeanScenes } from '../../apps/ExplorerApp/data';

const meta: Meta = { title: 'canvas-ui/view-panels/ElementPopover/Flipped' };
export default meta;
type Story = StoryObj;

export const FlippedStory: Story = {
  name: 'Flipped',
  render: function Render() {
    const data = useMemo(valjeanScenes, []);
    const policies = useMemo(() => ({ inspect: 'none' as const }), []);
    const [canvas, setCanvas] = useState<GraphCanvas | null>(null);
    const [nodeId, setNodeId] = useState<string | null>('Valjean');
    const onReady = useCallback((c: GraphCanvas | null) => {
      setCanvas(c);
      if (!c) return;
      // After the layout's own fit: put Valjean a little in from the right edge.
      const off = c.events.on('layout:run:end', () => {
        off();
        setTimeout(() => {
          const b = c.layers.get<GraphLayer>('graph')?.getRenderer()?.getShapeWorldBounds('Valjean');
          if (!b) return;
          const v = c.camera.getVisibleBounds();
          c.camera.centerOn(b.x + b.width / 2 - v.width * 0.42, b.y + b.height / 2);
        }, 600);
      });
    }, []);
    return (
      <div className="h-screen">
        <ExplorerApp data={data} policies={policies} onReady={onReady}>
          <ElementPopover canvas={canvas} nodeId={nodeId} onClose={() => setNodeId(null)} />
        </ExplorerApp>
      </div>
    );
  },
};
