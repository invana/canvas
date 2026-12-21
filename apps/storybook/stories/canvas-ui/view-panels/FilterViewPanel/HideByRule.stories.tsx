/**
 * **Filter — one rule, hide.** `airport.routes > 40` with *Hide*: MAN, SNN and
 * ORK leave the board with their edges. It is not the hidden flag a person
 * sets — the hidden chip shows nothing, and *Show all* would not bring them
 * back; switching to *Dim* or removing the rule does.
 *
 * See `docs/rfcs/feat/2026-12-21-a-board-cannot-narrow-its-nodes-by-their-fields.md`.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import type { GraphCanvas } from '@invana/graph';
import { FilterViewPanel, GraphCanvasApp } from '@invana/canvas-ui';
import { PanelContent } from '@invana/ui';
import { BOARD_RULES, board, boardConfig } from './board';

const meta: Meta = { title: 'canvas-ui/view-panels/FilterViewPanel/HideByRule' };
export default meta;
type Story = StoryObj;

export const HideByRuleStory: Story = {
  name: 'HideByRule',
  render: function Render() {
    const data = useMemo(() => board, []);
    const config = useMemo(() => boardConfig({ mode: 'hide', rules: [BOARD_RULES[0]!] }), []);
    return (
      <GraphCanvasApp
        data={data}
        config={config}
        header={{ title: 'FilterViewPanel · HideByRule' }}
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
