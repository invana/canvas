/**
 * **`<TemplateViewPanel>` — how one node type is drawn.** The rail's *Template*
 * panel: pick a type, then edit its **structure** (which structure and styling
 * template, and which data field fills each slot) and its **style** (colour
 * roles, typography). *Style* previews live — a repaint — while *Structure*
 * applies on **Save to the type**, because a new structure resizes the node.
 * **Discard** puts the type back as it was.
 *
 * Here every type starts as a circle. Pick `User`, switch Structure to `idCard`,
 * map `title` to `data.name`, and Save: the cards redraw. The host's `onSave`
 * receives the binding and the styling it would store with the type; this story logs it.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo, useState } from 'react';
import type { CanvasConfig } from '@invana/canvas';
import { GraphCanvasApp, type AppSpec, type TemplateSave } from '@invana/canvas-ui';
import { twitterActivity } from '@invana/graph-datasets';
import { Eyebrow, PanelBox } from '@invana/ui';

const meta: Meta = { title: 'canvas-ui/view-panels/TemplateViewPanel' };
export default meta;
type Story = StoryObj;

const CONFIG: CanvasConfig = { layoutPreset: { id: 'network' } };

export const TemplateViewPanelStory: Story = {
  name: 'TemplateViewPanel',
  render: function Render() {
    const data = useMemo(() => twitterActivity, []);
    const [saved, setSaved] = useState<string[]>([]);
    const app = useMemo<AppSpec>(
      () => ({
        layout: 'floating',
        defaultPanel: 'template',
        panels: [
          {
            id: 'template',
            component: 'template',
            title: 'Template',
            icon: 'palette',
            width: 360,
            options: { onSave: ({ type, binding }: TemplateSave) => setSaved((l) => [`${type} → ${binding.structure} / ${binding.styling}`, ...l].slice(0, 8)) }
          }
        ]
      }),
      []
    );
    return (
      <div className="flex h-screen">
        <div className="min-w-0 flex-1">
          <GraphCanvasApp data={data} config={CONFIG} app={app} header={{ title: 'Template' }} />
        </div>
        <PanelBox title="Saved to the type" className="w-72 shrink-0">
          {saved.length ? saved.map((line, i) => <Eyebrow key={`${i}-${line}`}>{line}</Eyebrow>) : <Eyebrow>nothing yet</Eyebrow>}
        </PanelBox>
      </div>
    );
  }
};
