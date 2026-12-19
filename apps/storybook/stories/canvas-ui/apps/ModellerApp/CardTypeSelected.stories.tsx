/**
 * **`<ModellerApp card>` — a type selected (`sm`).** The host's inspector for
 * the selected type floats left of the rail, top-aligned with it, 320 px wide:
 * the model's colour dot · **airport** · muted `AirRoutes · node type` · ✕, then
 * key/value rows, two sections, and the footer's links (`md.type-inspect`, `Main`).
 *
 * The card *is* the rail's Type panel: while it is open the info icon is lit
 * and the built-in element panel is not drawn. Its ✕, Esc, the lit info icon
 * or another rail icon close it (`onClose`); clicking another type opens it on that type.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo, useState } from 'react';
import { ModellerApp, type ModellerSelection } from '@invana/canvas-ui';
import { Button, PropertyList, PropertyRow, SectionHeader } from '@invana/ui';
import { airwaysBoard } from './data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/CardTypeSelected', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const CardTypeSelectedStory: Story = {
  name: 'CardTypeSelected',
  render: function Render() {
    const data = useMemo(airwaysBoard, []);
    const [selected, setSelected] = useState<ModellerSelection>({ kind: 'node', id: 'AirRoutes.airport' });
    const name = selected?.kind === 'node' ? selected.id.split('.')[1] : null;
    const model = selected?.kind === 'node' ? selected.id.split('.')[0] : null;
    const card = name
      ? {
          icon: <span aria-hidden className="size-2.5 shrink-0 rounded-full bg-data-blue" />,
          title: (
            <span className="flex items-baseline gap-2">
              <span className="font-semibold">{name}</span>
              <span className="font-normal text-muted-foreground">{model} · node type</span>
            </span>
          ),
          label: `${name}, selected`,
          body: (
            <div className="flex flex-col gap-4">
              <PropertyList>
                <PropertyRow label="Label in DB" mono>
                  {name}
                </PropertyRow>
                <PropertyRow label="Key">code</PropertyRow>
                <PropertyRow label="Properties">10</PropertyRow>
                <PropertyRow label="Records">3,504</PropertyRow>
                <PropertyRow label="Version">v1 active · v2 draft</PropertyRow>
              </PropertyList>
              <section className="flex flex-col gap-1.5">
                <SectionHeader title="Edge types · 3" />
                <span>route · airport → airport</span>
                <span>contains · continent → airport</span>
                <span>IN_COUNTRY · airport → country</span>
              </section>
              <section className="flex flex-col gap-1.5">
                <SectionHeader title="Stitches · 2" />
                <span>NewsArticles.City -[SERVED_BY]→ airport</span>
                <span>Twitter.Tweet -[POSTED_NEAR]→ airport</span>
              </section>
            </div>
          ),
          footer: (
            <>
              <Button size="sm" variant="ghost">
                Open type
              </Button>
              <Button size="sm" variant="ghost">
                Open {model}
              </Button>
            </>
          ),
          onClose: () => setSelected(null),
        }
      : null;
    return (
      <div className="h-screen">
        <ModellerApp
          data={data}
          summary={{ title: 'Global model', facts: '4 models · 14 node · 18 edge types' }}
          selected={selected}
          onSelect={setSelected}
          card={card}
        />
      </div>
    );
  },
};
