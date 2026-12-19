/**
 * **`<ModellerApp>` with connect — the host vetoes, the board asks.** The connect
 * tool in the pill (top left, or **C**) puts Connect in hand (`tool.active` →
 * `connect`) and a drag from one type onto another names both ends; holding
 * **Shift** borrows it while held, and **Esc** puts it down. The board never
 * draws the edge: it hands both ends to `onConnect`.
 *
 * | Drag | Host answers | Board shows |
 * |---|---|---|
 * | onto a type in the same frame | a refusal | the refusal in the message line |
 * | onto a type in another frame | `null` — accepted | the host's `card`, left of the rail |
 *
 * The card here only names the pair; its ✕, Esc or *Close* clear it (`onClose`).
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo, useState } from 'react';
import { ModellerApp } from '@invana/canvas-ui';
import { Button, PropertyList, PropertyRow } from '@invana/ui';
import { airwaysSchema, frameOf } from './data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/Connect' };
export default meta;
type Story = StoryObj;

export const ConnectStory: Story = {
  name: 'ModellerConnect',
  render: function Render() {
    const data = useMemo(airwaysSchema, []);
    const [pair, setPair] = useState<{ source: string; target: string } | null>(null);
    const card = pair
      ? {
          title: <span className="font-semibold">Link two types</span>,
          label: 'Link two types',
          body: (
            <PropertyList>
              <PropertyRow label="from" mono>
                {pair.source}
              </PropertyRow>
              <PropertyRow label="to" mono>
                {pair.target}
              </PropertyRow>
            </PropertyList>
          ),
          footer: (
            <Button size="sm" variant="ghost" onClick={() => setPair(null)}>
              Close
            </Button>
          ),
          onClose: () => setPair(null),
        }
      : null;
    return (
      <ModellerApp
        data={data}
        summary={{ title: 'Airways — link across models' }}
        message="Turn on the link tool, or hold Shift, and drag a type onto a type in another model"
        initialDetail="high"
        card={card}
        connect={{
          label: 'Link mode — drag a type onto a type in another model (or hold Shift)',
          onConnect: (source, target) => {
            if (frameOf(data, source) === frameOf(data, target)) return 'Both types are in one model — a link crosses models';
            setPair({ source, target });
            return null;
          }
        }}
      />
    );
  }
};
