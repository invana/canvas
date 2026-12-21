/**
 * **Filter, empty.** No rules: the panel offers *Add rule*, the status line reads
 * "Every node shows", *Clear* is disabled and nothing on the board is dimmed.
 * *Add rule* opens a draft row on the first field found (pick another in it);
 * it is saved — and starts dimming — once it has a value.
 *
 * See `docs/rfcs/feat/2026-12-21-a-board-cannot-narrow-its-nodes-by-their-fields.md`.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import type { GraphCanvas } from '@invana/graph';
import { FilterViewPanel, GraphCanvasApp } from '@invana/canvas-ui';
import { PanelContent } from '@invana/ui';
import { board, boardConfig } from './board';

const meta: Meta = { title: 'canvas-ui/view-panels/FilterViewPanel/Empty' };
export default meta;
type Story = StoryObj;

export const EmptyStory: Story = {
  name: 'Empty',
  render: function Render() {
    const data = useMemo(() => board, []);
    const config = useMemo(() => boardConfig(), []);
    return (
      <GraphCanvasApp
        data={data}
        config={config}
        header={{ title: 'FilterViewPanel · Empty' }}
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
