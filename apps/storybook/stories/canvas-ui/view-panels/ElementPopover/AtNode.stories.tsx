/**
 * **ElementPopover — at the node.** The Element card's popover size for Valjean,
 * drawn as an in-canvas child of an `<ExplorerApp>` (whose own click card is off,
 * `inspect: 'none'`, so this is the only one). The card sits right of the node,
 * centred on it; pan, zoom or drag the node and it follows. ✕ or Esc closes it;
 * the panel icon reports *Open in panel* (wired by the host).
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useCallback, useMemo, useState } from 'react';
import { ElementPopover, ExplorerApp } from '@invana/canvas-ui';
import type { GraphCanvas } from '@invana/graph';
import { valjeanScenes } from '../../apps/ExplorerApp/data';

const meta: Meta = { title: 'canvas-ui/view-panels/ElementPopover/AtNode' };
export default meta;
type Story = StoryObj;

export const AtNodeStory: Story = {
  name: 'AtNode',
  render: function Render() {
    const data = useMemo(valjeanScenes, []);
    const policies = useMemo(() => ({ inspect: 'none' as const }), []);
    const [canvas, setCanvas] = useState<GraphCanvas | null>(null);
    const [nodeId, setNodeId] = useState<string | null>('Valjean');
    const onReady = useCallback((c: GraphCanvas | null) => setCanvas(c), []);
    return (
      <div className="h-screen">
        <ExplorerApp data={data} policies={policies} onReady={onReady}>
          <ElementPopover
            canvas={canvas}
            nodeId={nodeId}
            onClose={() => setNodeId(null)}
            onOpenPanel={() => console.info('Open in panel')}
          />
        </ExplorerApp>
      </div>
    );
  },
};
