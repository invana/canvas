/**
 * **Find, empty.** The box, focused, and nothing typed: no count, no rows, the
 * keys hint underneath. Type part of a name — `dub`, `cork` — or a code, or a
 * city.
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

const meta: Meta = { title: 'canvas-ui/view-panels/FindInCanvasViewPanel/Empty' };
export default meta;
type Story = StoryObj;

const CONFIG: CanvasConfig = { layoutPreset: { id: 'network' } };

export const EmptyStory: Story = {
  name: 'Empty',
  render: function Render() {
    const data = useMemo(() => airports({}), []);
    return (
      <GraphCanvasApp
        data={data}
        config={CONFIG}
        header={{ title: 'FindInCanvasViewPanel · Empty' }}
        right={{
          content: (ctx) => (
            <PanelContent titleText="Find">
              <FindInCanvasViewPanel canvas={ctx.canvas as GraphCanvas | null} defaultQuery={''} className="p-2" />
            </PanelContent>
          ),
          defaultSize: '340px',
        }}
      />
    );
  },
};
