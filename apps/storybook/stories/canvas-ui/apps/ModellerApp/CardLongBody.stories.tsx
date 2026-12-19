/**
 * **`<ModellerApp card>` — a long body scrolls.** The card grows with its
 * content until it meets the board's foot; past that its body scrolls and the
 * header and footer stay put. Here a type with 40 properties.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo, useState } from 'react';
import { ModellerApp } from '@invana/canvas-ui';
import { Button, PropertyList, PropertyRow, SectionHeader } from '@invana/ui';
import { airwaysBoard } from './data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/CardLongBody', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const CardLongBodyStory: Story = {
  name: 'CardLongBody',
  render: function Render() {
    const data = useMemo(airwaysBoard, []);
    const [open, setOpen] = useState(true);
    const properties = useMemo(() => Array.from({ length: 40 }, (_, i) => `property_${String(i + 1).padStart(2, '0')}`), []);
    const card = open
      ? {
          icon: <span aria-hidden className="size-2.5 shrink-0 rounded-full bg-data-blue" />,
          title: (
            <span className="flex items-baseline gap-2">
              <span className="font-semibold">airport</span>
              <span className="font-normal text-muted-foreground">AirRoutes · node type</span>
            </span>
          ),
          label: 'airport, selected',
          body: (
            <div className="flex flex-col gap-4">
              <PropertyList>
                <PropertyRow label="Label in DB" mono>
                  airport
                </PropertyRow>
                <PropertyRow label="Properties">{properties.length}</PropertyRow>
              </PropertyList>
              <section className="flex flex-col gap-1.5">
                <SectionHeader title={`Properties · ${properties.length}`} />
                <PropertyList>
                  {properties.map((p) => (
                    <PropertyRow key={p} label={p}>
                      string
                    </PropertyRow>
                  ))}
                </PropertyList>
              </section>
            </div>
          ),
          footer: (
            <Button size="sm" variant="ghost">
              Open type
            </Button>
          ),
          onClose: () => setOpen(false),
        }
      : null;
    return (
      <div className="h-screen">
        <ModellerApp data={data} summary={{ title: 'Global model' }} card={card} />
      </div>
    );
  },
};
