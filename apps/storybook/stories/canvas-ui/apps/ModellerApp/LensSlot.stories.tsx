/**
 * **The Lens slot** — what a World sees of the model. The canvas has no Lens of
 * its own: the host passes its panel as `lens={{ component }}`, and the board
 * puts a globe on the rail after Find. Left out, no globe is drawn.
 *
 * Here the Lens lists three Worlds and opens with the board. Picking one fades
 * the types that World does not see — a state on each node, so it combines
 * with selection and pins.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo, useState } from 'react';
import { ModellerApp, SCHEMA_FRAME_TYPE, SCHEMA_LAYER, type AppSpec, type PanelComponentProps } from '@invana/canvas-ui';
import type { GraphLayer } from '@invana/graph';
import { Button } from '@invana/ui';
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
    <div className="flex flex-col gap-0.5 p-2">
      {WORLDS.map((w) => (
        <Button key={w.id} variant={world === w.id ? 'secondary' : 'ghost'} className="justify-start" onClick={() => pick(w.id, w.hidden)}>
          {w.label}
        </Button>
      ))}
    </div>
  );
}

export const LensSlot: Story = {
  render: function Render() {
    const data = useMemo(airwaysSchema, []);
    const lens = useMemo(() => ({ component: LensPanel }), []);
    const overrides = useMemo<AppSpec>(() => ({ defaultPanel: 'modeller.lens' }), []);
    return <ModellerApp data={data} summary={{ title: 'Lens: what a World sees' }} lens={lens} overrides={overrides} />;
  }
};
