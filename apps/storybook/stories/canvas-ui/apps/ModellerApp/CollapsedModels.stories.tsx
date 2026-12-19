/**
 * **`<ModellerApp>` with every model collapsed** — the board menu's *Collapse
 * every model* (`graph.collapseAll`): each frame folds to its tab with a count
 * of what it holds, the stitches re-point at the frames, and ELK packs the
 * folded models again. *Expand every model* (`graph.expandAll`) opens them all.
 *
 * This story runs *Collapse every model* once the first layout has settled.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useCallback, useMemo } from 'react';
import { ModellerApp } from '@invana/canvas-ui';
import type { GraphCanvas } from '@invana/graph';
import { airwaysBoard } from './data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/CollapsedModels', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const CollapsedModels: Story = {
  render: function Render() {
    const data = useMemo(airwaysBoard, []);
    const onReady = useCallback((canvas: GraphCanvas | null) => {
      if (!canvas) return;
      const off = canvas.events.on('layout:run:end', () => {
        off();
        void canvas.commands.run('graph.collapseAll');
      });
    }, []);
    return (
      <div className="h-screen">
        <ModellerApp data={data} summary={{ title: 'Every model collapsed' }} onReady={onReady} />
      </div>
    );
  },
};
