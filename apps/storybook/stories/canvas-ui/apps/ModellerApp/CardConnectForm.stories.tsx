/**
 * **`<ModellerApp card>` — the connect form after a drag (`md`).** A drag from
 * a type onto a type in another model hands both ends to `connect.onConnect`;
 * the host accepts and sets `card` to its form — *Declare a stitch*, both ends,
 * the property pair — with *Cancel* · *Declare* in the footer. The story opens
 * as if `NewsArticles.City` had just been dropped on `AirRoutes.airport`; drag
 * another pair (Connect, **C**, or hold Shift) and the form follows it.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useMemo, useState } from 'react';
import { ModellerApp } from '@invana/canvas-ui';
import { type FieldValues, Form, FormField, useForm } from '@invana/forms';
import { Button, PropertyList, PropertyRow } from '@invana/ui';
import { airwaysBoard, frameOf } from './data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/CardConnectForm', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const CardConnectFormStory: Story = {
  name: 'CardConnectForm',
  render: function Render() {
    const data = useMemo(airwaysBoard, []);
    const [pair, setPair] = useState<{ source: string; target: string } | null>({ source: 'NewsArticles.City', target: 'AirRoutes.airport' });
    const form = useForm<FieldValues>({ defaultValues: { stitch: { from_property: '', to_property: '' } } });
    useEffect(() => form.reset({ stitch: { from_property: '', to_property: '' } }), [pair, form]);
    const connect = useMemo(
      () => ({
        label: 'Connect two types (C)',
        onConnect: (source: string, target: string) => {
          if (frameOf(data, source) === frameOf(data, target)) return 'Both types are in one model — a stitch crosses models';
          setPair({ source, target });
          return null;
        },
      }),
      [data],
    );
    const short = (id: string) => id.slice(id.indexOf('.') + 1);
    const props = ['code', 'iata_code', 'name'].map((v) => ({ label: v, value: v }));
    const card = pair
      ? {
          title: <span className="font-semibold">Declare a stitch</span>,
          label: 'Connect two types',
          size: 'md' as const,
          body: (
            <Form {...form}>
              <form id="connect-form" aria-label="Declare a stitch" className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
                <p className="text-muted-foreground">Across two models: a stitch, active once declared.</p>
                <PropertyList>
                  <PropertyRow label="From" mono>
                    {pair.source}
                  </PropertyRow>
                  <PropertyRow label="To" mono>
                    {pair.target}
                  </PropertyRow>
                </PropertyList>
                <FormField.ObjectField
                  control={form.control}
                  name="stitch"
                  fields={[
                    { name: 'from_property', type: 'select', label: `${short(pair.source)} property`, placeholder: 'Pick one', options: props },
                    { name: 'to_property', type: 'select', label: `${short(pair.target)} property`, placeholder: 'Pick one', options: props },
                  ]}
                  labelPosition="top"
                  columns={2}
                />
              </form>
            </Form>
          ),
          footer: (
            <>
              <span className="flex-1" />
              <Button size="sm" variant="outline" onClick={() => setPair(null)}>
                Cancel
              </Button>
              <Button size="sm" type="submit" form="connect-form">
                Declare
              </Button>
            </>
          ),
          onClose: () => setPair(null),
        }
      : null;
    return (
      <div className="h-screen">
        <ModellerApp data={data} summary={{ title: 'Global model' }} connect={connect} card={card} />
      </div>
    );
  },
};
