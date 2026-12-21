/**
 * **Filter — one rule, dim.** `airport.routes > 40`: the airports with 40 routes
 * or fewer (MAN, SNN, ORK) are dimmed with the canonical `dimmed` state, and so
 * is every edge with a dimmed end. Countries pass — no rule names them. The
 * status line reads "7 of 10 match · the others dimmed".
 *
 * See `docs/rfcs/feat/2026-12-21-a-board-cannot-narrow-its-nodes-by-their-fields.md`.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import type { GraphCanvas } from '@invana/graph';
import { FilterViewPanel, GraphCanvasApp } from '@invana/canvas-ui';
import { PanelContent } from '@invana/ui';
import { BOARD_RULES, board, boardConfig } from './board';

const meta: Meta = { title: 'canvas-ui/view-panels/FilterViewPanel/DimByRule' };
export default meta;
type Story = StoryObj;

export const DimByRuleStory: Story = {
  name: 'DimByRule',
  render: function Render() {
    const data = useMemo(() => board, []);
    const config = useMemo(() => boardConfig({ mode: 'dim', rules: [BOARD_RULES[0]!] }), []);
    return (
      <GraphCanvasApp
        data={data}
        config={config}
        header={{ title: 'FilterViewPanel · DimByRule' }}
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
