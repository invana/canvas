/**
 * **`<ModellerApp card>` in Present — the card hides.** The host's card is
 * set, but the board opens in Present (`app.mode` → `present` once it is up),
 * which clears everything but the model: the card is hidden, not closed. Esc
 * or *Leave Present* return to Model and the card comes back.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useCallback, useMemo, useState } from 'react';
import { ModellerApp } from '@invana/canvas-ui';
import type { GraphCanvas } from '@invana/graph';
import { PropertyList, PropertyRow } from '@invana/ui';
import { airwaysBoard } from './data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/CardPresent', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const CardPresentStory: Story = {
  name: 'CardPresent',
  render: function Render() {
    const data = useMemo(airwaysBoard, []);
    const [open, setOpen] = useState(true);
    const onReady = useCallback((canvas: GraphCanvas | null) => {
      void canvas?.commands.run('app.mode', { value: 'present' });
    }, []);
    const card = open
      ? {
          title: <span className="font-semibold">airport</span>,
          label: 'airport, selected',
          body: (
            <PropertyList>
              <PropertyRow label="Label in DB" mono>
                airport
              </PropertyRow>
              <PropertyRow label="Key">code</PropertyRow>
            </PropertyList>
          ),
          onClose: () => setOpen(false),
        }
      : null;
    return (
      <div className="h-screen">
        <ModellerApp data={data} summary={{ title: 'Global model' }} card={card} onReady={onReady} />
      </div>
    );
  },
};
