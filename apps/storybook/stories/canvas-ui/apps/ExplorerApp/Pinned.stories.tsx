/**
 * **Pinned — keep a few nodes in hand.** `<ExplorerApp>` with the Pinned panel
 * open on Les Misérables, and Valjean, Javert and Cosette already pinned.
 *
 * | Do | Result |
 * |---|---|
 * | right-click a node → *Pin* (*Unpin* once pinned) | the node joins the Pinned panel; a selection offers *Pin all* |
 * | *Show all pinned* in the panel | the camera fits the pinned nodes |
 * | *Only pinned* | every other node dims; turn it off to restore them |
 * | a row's pin button | unpins it (⌘Z brings it back) |
 *
 * A pinned node also stays where the layout put it. The rail's Pinned icon
 * shows the count.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useCallback, useMemo } from 'react';
import { ExplorerApp } from '@invana/canvas-ui';
import type { GraphCanvas, GraphLayer } from '@invana/graph';
import { valjeanScenes } from './data';

const meta: Meta = { title: 'canvas-ui/apps/ExplorerApp/Pinned' };
export default meta;
type Story = StoryObj;

const PRE_PINNED = ['Valjean', 'Javert', 'Cosette'];

export const PinnedStory: Story = {
  name: 'Pinned',
  render: function Render() {
    const data = useMemo(valjeanScenes, []);
    const onReady = useCallback((canvas: GraphCanvas | null) => {
      const layer = canvas?.layers.get<GraphLayer>('graph');
      if (!canvas || !layer) return;
      // A pinned node stays where it is, so pin only once the layout has settled them.
      const off = canvas.events.on('layout:run:end', () => {
        off();
        setTimeout(() => {
          for (const id of PRE_PINNED) if (layer.store.hasNode(id)) layer.store.setPinned(id, true);
        }, 3000);
      });
    }, []);
    return (
      <div className="h-screen">
        <ExplorerApp data={data} defaultPanel="pinned" onReady={onReady} />
      </div>
    );
  }
};
