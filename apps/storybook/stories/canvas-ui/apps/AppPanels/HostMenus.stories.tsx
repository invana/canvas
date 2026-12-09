/**
 * **The host's menu rows on a board** — `AppPanelsProvider`'s `menus` are
 * merged by key over every Explorer panel's right-click menus, as
 * `ExplorerApp`'s `menus` are. A `command` row runs a command the host
 * registers on the panel's engine, found with `usePanelApp(canvasId)`; while no
 * command is registered the row drops out.
 *
 * Right-click a node: **Note DUB…** sits after Collapse, named by the node's
 * label (`{label}`). Its run is logged on the right with the panel it came from.
 * The right panel registers no command, so its menu has no such row.
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Board, type BoardSpec } from '@invana/boards';
import { APP_PANELS, AppPanelsProvider, usePanelApp, type AppPanelKinds } from '@invana/canvas-ui/app-panels';
import { memoryExpandSource, type AppMenus } from '@invana/canvas-ui';
import type { CommandTarget, GraphData } from '@invana/graph';

import { airways, dublinAndHeathrow } from '../ExplorerApp/airways';

const meta: Meta = { title: 'canvas-ui/apps/AppPanels/HostMenus', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

const NOTE = 'story.note';

const SPEC: BoardSpec<AppPanelKinds> = {
  title: 'Airways',
  rows: [
    {
      fill: true,
      panels: [
        { id: 'left', kind: 'canvas', title: 'With the host row', flush: true, options: { dataRef: 'start', canvasId: 'left' } },
        { id: 'right', kind: 'canvas', title: 'No command registered', flush: true, options: { dataRef: 'start', canvasId: 'right' } },
      ],
    },
  ],
};

const MENUS: AppMenus = {
  node: [
    { type: 'divider', key: 'd-note', after: 'collapse' },
    { type: 'command', key: 'note', command: NOTE, label: 'Note {label}…', after: 'd-note' },
  ],
};

/** Registers the host's command on one panel's engine while it is mounted. */
function NoteCommand({ canvasId, say }: { canvasId: string; say: (line: string) => void }) {
  const canvas = usePanelApp(canvasId);
  useEffect(
    () =>
      canvas?.commands.register(NOTE, {
        label: 'Note',
        run: (_c, args) => {
          const target = (args as { target?: CommandTarget } | undefined)?.target;
          say(`${canvasId} · note ${target?.id ?? '?'} (${target?.type ?? ''})`);
        },
      }),
    [canvas, canvasId, say],
  );
  return null;
}

export const HostRowsOnABoard: Story = {
  render: function Render() {
    const graphs = useMemo<Record<string, GraphData>>(() => ({ start: dublinAndHeathrow() }), []);
    const resolveData = useCallback((ref: string) => graphs[ref], [graphs]);
    const expand = useMemo(() => memoryExpandSource(airways()), []);
    const [log, setLog] = useState<string[]>([]);
    const say = useCallback((line: string) => setLog((l) => [line, ...l].slice(0, 20)), []);
    return (
      <div className="bg-background text-foreground flex h-dvh">
        <div className="min-w-0 flex-1">
          <AppPanelsProvider resolveData={resolveData} expand={expand} menus={MENUS}>
            <NoteCommand canvasId="left" say={say} />
            <Board<AppPanelKinds> registry={APP_PANELS} spec={SPEC} />
          </AppPanelsProvider>
        </div>
        <ul className="text-muted-foreground w-72 shrink-0 space-y-1 overflow-auto border-l p-3 font-mono text-xs">
          {log.map((line, i) => (
            <li key={`${i}-${line}`}>{line}</li>
          ))}
        </ul>
      </div>
    );
  },
};
