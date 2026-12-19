/**
 * **A connect drag says what it will make.** Connect is in hand; drag a type
 * onto a type in another model. While dragging:
 *
 * | Piece | From | Here |
 * |---|---|---|
 * | the two ends outlined in the accent | the board | the source, and the type under the cursor |
 * | the tooltip by the cursor | `connect.describe` | `airport · AirRoutes` over `Release to stitch Hashtag (Twitter) to airport (AirRoutes).` |
 * | the pill on the line | `connect.draftLabel` | `≡ tag = code` (the two keys) |
 * | the dimmed types | `connect.canDrop` | the source's own model: a stitch crosses models |
 *
 * A drop on a dimmed type, or a frame, does nothing. The wording and the rule
 * are the host's; the board draws them.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useCallback, useMemo } from 'react';
import { ModellerApp } from '@invana/canvas-ui';
import type { GraphCanvas } from '@invana/graph';
import { airwaysBoard, frameOf } from '../data';

const meta: Meta = { title: 'canvas-ui/apps/ModellerApp/ConnectDrag/Feedback', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const FeedbackStory: Story = {
  name: 'Feedback',
  render: function Render() {
    const data = useMemo(airwaysBoard, []);
    const typeOf = useCallback(
      (id: string) => {
        const node = data.nodes.find((n) => n.id === id);
        const d = node?.data as { label?: string; properties?: { name: string; identity?: boolean }[] } | undefined;
        return { label: d?.label ?? id, model: frameOf(data, id) ?? '', key: d?.properties?.find((p) => p.identity)?.name ?? 'id' };
      },
      [data],
    );
    const onReady = useCallback((canvas: GraphCanvas | null) => {
      void canvas?.commands.run('tool.active', { value: 'connect' });
    }, []);
    return (
      <div className="h-screen">
        <ModellerApp
          data={data}
          summary={{ title: 'Global model', facts: 'drag a type onto another model' }}
          onReady={onReady}
          connect={{
            label: 'Connect (C)',
            hint: 'Drag a type onto a type in another model to stitch them',
            canDrop: (source, target) => frameOf(data, source) !== frameOf(data, target),
            describe: (source, target) => {
              const a = typeOf(source);
              const b = typeOf(target);
              return { title: `${b.label} · ${b.model}`, text: `Release to stitch ${a.label} (${a.model}) to ${b.label} (${b.model}).` };
            },
            draftLabel: (source, target) => `≡ ${typeOf(source).key} = ${typeOf(target).key}`,
            onConnect: () => null,
          }}
        />
      </div>
    );
  },
};
