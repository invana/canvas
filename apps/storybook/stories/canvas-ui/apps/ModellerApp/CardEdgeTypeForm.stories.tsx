/**
 * **`<ModellerApp card>` — the edge-type form (`md`).** A form is a wider card,
 * 384 px: the body holds the `<form>` (its first field takes the focus on
 * open), the footer its actions — *Delete* · *Cancel* · *Save to draft*, the
 * last a `submit` bound to the form by `form="…"` (`md.edge-form`). Esc in a
 * field closes the card; Esc in an open select closes the select only.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo, useState } from 'react';
import { ModellerApp } from '@invana/canvas-ui';
import { type FieldValues, Form, FormField, useForm } from '@invana/forms';
import { Button } from '@invana/ui';
import { airwaysBoard } from './data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/CardEdgeTypeForm', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const CardEdgeTypeFormStory: Story = {
  name: 'CardEdgeTypeForm',
  render: function Render() {
    const data = useMemo(airwaysBoard, []);
    const [open, setOpen] = useState(true);
    const form = useForm<FieldValues>({ defaultValues: { edge: { name: 'HAS_TERMINAL', type: 'HAS_TERMINAL', source: 'airport', target: 'country' } } });
    const ends = ['airport', 'country', 'continent'].map((t) => ({ label: t, value: t }));
    const card = open
      ? {
          icon: <span aria-hidden className="size-2.5 shrink-0 rounded-full bg-data-blue" />,
          title: <span className="font-semibold">Edit edge type · HAS_TERMINAL</span>,
          label: 'HAS_TERMINAL, selected',
          size: 'md' as const,
          body: (
            <Form {...form}>
              <form id="edge-type-form" aria-label="Edit edge type HAS_TERMINAL" className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
                <p className="text-muted-foreground">In the AirRoutes v2 draft. Saved to the draft; nothing changes until it is published.</p>
                <FormField.ObjectField
                  control={form.control}
                  name="edge"
                  fields={[
                    { name: 'name', type: 'text', label: 'Name', colSpan: 2 },
                    { name: 'type', type: 'text', label: 'Type in DB', colSpan: 2 },
                    { name: 'source', type: 'select', label: 'From', options: ends },
                    { name: 'target', type: 'select', label: 'To', options: ends },
                  ]}
                  labelPosition="top"
                  columns={2}
                />
              </form>
            </Form>
          ),
          footer: (
            <>
              <Button size="sm" variant="ghost">
                Delete
              </Button>
              <span className="flex-1" />
              <Button size="sm" variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button size="sm" type="submit" form="edge-type-form">
                Save to draft
              </Button>
            </>
          ),
          onClose: () => setOpen(false),
        }
      : null;
    return (
      <div className="h-screen">
        <ModellerApp data={data} summary={{ title: 'AirRoutes · Board' }} card={card} />
      </div>
    );
  },
};
