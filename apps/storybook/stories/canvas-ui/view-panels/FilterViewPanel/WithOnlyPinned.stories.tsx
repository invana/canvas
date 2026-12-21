/**
 * **Filter with *Only pinned*.** DUB and ORK are pinned and *Only pinned* is on,
 * so every other node is dimmed; the board's two rules dim their own set too.
 * Each holds its `dimmed` as its own owner: clearing the filter leaves *Only
 * pinned*'s dims, and turning *Only pinned* off leaves the filter's — neither
 * undoes the other.
 *
 * See `docs/rfcs/feat/2026-12-21-a-board-cannot-narrow-its-nodes-by-their-fields.md` (§2.1, D5).
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useCallback, useMemo } from 'react';
import type { GraphCanvas, GraphLayer } from '@invana/graph';
import { FilterViewPanel, GraphCanvasApp, PinnedViewPanel } from '@invana/canvas-ui';
import { PanelContent, Separator } from '@invana/ui';
import { BOARD_RULES, board, boardConfig } from './board';

const meta: Meta = { title: 'canvas-ui/view-panels/FilterViewPanel/WithOnlyPinned' };
export default meta;
type Story = StoryObj;

export const WithOnlyPinnedStory: Story = {
  name: 'WithOnlyPinned',
  render: function Render() {
    const data = useMemo(() => board, []);
    const config = useMemo(() => boardConfig({ mode: 'dim', rules: BOARD_RULES }), []);
    const onReady = useCallback((canvas: GraphCanvas | null) => {
      if (!canvas) return;
      canvas.store.actions.pinned.pin('graph', ['DUB', 'ORK']);
      // *Only pinned* dims the nodes present when it runs: wait for the data.
      const layer = canvas.layers.get<GraphLayer>('graph');
      const off = layer?.events.on('data:changed', () => {
        off?.();
        if (!canvas.commands.isActive('graph.onlyPinned')) canvas.commands.run('graph.onlyPinned');
      });
    }, []);
    return (
      <GraphCanvasApp
        data={data}
        config={config}
        onReady={onReady}
        header={{ title: 'FilterViewPanel · WithOnlyPinned' }}
        right={{
          content: (ctx) => (
            <PanelContent titleText="Pinned · Filter">
              {/* PinnedViewPanel's command hooks need a live canvas: mount it once there is one. */}
              {ctx.canvas && <PinnedViewPanel canvas={ctx.canvas as GraphCanvas} className="p-2" />}
              <Separator />
              <FilterViewPanel canvas={ctx.canvas as GraphCanvas | null} className="p-2" />
            </PanelContent>
          ),
          defaultSize: '340px',
        }}
      />
    );
  },
};
