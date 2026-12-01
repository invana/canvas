/**
 * **Expand on a board** — an Explorer `canvas` panel expands through the
 * provider: `AppPanelsProvider`'s `expand` is the host's `ExpandSource`, asked
 * with each panel's `canvasId`. Board panels only get their JSON options, so the
 * seam travels through the provider, like `resolveData`.
 *
 * Right-click a node in either panel: Expand · out · in · along ▸ · Collapse.
 * The log on the right is every call the panels made, with its `canvasId`.
 *
 * The host names what the menus show: `typeName` reads `airport` as "Airport"
 * ("Hide every Airport"), and the source's `name` reads `ROUTE` as "route".
 */

import { useCallback, useMemo, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Board, type BoardSpec } from '@invana/boards';
import { APP_PANELS, AppPanelsProvider, type AppPanelKinds, type ExpandSource } from '@invana/canvas-ui/app-panels';
import { memoryExpandSource } from '@invana/canvas-ui';
import type { GraphData } from '@invana/graph';

import { airways, dublinAndHeathrow } from '../ExplorerApp/airways';

const meta: Meta = { title: 'canvas-ui/apps/AppPanels/Expand', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

const SPEC: BoardSpec<AppPanelKinds> = {
  title: 'Airways',
  rows: [
    {
      fill: true,
      panels: [
        { id: 'left', kind: 'canvas', title: 'Dublin', flush: true, options: { dataRef: 'start', canvasId: 'left' } },
        { id: 'right', kind: 'canvas', title: 'Dublin again', flush: true, options: { dataRef: 'start', canvasId: 'right', density: 'on' } },
      ],
    },
  ],
};

export const ExpandOnABoard: Story = {
  render: function Render() {
    const graphs = useMemo<Record<string, GraphData>>(() => ({ start: dublinAndHeathrow() }), []);
    const resolveData = useCallback((ref: string) => graphs[ref], [graphs]);
    const [log, setLog] = useState<string[]>([]);
    // The host's source, logging what each panel asks.
    const expand = useMemo<ExpandSource>(() => {
      const inner = memoryExpandSource(airways(), { delayMs: 300 });
      const say = (line: string) => setLog((l) => [line, ...l].slice(0, 20));
      return {
        options: (canvasId, nodeId) => {
          say(`${canvasId} · options ${nodeId}`);
          return inner.options(canvasId, nodeId);
        },
        name: (via) => via.toLowerCase(),
        neighbours: (req) => {
          say(`${req.canvasId} · neighbours ${req.nodeId} ${req.direction}${req.via ? ` ${req.via}` : ''} after ${req.after}`);
          return inner.neighbours(req);
        },
      };
    }, []);
    const typeName = useCallback((type: string) => type.charAt(0).toUpperCase() + type.slice(1), []);
    return (
      <div className="bg-background text-foreground flex h-dvh">
        <div className="min-w-0 flex-1">
          <AppPanelsProvider resolveData={resolveData} expand={expand} typeName={typeName}>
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
