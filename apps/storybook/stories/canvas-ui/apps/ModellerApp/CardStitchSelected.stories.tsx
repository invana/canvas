/**
 * **`<ModellerApp card>` — a stitch selected (`sm`).** The host's inspector for
 * a selected stitch: **City → airport** · a `relationship` badge in `aside` ·
 * ✕, then its ends, what it joins on and who declared it; the footer holds
 * *Edit* · *Open NewsArticles* · *Remove* (`md.stitch-inspect`).
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo, useState } from 'react';
import { ModellerApp, type ModellerSelection } from '@invana/canvas-ui';
import { Badge, Button, PropertyList, PropertyRow, SectionHeader } from '@invana/ui';
import { airwaysBoard } from './data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/CardStitchSelected', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const CardStitchSelectedStory: Story = {
  name: 'CardStitchSelected',
  render: function Render() {
    const data = useMemo(airwaysBoard, []);
    const [selected, setSelected] = useState<ModellerSelection>({ kind: 'edge', id: 'stitch:R1' });
    const card =
      selected?.kind === 'edge' && selected.id.startsWith('stitch:')
        ? {
            title: <span className="font-semibold">City → airport</span>,
            aside: <Badge tone="info">relationship</Badge>,
            label: 'Stitch, selected',
            body: (
              <div className="flex flex-col gap-4">
                <p className="text-muted-foreground">SERVED_BY · NewsArticles to AirRoutes · active</p>
                <section className="flex flex-col gap-1.5">
                  <SectionHeader title="Ends" />
                  <PropertyList>
                    <PropertyRow label="NewsArticles.City">96 records</PropertyRow>
                    <PropertyRow label="AirRoutes.airport">3,504 records</PropertyRow>
                  </PropertyList>
                </section>
                <section className="flex flex-col gap-1.5">
                  <SectionHeader title="Joins on" />
                  <code className="rounded-control border p-2 font-mono">City.iata_code = airport.code</code>
                </section>
                <section className="flex flex-col gap-1.5">
                  <SectionHeader title="Declared" />
                  <span>Priya Shah · 12 Nov 2026</span>
                  <span className="text-muted-foreground">crossable in every World that sees both</span>
                </section>
              </div>
            ),
            footer: (
              <>
                <Button size="sm" variant="ghost">
                  Edit
                </Button>
                <Button size="sm" variant="ghost">
                  Open NewsArticles
                </Button>
                <span className="flex-1" />
                <Button size="sm" variant="ghost">
                  Remove
                </Button>
              </>
            ),
            onClose: () => setSelected(null),
          }
        : null;
    return (
      <div className="h-screen">
        <ModellerApp data={data} summary={{ title: 'Global model', facts: '4 models · 13 stitches' }} selected={selected} onSelect={setSelected} card={card} />
      </div>
    );
  },
};
