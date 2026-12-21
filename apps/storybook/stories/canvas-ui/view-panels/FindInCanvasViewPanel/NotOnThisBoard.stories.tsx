/**
 * **Find — a match the board doesn't draw.** Dubai is hidden by hand, so "dub"
 * lists Dublin Airport and Dubrovnik ("1 of 2"), then Dubai, muted, "not on this
 * board". ↵ steps between the two drawn ones and never stops on Dubai; the
 * Hidden panel or *Show all* brings it back.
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

const meta: Meta = { title: 'canvas-ui/view-panels/FindInCanvasViewPanel/NotOnThisBoard' };
export default meta;
type Story = StoryObj;

const CONFIG: CanvasConfig = { layoutPreset: { id: 'network' } };

export const NotOnThisBoardStory: Story = {
  name: 'NotOnThisBoard',
  render: function Render() {
    const data = useMemo(() => airports({ hideDubai: true }), []);
    return (
      <GraphCanvasApp
        data={data}
        config={CONFIG}
        header={{ title: 'FindInCanvasViewPanel · NotOnThisBoard' }}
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
