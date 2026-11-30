/**
 * **`<DesignerApp>` — design how a node type is drawn.** The types are on the left
 * (each with its structure and how many nodes wear it); the Template panel is on
 * the right: *Structure* (which data goes where), then *Style*. The graph between
 * them is the live preview.
 *
 * | Do | Result |
 * |---|---|
 * | pick a type on the left | the Template panel edits that type |
 * | change the style | the nodes of the type repaint as you edit; **Discard** puts it back |
 * | change the structure, then **Save to the type** | the nodes redraw in the new structure, and `onSave` is handed the binding (listed on the right) |
 *
 * `Framed` draws the header and footer; `Floating` has controls over the canvas,
 * the list top left and the Template panel from the rail.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo, useState } from 'react';
import { DesignerApp, type TemplateSave } from '@invana/canvas-ui';
import { twitterActivity } from '@invana/graph-datasets';
import { Eyebrow, PanelBox } from '@invana/ui';

const meta: Meta = { title: 'canvas-ui/apps/DesignerApp/DesignerApp', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

function Designer({ layout }: { layout: 'framed' | 'floating' }) {
  const data = useMemo(() => twitterActivity, []);
  const [saved, setSaved] = useState<string[]>([]);
  const onSave = useMemo(
    () =>
      ({ type, binding }: TemplateSave) =>
        setSaved((l) => [`${type} → ${binding.structure} / ${binding.styling}`, ...l].slice(0, 8)),
    []
  );
  return (
    <div className="flex h-screen">
      <div className="min-w-0 flex-1">
        <DesignerApp data={data} layout={layout} onSave={onSave} />
      </div>
      <PanelBox title="Saved to the type" className="w-64 shrink-0">
        {saved.length ? saved.map((line, i) => <Eyebrow key={`${i}-${line}`}>{line}</Eyebrow>) : <Eyebrow>nothing yet</Eyebrow>}
      </PanelBox>
    </div>
  );
}

export const Framed: Story = { render: () => <Designer layout="framed" /> };
export const Floating: Story = { render: () => <Designer layout="floating" /> };
