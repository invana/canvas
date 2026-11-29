/**
 * `<ControlPanelsEditorPanel>` editing a **panel rail**: a vertical, `md`-sized,
 * icon-and-text panel whose `panel` items open rail panels and whose `link`
 * item opens an external page. Apply prints the spec the form writes back, so
 * the round-trip of the rail fields (`align` · `display` · `size` · `rail`) and
 * the `panel` / `link` kinds is visible.
 */

import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ControlPanelSpec } from '@invana/canvas';
import { ControlPanelsEditorPanel } from '@invana/canvas-ui';

const meta: Meta = { title: 'canvas-ui/editors/ControlPanelsEditorPanel/RailPanelAndLinkItems' };
export default meta;
type Story = StoryObj;

const PANELS: Record<string, ControlPanelSpec> = {
  rail: {
    kind: 'control-panel',
    position: 'top-right',
    orientation: 'vertical',
    align: 'start',
    display: 'icon-text',
    size: 'md',
    rail: true,
    surface: 'hairline',
    items: [
      { type: 'panel', key: 'styling', panel: 'styling', icon: 'palette', label: 'Styling', text: 'Styling' },
      { type: 'panel', key: 'pinned', panel: 'pinned', icon: 'pin', label: 'Pinned', badge: 'view.pinned.count' },
      { type: 'divider', key: 'sep' },
      { type: 'link', key: 'docs', href: 'https://invana.io/docs', target: '_blank', icon: 'info', label: 'Docs', text: 'Docs' },
    ],
  },
};

export const RailPanelAndLinkItemsStory: Story = {
  name: 'RailPanelAndLinkItems',
  render: function Render() {
    const [panels, setPanels] = useState(PANELS);
    return (
      <div className="flex gap-4 p-4">
        <ControlPanelsEditorPanel
          className="w-[480px]"
          panels={panels}
          commands={['view.pinned.count', 'camera.fit']}
          icons={['palette', 'pin', 'info', 'maximize']}
          widgets={[]}
          onSubmit={(patch) =>
            setPanels((prev) => {
              const next = { ...prev };
              for (const [id, spec] of Object.entries(patch)) {
                if (spec) next[id] = spec;
                else delete next[id];
              }
              return next;
            })
          }
        />
        <pre className="flex-1 overflow-auto rounded-md border border-border bg-muted p-3 text-xs">
          {JSON.stringify(panels, null, 2)}
        </pre>
      </div>
    );
  },
};
