/**
 * **Pinned and selected together.** Javert is pinned and selected: the pin
 * badge sits at his top right and the selection ring and halo around him —
 * states combine, none replaces another. Cosette is pinned only, Marius
 * selected only, for comparison.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useCallback, useMemo } from 'react';
import { ExplorerApp } from '@invana/canvas-ui';
import type { GraphCanvas, GraphLayer } from '@invana/graph';
import { valjeanScenes } from '../data';

const meta: Meta = { title: 'canvas-ui/apps/ExplorerApp/Pinned/PinnedAndSelected' };
export default meta;
type Story = StoryObj;

export const PinnedAndSelectedStory: Story = {
  name: 'PinnedAndSelected',
  render: function Render() {
    const data = useMemo(valjeanScenes, []);
    const onReady = useCallback((canvas: GraphCanvas | null) => {
      const layer = canvas?.layers.get<GraphLayer>('graph');
      if (!canvas || !layer) return;
      canvas.store.actions.pinned.pin('graph', ['Javert', 'Cosette']);
      const select = (): void => {
        layer.store.setNodeState('Javert', 'selected');
        layer.store.setNodeState('Marius', 'selected');
      };
      if (layer.store.hasNode('Javert')) select();
      else {
        const off = layer.events.on('data:changed', () => {
          off();
          select();
        });
      }
    }, []);
    return (
      <div className="h-screen">
        <ExplorerApp data={data} defaultPanel="pinned" onReady={onReady} />
      </div>
    );
  },
};
