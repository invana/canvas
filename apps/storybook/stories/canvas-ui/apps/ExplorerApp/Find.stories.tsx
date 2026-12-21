/**
 * **Find in Explorer.** The *Find* tool sits in the top-left row after Select ▾
 * and the hand; it opens the Find panel beside the rail, the box focused — or
 * press `/` on the canvas. Type `dub`: Dublin Airport, Dubrovnik and Dubai; ↵
 * centres on each in turn and selects it; Esc closes. Find is not on the rail:
 * it is a tool, not a view to keep open.
 *
 * See `docs/rfcs/feat/2026-12-21-finding-a-node-takes-a-form-not-a-word.md`.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import { ExplorerApp } from '@invana/canvas-ui';
import { airports } from '../../view-panels/FindInCanvasViewPanel/airports';

const meta: Meta = { title: 'canvas-ui/apps/ExplorerApp/Find' };
export default meta;
type Story = StoryObj;

export const FindStory: Story = {
  name: 'Find',
  render: function Render() {
    const data = useMemo(() => airports(), []);
    return (
      <div className="h-screen">
        <ExplorerApp data={data} />
      </div>
    );
  },
};
