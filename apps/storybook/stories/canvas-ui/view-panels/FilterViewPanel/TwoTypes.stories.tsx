/**
 * **Filter — the board's two rules.** `airport.routes > 40` and `country.iso = IE`:
 * each rule applies to its own type, so 4 of 10 match (DUB, LHR, CDG, IE) and
 * the others are dimmed — as board `ctp4` draws it. Removing a rule (×) or
 * editing its value is one undo step.
 *
 * See `docs/rfcs/feat/2026-12-21-a-board-cannot-narrow-its-nodes-by-their-fields.md`.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import type { GraphCanvas } from '@invana/graph';
import { FilterViewPanel, GraphCanvasApp } from '@invana/canvas-ui';
import { PanelContent } from '@invana/ui';
import { BOARD_RULES, board, boardConfig } from './board';

const meta: Meta = { title: 'canvas-ui/view-panels/FilterViewPanel/TwoTypes' };
export default meta;
type Story = StoryObj;

export const TwoTypesStory: Story = {
  name: 'TwoTypes',
  render: function Render() {
    const data = useMemo(() => board, []);
    const config = useMemo(() => boardConfig({ mode: 'dim', rules: BOARD_RULES }), []);
    return (
      <GraphCanvasApp
        data={data}
        config={config}
        header={{ title: 'FilterViewPanel · TwoTypes' }}
        right={{
          content: (ctx) => (
            <PanelContent titleText="Filter">
              <FilterViewPanel canvas={ctx.canvas as GraphCanvas | null} className="p-2" />
            </PanelContent>
          ),
          defaultSize: '340px',
        }}
      />
    );
  },
};
