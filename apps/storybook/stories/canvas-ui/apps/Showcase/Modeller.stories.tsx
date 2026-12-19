/**
 * **Modeller — shape the model, with the draft in view.** `<ModellerApp>` on
 * the airways global model: the Type card, Legend, Find, the **Changes** panel, the
 * **Template** editor and a host's **Lens**, all on the rail.
 *
 * | Where | What it shows |
 * |---|---|
 * | the board | one type is **proposed** (the assistant's suggestion), two are **staged** (in the draft) |
 * | right-click | a type, an edge and the canvas: `MODELLER_MENUS`, with *Detail* ▸ circles · cards · schema |
 * | Changes | the draft's steps |
 * | Template | how a type is drawn: structure, then style, saved to the type |
 * | Lens | what a World sees of the model; the host supplies the list |
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useCallback, useMemo, useState } from 'react';
import { UnsavedChangesBehaviour } from '@invana/canvas-react';
import { ModellerApp, SCHEMA_FRAME_TYPE, type AppSpec } from '@invana/canvas-ui';
import type { GraphCanvas } from '@invana/graph';
import { cn } from '@invana/ui';
import { airwaysSchema } from '../ModellerApp/data';
import { whenLoaded } from './whenLoaded';

const meta: Meta = { title: 'canvas-ui/apps/Showcase/Modeller', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

const WORLDS = ['Every model', 'Ops analysts', 'Finance'];

/** The host's Lens: a list of Worlds; the choice is the host's to apply. */
function LensPanel() {
  const [world, setWorld] = useState(0);
  return (
    <ul className="flex flex-col gap-0.5 p-2 text-sm">
      {WORLDS.map((w, i) => (
        <li key={w}>
          <button
            type="button"
            onClick={() => setWorld(i)}
            className={cn('hover:bg-accent w-full rounded-md px-2 py-1.5 text-left', world === i && 'bg-accent font-medium')}
          >
            {w}
          </button>
        </li>
      ))}
    </ul>
  );
}

export const Modeller: Story = {
  render: function Render() {
    const data = useMemo(airwaysSchema, []);
    const overrides = useMemo<AppSpec>(
      () => ({
        defaultPanel: 'changes',
        panels: [
          { id: 'changes', component: 'changes', title: 'Changes', icon: 'changes', after: 'find' },
          { id: 'template', component: 'template', title: 'Template', icon: 'palette', width: 340, after: 'changes' },
          { id: 'lens', component: 'lens', title: 'Lens', icon: 'layers', after: 'template' }
        ]
      }),
      []
    );
    const panels = useMemo(() => ({ lens: LensPanel }), []);
    const onReady = useCallback(
      (canvas: GraphCanvas | null) =>
        whenLoaded(canvas, ({ store }) => {
          const types = [...store.nodes()].filter((n) => n.type !== SCHEMA_FRAME_TYPE).map((n) => n.id);
          if (types[0]) store.setNodeState(types[0], 'proposed');
          for (const id of types.slice(1, 3)) store.setNodeState(id, 'staged');
        }),
      []
    );
    return (
      <div className="h-screen">
        <ModellerApp data={data} summary={{ title: 'Airways model' }} overrides={overrides} panels={panels} onReady={onReady}>
          <UnsavedChangesBehaviour />
        </ModellerApp>
      </div>
    );
  }
};
