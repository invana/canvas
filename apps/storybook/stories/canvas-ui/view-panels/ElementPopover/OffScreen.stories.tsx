/**
 * **ElementPopover — off screen.** The card is open for Valjean, but once the
 * layout settles the camera looks away from him, so neither he nor his card is
 * drawn. Press *Fit* (⇧1) in the dock: he comes back into view and his card with
 * him — still open, at the node.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useCallback, useMemo, useState } from 'react';
import { ElementPopover, ExplorerApp } from '@invana/canvas-ui';
import type { GraphCanvas, GraphLayer } from '@invana/graph';
import { valjeanScenes } from '../../apps/ExplorerApp/data';

const meta: Meta = { title: 'canvas-ui/view-panels/ElementPopover/OffScreen' };
export default meta;
type Story = StoryObj;

export const OffScreenStory: Story = {
  name: 'OffScreen',
  render: function Render() {
    const data = useMemo(valjeanScenes, []);
    const policies = useMemo(() => ({ inspect: 'none' as const }), []);
    const [canvas, setCanvas] = useState<GraphCanvas | null>(null);
    const [nodeId, setNodeId] = useState<string | null>('Valjean');
    const onReady = useCallback((c: GraphCanvas | null) => {
      setCanvas(c);
      if (!c) return;
      // After the layout's own fit: look three screens to the right of him.
      const off = c.events.on('layout:run:end', () => {
        off();
        setTimeout(() => {
          const b = c.layers.get<GraphLayer>('graph')?.getRenderer()?.getShapeWorldBounds('Valjean');
          if (!b) return;
          const v = c.camera.getVisibleBounds();
          c.camera.centerOn(b.x + v.width * 3, b.y);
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
