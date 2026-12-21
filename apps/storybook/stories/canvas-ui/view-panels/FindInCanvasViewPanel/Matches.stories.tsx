/**
 * **Find — "dub".** Dublin Airport, Dubrovnik and Dubai match, names that
 * start with the word first; "1 of 3" beside the box and the first row marked.
 * ↵ centres on Dublin Airport and selects it; ↵ again moves to Dubrovnik ("2 of
 * 3"); ⇧↵ goes back; Esc closes (here the region has no close, so Esc does
 * nothing).
 *
 * See `docs/rfcs/feat/2026-12-21-finding-a-node-takes-a-form-not-a-word.md`.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import type { CanvasConfig } from '@invana/canvas';
import type { GraphCanvas } from '@invana/graph';
import { FindInCanvasViewPanel, GraphCanvasApp } from '@invana/canvas-ui';
import { PanelContent } from '@invana/ui';
import { airports } from './airports';

const meta: Meta = { title: 'canvas-ui/view-panels/FindInCanvasViewPanel/Matches' };
export default meta;
type Story = StoryObj;

const CONFIG: CanvasConfig = { layoutPreset: { id: 'network' } };

export const MatchesStory: Story = {
  name: 'Matches',
  render: function Render() {
    const data = useMemo(() => airports({}), []);
    return (
      <GraphCanvasApp
        data={data}
        config={CONFIG}
        header={{ title: 'FindInCanvasViewPanel · Matches' }}
        right={{
          content: (ctx) => (
            <PanelContent titleText="Find">
              <FindInCanvasViewPanel canvas={ctx.canvas as GraphCanvas | null} defaultQuery={'dub'} className="p-2" />
            </PanelContent>
          ),
          defaultSize: '340px',
        }}
      />
    );
  },
};
