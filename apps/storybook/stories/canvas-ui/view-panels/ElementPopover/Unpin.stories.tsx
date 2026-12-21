/**
 * **ElementPopover — Unpin from the card.** The card for Valjean, who is already
 * pinned: the act reads *Unpin* and shows pressed. *Unpin* takes him out of the
 * board's pinned set (`graph.pin`); his pin badge goes, and the button turns
 * back to *Pin*. A pin made elsewhere — *P*, the node menu — turns it too.
 *
 * See `docs/rfcs/feat/2026-12-21-a-node-cannot-be-pinned-from-its-card.md`.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useCallback, useMemo, useState } from 'react';
import { ElementPopover, ExplorerApp } from '@invana/canvas-ui';
import type { GraphCanvas } from '@invana/graph';
import { valjeanScenes } from '../../apps/ExplorerApp/data';

const meta: Meta = { title: 'canvas-ui/view-panels/ElementPopover/Unpin' };
export default meta;
type Story = StoryObj;

export const UnpinStory: Story = {
  name: 'Unpin',
  render: function Render() {
    const data = useMemo(valjeanScenes, []);
    const policies = useMemo(() => ({ inspect: 'none' as const }), []);
    const [canvas, setCanvas] = useState<GraphCanvas | null>(null);
    const [nodeId, setNodeId] = useState<string | null>('Valjean');
    const onReady = useCallback((c: GraphCanvas | null) => {
      c?.store.actions.pinned.pin('graph', ['Valjean']);
      setCanvas(c);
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
