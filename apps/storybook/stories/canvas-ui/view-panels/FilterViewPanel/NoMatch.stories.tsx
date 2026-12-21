/**
 * **Filter — nothing matches.** `airport.routes > 1000`: every airport is
 * dimmed; the countries, which no rule names, stay. The status line reads
 * "4 of 10 match" — the four countries.
 *
 * See `docs/rfcs/feat/2026-12-21-a-board-cannot-narrow-its-nodes-by-their-fields.md`.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import type { GraphCanvas } from '@invana/graph';
import { FilterViewPanel, GraphCanvasApp } from '@invana/canvas-ui';
import { PanelContent } from '@invana/ui';
import { board, boardConfig } from './board';

const meta: Meta = { title: 'canvas-ui/view-panels/FilterViewPanel/NoMatch' };
export default meta;
type Story = StoryObj;

export const NoMatchStory: Story = {
  name: 'NoMatch',
  render: function Render() {
    const data = useMemo(() => board, []);
    const config = useMemo(() => boardConfig({ mode: 'dim', rules: [{ id: 'r1', type: 'airport', field: 'routes', op: '>', value: 1000 }] }), []);
    return (
      <GraphCanvasApp
        data={data}
        config={config}
        header={{ title: 'FilterViewPanel · NoMatch' }}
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
