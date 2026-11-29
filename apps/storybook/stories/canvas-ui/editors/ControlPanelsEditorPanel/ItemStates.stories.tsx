/**
 * `<ControlPanelsEditorPanel>` editing the fields every item shares: hidden,
 * shown / hidden by a command's value (`when` · `hiddenWhen`), disabled with a
 * reason or by a command's value, a shortcut (and `false` to remove the
 * catalog's), the lowest board density, and `before` / `after` placement.
 * Apply prints the spec the form writes back.
 */

import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ControlPanelSpec } from '@invana/canvas';
import { ControlPanelsEditorPanel } from '@invana/canvas-ui';

const meta: Meta = { title: 'canvas-ui/editors/ControlPanelsEditorPanel/ItemStates' };
export default meta;
type Story = StoryObj;

const PANELS: Record<string, ControlPanelSpec> = {
  tools: {
    kind: 'control-panel',
    position: 'top-left',
    items: [
      { type: 'command', key: 'fit', command: 'camera.fit', icon: 'maximize', label: 'Fit', shortcut: '⇧1', density: 'hover' },
      {
        type: 'command',
        key: 'undo-expand',
        command: 'history.undo',
        icon: 'undo',
        label: 'Undo expand',
        when: 'graph.expanded',
        after: 'fit',
      },
      {
        type: 'command',
        key: 'redraw',
        command: 'layout.run',
        icon: 'refresh',
        label: 'Redraw',
        disabled: true,
        disabledReason: 'Pick a layout first',
      },
      { type: 'toggle', key: 'lock', command: 'view.lock', icon: 'lock', label: 'Lock the view', disabledWhen: 'board.presenting', shortcut: false },
      { type: 'command', key: 'present', command: 'board.present', icon: 'play', label: 'Present', hiddenWhen: 'board.presenting', density: 'full' },
      { type: 'command', key: 'export', command: 'export.png', icon: 'download', label: 'Export', hidden: true, before: 'fit' },
    ],
  },
};

export const ItemStatesStory: Story = {
  name: 'ItemStates',
  render: function Render() {
    const [panels, setPanels] = useState(PANELS);
    return (
      <div className="flex gap-4 p-4">
        <ControlPanelsEditorPanel
          className="w-[480px]"
          panels={panels}
          commands={['camera.fit', 'history.undo', 'layout.run', 'view.lock', 'board.present', 'export.png']}
          icons={['maximize', 'undo', 'refresh', 'lock', 'play', 'download']}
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
