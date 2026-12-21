/**
 * **A click in Edit opens the rail.** The same `<ExplorerApp>`, switched to
 * Edit, with Valjean clicked: editing needs the editable form, so the rail's
 * Element panel opens and no card appears at the node. Back in Explore, a click
 * opens the card at the node again.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useCallback, useMemo } from 'react';
import { ExplorerApp } from '@invana/canvas-ui';
import type { ClickInspectBehaviour, GraphCanvas } from '@invana/graph';
import { valjeanScenes } from '../data';

const meta: Meta = { title: 'canvas-ui/apps/ExplorerApp/ElementPopover/Edit' };
export default meta;
type Story = StoryObj;

export const EditStory: Story = {
  name: 'Edit',
  render: function Render() {
    const data = useMemo(valjeanScenes, []);
    const onReady = useCallback((canvas: GraphCanvas | null) => {
      if (!canvas) return;
      void canvas.commands.run('app.mode', { value: 'edit' });
      // Click Valjean once the board has settled (and opened its own first panel).
      const off = canvas.events.on('layout:run:end', () => {
        off();
        canvas.behaviours.get<ClickInspectBehaviour>('click-inspect')?.setTarget({ kind: 'node', id: 'Valjean' });
      });
    }, []);
    return (
      <div className="h-screen">
        <ExplorerApp data={data} onReady={onReady} />
      </div>
    );
  },
};
