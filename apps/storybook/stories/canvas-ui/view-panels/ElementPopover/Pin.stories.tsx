/**
 * **ElementPopover — Pin from the card.** The card for Valjean, who is not
 * pinned: its acts read *Expand · Centre · Pin · Hide*. *Pin* puts him in the
 * board's pinned set (`graph.pin`, one undoable step): the node gains its pin
 * badge, the rail's Pinned count reads 1, and the button turns to *Unpin*. ⌘Z
 * takes the pin back.
 *
 * See `docs/rfcs/feat/2026-12-21-a-node-cannot-be-pinned-from-its-card.md`.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useCallback, useMemo, useState } from 'react';
import { ElementPopover, ExplorerApp } from '@invana/canvas-ui';
import type { GraphCanvas } from '@invana/graph';
import { valjeanScenes } from '../../apps/ExplorerApp/data';

const meta: Meta = { title: 'canvas-ui/view-panels/ElementPopover/Pin' };
export default meta;
type Story = StoryObj;

export const PinStory: Story = {
  name: 'Pin',
  render: function Render() {
    const data = useMemo(valjeanScenes, []);
    const policies = useMemo(() => ({ inspect: 'none' as const }), []);
    const [canvas, setCanvas] = useState<GraphCanvas | null>(null);
    const [nodeId, setNodeId] = useState<string | null>('Valjean');
    const onReady = useCallback((c: GraphCanvas | null) => setCanvas(c), []);
    return (
      <div className="h-screen">
        <ExplorerApp data={data} policies={policies} onReady={onReady}>
          <ElementPopover canvas={canvas} nodeId={nodeId} onClose={() => setNodeId(null)} />
        </ExplorerApp>
      </div>
    );
  },
};
