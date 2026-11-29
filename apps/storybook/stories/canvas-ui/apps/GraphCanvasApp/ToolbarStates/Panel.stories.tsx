/**
 * Toolbar state: **panel**. A `panel` item toggles its panel through the
 * `app.panel` command and draws pressed while that panel is open — one at a
 * time. Legend is open on load; click Styling to move, or Legend to close.
 * (The shell registers `app.panel` from F4; this story registers a stand-in.)
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import type { Canvas } from '@invana/canvas';
import { Toolbar } from '@invana/canvas-react';
import { GraphCanvasApp } from '@invana/canvas-ui';
import { lesMiserables } from '@invana/graph-datasets';

const meta: Meta = { title: 'canvas-ui/apps/GraphCanvasApp/ToolbarStates/Panel' };
export default meta;
type Story = StoryObj;

let open: string | null = 'legend';

const register = (canvas: Canvas | null): void => {
  if (!canvas) return;
  canvas.commands.register('app.panel', {
    label: 'Panel',
    value: () => open,
    isActive: (_c, args) => (args as { value?: string }).value === open,
    run: (_c, args) => {
      const value = (args as { value?: string }).value ?? null;
      open = value === open ? null : value;
      canvas.commands.invalidate();
    },
  });
};

export const Panel: Story = {
  render: () => (
    <GraphCanvasApp data={lesMiserables} showHeader={false} onReady={register}>
      <Toolbar
        id="states"
        position="right"
        items={[
          { type: 'panel', key: 'legend', panel: 'legend', icon: 'legend', label: 'Legend' },
          { type: 'panel', key: 'styling', panel: 'styling', icon: 'palette', label: 'Styling' },
          { type: 'panel', key: 'layers', panel: 'layers', icon: 'layers', label: 'Layers' },
        ]}
      />
    </GraphCanvasApp>
  ),
};
