/**
 * **Designer — design how a node type is drawn.** `<DesignerApp>` framed on the
 * Twitter activity graph: the template list on the left, the Template panel on the
 * right (*Structure*, which data goes where; then *Style*), the graph between them
 * as the live preview, and **Save to the type**.
 *
 * | Do | Result |
 * |---|---|
 * | pick a type on the left | the Template panel edits that type |
 * | change the style | the nodes of the type repaint live; **Discard** puts it back |
 * | change the structure, then **Save to the type** | the nodes redraw, and `onSave` gets the binding (logged on the right) |
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo, useState } from 'react';
import { DesignerApp, type TemplateSave } from '@invana/canvas-ui';
import { twitterActivity } from '@invana/graph-datasets';
import { Eyebrow, PanelBox } from '@invana/ui';

const meta: Meta = { title: 'canvas-ui/apps/Showcase/Designer', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

export const Designer: Story = {
  render: function Render() {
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
          <DesignerApp data={data} onSave={onSave} />
        </div>
        <PanelBox title="Saved to the type" className="w-64 shrink-0">
          {saved.length ? saved.map((line, i) => <Eyebrow key={`${i}-${line}`}>{line}</Eyebrow>) : <Eyebrow>nothing yet</Eyebrow>}
        </PanelBox>
      </div>
    );
  }
};
