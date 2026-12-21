/**
 * **Find — nothing matches.** "zurich": no row, "none" beside the box, and a
 * line saying nothing on this board matches. Find searches what is loaded; a
 * search of the graph behind it is the host's.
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

const meta: Meta = { title: 'canvas-ui/view-panels/FindInCanvasViewPanel/NoMatch' };
export default meta;
type Story = StoryObj;

const CONFIG: CanvasConfig = { layoutPreset: { id: 'network' } };

export const NoMatchStory: Story = {
  name: 'NoMatch',
  render: function Render() {
    const data = useMemo(() => airports({}), []);
    return (
      <GraphCanvasApp
        data={data}
        config={CONFIG}
        header={{ title: 'FindInCanvasViewPanel · NoMatch' }}
        right={{
          content: (ctx) => (
            <PanelContent titleText="Find">
              <FindInCanvasViewPanel canvas={ctx.canvas as GraphCanvas | null} defaultQuery={'zurich'} className="p-2" />
            </PanelContent>
          ),
          defaultSize: '340px',
        }}
      />
    );
  },
};
