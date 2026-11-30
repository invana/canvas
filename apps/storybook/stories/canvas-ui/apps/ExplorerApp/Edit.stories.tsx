/**
 * **Edit — change the data on the board.** In Edit the row's tools are *Add
 * node* (N) — click empty board — and *Connect* (C) — drag from one node onto
 * another, or hold Shift to connect while it is held — with undo, redo and
 * redraw beside them. The Element panel turns editable, and right-click adds
 * *Edit* and *Delete* to the menus.
 *
 * A click opens the new node as a form in the Element panel; *Apply* makes it
 * a draft step in the Changes panel. Nothing is written until Save, where the
 * board's own `unsaved.save` runs — there is no backend in the story.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useMemo } from 'react';
import { ExplorerApp } from '@invana/canvas-ui';
import { useGraphCanvas } from '@invana/canvas-react';
import { valjeanScenes } from './data';

const meta: Meta = { title: 'canvas-ui/apps/ExplorerApp/Edit' };
export default meta;
type Story = StoryObj;

/** Opens the board in Edit — what a click on the mode picker would do. */
function OpenInEdit() {
  const canvas = useGraphCanvas();
  useEffect(() => {
    const t = setTimeout(() => void canvas.commands.run('app.mode', { value: 'edit' }), 50);
    return () => clearTimeout(t);
    // Once, on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}

export const EditStory: Story = {
  name: 'Edit',
  render: function Render() {
    const data = useMemo(valjeanScenes, []);
    return (
      <div className="h-screen">
        <ExplorerApp data={data} defaultPanel="changes">
          <OpenInEdit />
        </ExplorerApp>
      </div>
    );
  },
};
