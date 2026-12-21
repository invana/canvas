/**
 * **Pinned is not locked.** Valjean is pinned before the force layout runs:
 * he wears the pin badge and is listed in the Pinned panel, and the layout
 * still moves him with everyone else. Drag him and let go — he drifts back
 * into the force like any other node.
 *
 * Before 2026-12-21 one flag meant both "pinned" and "do not move", so a pinned
 * node froze where it stood. The position lock is now `GraphNode.locked`
 * (see `Pinned/Locked`). RFC
 * `docs/rfcs/feat/2026-12-21-pinning-a-node-also-freezes-it.md`.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useCallback, useMemo } from 'react';
import { ExplorerApp } from '@invana/canvas-ui';
import type { GraphCanvas } from '@invana/graph';
import { valjeanScenes } from '../data';

const meta: Meta = { title: 'canvas-ui/apps/ExplorerApp/Pinned/PinnedNotLocked' };
export default meta;
type Story = StoryObj;

export const PinnedNotLockedStory: Story = {
  name: 'PinnedNotLocked',
  render: function Render() {
    const data = useMemo(valjeanScenes, []);
    const onReady = useCallback((canvas: GraphCanvas | null) => {
      canvas?.store.actions.pinned.pin('graph', ['Valjean']);
    }, []);
    return (
      <div className="h-screen">
        <ExplorerApp data={data} defaultPanel="pinned" onReady={onReady} />
      </div>
    );
  },
};
