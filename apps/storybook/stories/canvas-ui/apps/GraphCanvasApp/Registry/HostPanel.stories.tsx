/**
 * A **host's own panel, command and icon**, added by name. The app takes:
 *
 * - `panels` — `host.notes`, a component reading its JSON `options`;
 * - `commands` — `host.notes.count`, whose value is the panel's `count`, and
 *   `host.fit`, a bare function that fits the camera;
 * - `icons` — `host-star`, the face of the toolbar item that runs `host.fit`.
 *
 * Every name merges over the built-in catalogs, and only this app sees them.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { Star } from 'lucide-react';
import type { PanelSpec } from '@invana/canvas';
import { Toolbar } from '@invana/canvas-react';
import { AppPanel, GraphCanvasApp, type AppCommand, type PanelComponentProps } from '@invana/canvas-ui';
import { lesMiserables } from '@invana/graph-datasets';

const meta: Meta = { title: 'canvas-ui/apps/GraphCanvasApp/Registry/HostPanel' };
export default meta;
type Story = StoryObj;

const NOTES = ['Valjean is the hub of the network.', 'Javert reaches him in two steps.'];

function NotesPanel({ options }: PanelComponentProps<{ notes: string[] }>) {
  return (
    <ul className="flex flex-col gap-2 p-3 text-sm">
      {options.notes.map((note) => (
        <li key={note}>{note}</li>
      ))}
    </ul>
  );
}

const PANELS = { 'host.notes': NotesPanel };

const COMMANDS: Record<string, AppCommand> = {
  'host.notes.count': { label: 'Notes', value: () => String(NOTES.length), run: () => {} },
  'host.fit': (canvas) => void canvas.commands.run('camera.fit'),
};

const ICONS = { 'host-star': Star };

const NOTES_PANEL: PanelSpec = {
  id: 'notes',
  component: 'host.notes',
  options: { notes: NOTES },
  title: 'Notes',
  icon: 'host-star',
  count: 'host.notes.count',
};

export const HostPanel: Story = {
  render: () => (
    <GraphCanvasApp
      data={lesMiserables}
      showHeader={false}
      panels={PANELS}
      commands={COMMANDS}
      icons={ICONS}
      right={{
        defaultSize: 28,
        content: (ctx) => (ctx.canvas ? <AppPanel spec={NOTES_PANEL} canvas={ctx.canvas} onClose={() => {}} className="h-full" /> : null),
      }}
    >
      <Toolbar id="host" position="top" items={[{ type: 'command', key: 'host-fit', command: 'host.fit', icon: 'host-star', label: 'Fit (host command)' }]} />
    </GraphCanvasApp>
  ),
};
