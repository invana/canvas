/**
 * **The line stays while the form is open.** A drop the host's card is about
 * is `connect.pending`: the dashed line between the two types stays, its pill
 * reads the host's label, both ends outlined. It opens with *Hashtag ≡ airport*
 * pending and the *Declare a stitch* card open; *Cancel* (or ✕, Esc) clears
 * `pending` with the card. Drag another pair and the line moves to it.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo, useState } from 'react';
import { ModellerApp, type ModellerPendingConnect } from '@invana/canvas-ui';
import { Button, PropertyList, PropertyRow } from '@invana/ui';
import { airwaysBoard, frameOf } from '../data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/ConnectDrag/Pending', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const PendingStory: Story = {
  name: 'Pending',
  render: function Render() {
    const data = useMemo(airwaysBoard, []);
    const [pending, setPending] = useState<ModellerPendingConnect | null>({
      sourceId: 'Twitter.Hashtag',
      targetId: 'AirRoutes.airport',
      label: '≡ tag = code',
    });
    const close = () => setPending(null);
    const card = pending
      ? {
          title: <span className="font-semibold">Declare a stitch</span>,
          label: 'Declare a stitch',
          size: 'md' as const,
          body: (
            <PropertyList>
              <PropertyRow label="from" mono>
                {pending.sourceId}
              </PropertyRow>
              <PropertyRow label="to" mono>
                {pending.targetId}
              </PropertyRow>
            </PropertyList>
          ),
          footer: (
            <Button size="sm" variant="ghost" onClick={close}>
              Cancel
            </Button>
          ),
          onClose: close,
        }
      : null;
    return (
      <div className="h-screen">
        <ModellerApp
          data={data}
          summary={{ title: 'Global model', facts: 'a stitch being declared' }}
          card={card}
          connect={{
            label: 'Connect (C)',
            pending,
            draftLabel: () => '≡ ?',
            onConnect: (sourceId, targetId) => {
              if (frameOf(data, sourceId) === frameOf(data, targetId)) return 'A stitch crosses models';
              setPending({ sourceId, targetId });
              return null;
            },
          }}
        />
      </div>
    );
  },
};
