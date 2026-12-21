/**
 * **Locked is not pinned.** Once the force layout settles, Valjean's position
 * is locked (`store.setLocked`): drag a neighbour and the force moves around
 * him while he stays put. He wears no pin badge and the Pinned panel stays
 * empty — a position lock is data for layouts, not the board's pinned set.
 * RFC `docs/rfcs/feat/2026-12-21-pinning-a-node-also-freezes-it.md`.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useCallback, useMemo } from 'react';
import { ExplorerApp } from '@invana/canvas-ui';
import type { GraphCanvas, GraphLayer } from '@invana/graph';
import { valjeanScenes } from '../data';

const meta: Meta = { title: 'canvas-ui/apps/ExplorerApp/Pinned/Locked' };
export default meta;
type Story = StoryObj;

export const LockedStory: Story = {
  name: 'Locked',
  render: function Render() {
    const data = useMemo(valjeanScenes, []);
    const onReady = useCallback((canvas: GraphCanvas | null) => {
      const layer = canvas?.layers.get<GraphLayer>('graph');
      if (!canvas || !layer) return;
      // Lock where the layout put him, not at his seed position.
      const off = canvas.events.on('layout:run:end', () => {
        off();
        if (layer.store.hasNode('Valjean')) layer.store.setLocked('Valjean', true);
      });
    }, []);
    return (
      <div className="h-screen">
        <ExplorerApp data={data} defaultPanel="pinned" onReady={onReady} />
      </div>
    );
  },
};
