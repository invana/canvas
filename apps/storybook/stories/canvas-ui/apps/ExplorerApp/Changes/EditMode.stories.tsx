/**
 * **Changes while editing — the unsaved content.** In *Edit* the same rail icon
 * opens the unsaved diff with *Save*, as before: the board's view steps (hides,
 * pins) are not content and are not listed. Add a node (N) to see a row.
 *
 * See `docs/rfcs/feat/2026-12-21-a-viewer-cannot-see-or-take-back-what-they-changed-on-a-board.md`.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useCallback, useMemo } from 'react';
import { ExplorerApp } from '@invana/canvas-ui';
import type { GraphCanvas } from '@invana/graph';
import { airports } from '../../../view-panels/FindInCanvasViewPanel/airports';

const meta: Meta = { title: 'canvas-ui/apps/ExplorerApp/Changes/EditMode' };
export default meta;
type Story = StoryObj;

export const EditModeStory: Story = {
  name: 'EditMode',
  render: function Render() {
    const data = useMemo(() => airports(), []);
    const onReady = useCallback((canvas: GraphCanvas | null) => {
      if (!canvas) return;
      // Once the board has drawn, do what a viewer would.
      setTimeout(() => {
        void canvas.commands.run('app.mode', { value: 'edit' });
      }, 400);
    }, []);
    return (
      <div className="h-screen">
        <ExplorerApp data={data} defaultPanel="changes" onReady={onReady} />
      </div>
    );
  },
};
