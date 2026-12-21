/**
 * **A click in Explore opens the card at the node.** `<ExplorerApp>` with its
 * default `inspect: 'popover'`; Valjean's card is open to start.
 *
 * | Do | Result |
 * |---|---|
 * | click another node | the card moves to it |
 * | ✕, Esc, or a click on empty canvas | the card closes |
 * | *Hide* in the card | the node hides and its card closes |
 * | the panel icon (*Open in panel*) | the rail's Element panel opens on the same node; the card closes |
 * | click a relationship (an edge) | the rail's Element panel, as before: an edge has no shape to anchor to |
 * | switch to Edit, Focus or Present | the card closes |
 *
 * Hovering the node whose card is open shows no hover card on top of it.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useCallback, useMemo } from 'react';
import { ExplorerApp } from '@invana/canvas-ui';
import type { ClickInspectBehaviour, GraphCanvas } from '@invana/graph';
import { valjeanScenes } from '../data';

const meta: Meta = { title: 'canvas-ui/apps/ExplorerApp/ElementPopover/Explore' };
export default meta;
type Story = StoryObj;

export const ExploreStory: Story = {
  name: 'Explore',
  render: function Render() {
    const data = useMemo(valjeanScenes, []);
    const onReady = useCallback((canvas: GraphCanvas | null) => {
      canvas?.behaviours.get<ClickInspectBehaviour>('click-inspect')?.setTarget({ kind: 'node', id: 'Valjean' });
    }, []);
    return (
      <div className="h-screen">
        <ExplorerApp data={data} onReady={onReady} />
      </div>
    );
  },
};
