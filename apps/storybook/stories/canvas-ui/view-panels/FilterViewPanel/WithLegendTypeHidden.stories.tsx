/**
 * **Filter beside the Legend.** The Legend has hidden the `country` type
 * (`graph.typeVisible`); the board's two rules still stand. Countries leave the
 * count as well as the board, so the status line reads "3 of 6 match" — of the
 * nodes the Legend leaves drawn. Ticking *country* back in the Legend brings
 * them back, filtered: IE drawn, GB · FR · NL dimmed, "4 of 10".
 *
 * See `docs/rfcs/feat/2026-12-21-a-board-cannot-narrow-its-nodes-by-their-fields.md` (D11).
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import type { GraphCanvas } from '@invana/graph';
import { FilterViewPanel, GraphCanvasApp, LegendViewPanel } from '@invana/canvas-ui';
import { PanelContent, Separator } from '@invana/ui';
import { BOARD_RULES, board, boardConfig } from './board';

const meta: Meta = { title: 'canvas-ui/view-panels/FilterViewPanel/WithLegendTypeHidden' };
export default meta;
type Story = StoryObj;

export const WithLegendTypeHiddenStory: Story = {
  name: 'WithLegendTypeHidden',
  render: function Render() {
    const data = useMemo(() => board, []);
    const config = useMemo(
      () => boardConfig({ mode: 'dim', rules: BOARD_RULES }, { graph: { hiddenTypes: { node: ['country'], edge: [] } } }),
      [],
    );
    return (
      <GraphCanvasApp
        data={data}
        config={config}
        header={{ title: 'FilterViewPanel · WithLegendTypeHidden' }}
        right={{
          content: (ctx) => (
            <PanelContent titleText="Legend · Filter">
              <LegendViewPanel canvas={ctx.canvas as GraphCanvas | null} className="p-2" />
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
