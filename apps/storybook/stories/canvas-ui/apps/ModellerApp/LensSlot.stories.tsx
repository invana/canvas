/**
 * **The Lens slot** — what a World sees of the model. The canvas has no Lens of
 * its own: the host supplies the list and registers a panel by name; the app's JSON
 * puts it on the rail (`overrides.panels`) and `<ModellerApp panels>` hands over
 * the component. Panels merge by `id`, so the Lens sits beside Type, Legend and Find.
 *
 * Here the Lens lists three Worlds. Picking one fades the types that World does
 * not see — a state on each node, so it combines with selection and pins.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo, useState } from 'react';
import { ModellerApp, SCHEMA_FRAME_TYPE, SCHEMA_LAYER, type AppSpec, type PanelComponentProps } from '@invana/canvas-ui';
import type { GraphLayer } from '@invana/graph';
import { cn } from '@invana/ui';
import { airwaysSchema } from './data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/LensSlot' };
export default meta;
type Story = StoryObj;

/** A World: its name, and which frame (model) it does not see. */
const WORLDS = [
  { id: 'all', label: 'Every model', hidden: null as number | null },
  { id: 'ops', label: 'Ops analysts', hidden: 1 },
  { id: 'finance', label: 'Finance', hidden: 2 }
];

function LensPanel({ canvas }: PanelComponentProps) {
  const [world, setWorld] = useState('all');
  const pick = (id: string, hiddenFrame: number | null) => {
    setWorld(id);
    const layer = canvas?.layers.get<GraphLayer>(SCHEMA_LAYER);
    if (!layer) return;
    const nodes = [...layer.store.nodes()];
    const frames = nodes.filter((n) => n.type === SCHEMA_FRAME_TYPE).map((n) => n.id);
    const hide = hiddenFrame === null ? undefined : frames[hiddenFrame];
    for (const n of nodes) layer.store.setNodeState(n.id, 'dimmed', n.type !== SCHEMA_FRAME_TYPE && !!hide && n.parentId === hide);
  };
  return (
    <ul className="flex flex-col gap-0.5 p-2 text-sm">
      {WORLDS.map((w) => (
        <li key={w.id}>
          <button
            type="button"
            onClick={() => pick(w.id, w.hidden)}
            className={cn('hover:bg-accent w-full rounded-md px-2 py-1.5 text-left', world === w.id && 'bg-accent font-medium')}
          >
            {w.label}
          </button>
        </li>
      ))}
    </ul>
  );
}

export const LensSlot: Story = {
  render: function Render() {
    const data = useMemo(airwaysSchema, []);
    const overrides = useMemo<AppSpec>(
      () => ({ defaultPanel: 'lens', panels: [{ id: 'lens', component: 'lens', title: 'Lens', icon: 'layers', after: 'legend' }] }),
      []
    );
    const panels = useMemo(() => ({ lens: LensPanel }), []);
    return <ModellerApp data={data} title="Lens: what a World sees" overrides={overrides} panels={panels} />;
  }
};
