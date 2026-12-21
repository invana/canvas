/**
 * **Pinned — keep a few nodes in hand.** `<ExplorerApp>` with the Pinned panel
 * open on Les Misérables, and Valjean, Javert and Cosette already pinned.
 *
 * | Do | Result |
 * |---|---|
 * | right-click a node → *Pin* (*Unpin* once pinned), or hover it and press *P* | the node joins the Pinned panel and wears a pin badge; a selection offers *Pin all* |
 * | *Show all pinned* in the panel (⇧2 in the dock) | the camera fits the pinned nodes |
 * | *Only pinned* | every other node dims; turn it off to restore them |
 * | a row's pin button | unpins it (⌘Z brings it back) |
 *
 * The pinned set is saved with the board (`view.definition.pinned`); pinning
 * never moves or locks a node — the force layout keeps moving it. The rail's
 * Pinned icon shows the count. See
 * `docs/rfcs/feat/2026-12-21-pinning-a-node-also-freezes-it.md`.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useCallback, useMemo } from 'react';
import { ExplorerApp } from '@invana/canvas-ui';
import type { GraphCanvas } from '@invana/graph';
import { valjeanScenes } from '../data';

const meta: Meta = { title: 'canvas-ui/apps/ExplorerApp/Pinned/Panel' };
export default meta;
type Story = StoryObj;

export const PanelStory: Story = {
  name: 'Panel',
  render: function Render() {
    const data = useMemo(valjeanScenes, []);
    const onReady = useCallback((canvas: GraphCanvas | null) => {
      canvas?.store.actions.pinned.pin('graph', ['Valjean', 'Javert', 'Cosette']);
    }, []);
    return (
      <div className="h-screen">
        <ExplorerApp data={data} defaultPanel="pinned" onReady={onReady} />
      </div>
    );
  },
};
