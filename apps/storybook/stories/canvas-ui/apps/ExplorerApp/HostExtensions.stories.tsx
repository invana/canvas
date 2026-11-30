/**
 * **`<ExplorerApp>` extended by its host, never forked.** What a product adds,
 * each through a prop, logged on the right:
 *
 * | Prop | Here |
 * |---|---|
 * | `menus.node` | *Find related…* on a node's right-click menu — a host command, `host.findRelated`, that reads the node from `args.target` |
 * | `menus.canvas` | *Clear the log* on the board's menu — `host.clearLog` |
 * | `panels` · `panelComponents` | a *Versions* panel before Export, in Explore only: a `PanelSpec` naming `host.versions`, which the host registers |
 * | `panelOptions.changes.onSave` | a stand-in backend: a moment's wait, then saved |
 * | `onLayoutStart` · `onLayoutEnd` | each layout run, for the host's telemetry |
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useCallback, useMemo, useState } from 'react';
import type { Canvas } from '@invana/canvas';
import type { CommandTarget } from '@invana/graph';
import type { PanelSpec } from '@invana/canvas';
import { ExplorerApp, type AppMenus } from '@invana/canvas-ui';
import { EmptyState, Eyebrow, PanelBox } from '@invana/ui';
import { History } from 'lucide-react';
import { valjeanScenes } from './data';

const meta: Meta = { title: 'canvas-ui/apps/ExplorerApp/HostExtensions' };
export default meta;
type Story = StoryObj;

/** The host's panel names its component; the host registers that name. */
const VERSIONS: PanelSpec = { id: 'versions', component: 'host.versions', title: 'Versions', icon: 'versions', modes: ['explore'] };

const HOST_PANELS = {
  'host.versions': () => <EmptyState icon={<History />} title="No saved versions" description="A host's own panel, in the board's rail." />
};

/** The host's rows, each in its own group after the board's, naming the host's commands. */
const MENUS: AppMenus = {
  node: [{ type: 'divider', key: 'd-host' }, { type: 'command', key: 'related', command: 'host.findRelated', label: 'Find related…' }],
  canvas: [{ type: 'divider', key: 'd-host' }, { type: 'command', key: 'clear-log', command: 'host.clearLog', label: 'Clear the log' }]
};

export const HostExtensionsStory: Story = {
  name: 'HostExtensions',
  render: function Render() {
    const data = useMemo(valjeanScenes, []);
    const [log, setLog] = useState<string[]>([]);
    const say = useCallback((line: string) => setLog((l) => [line, ...l].slice(0, 14)), []);
    // The host's own commands — what its menu rows name.
    const onReady = useCallback(
      (canvas: Canvas | null) => {
        if (!canvas) return;
        canvas.commands.register('host.findRelated', {
          label: 'Find related…',
          run: (_c, args) => say(`find related to ${(args as { target?: CommandTarget } | undefined)?.target?.id ?? '—'}`)
        });
        canvas.commands.register('host.clearLog', { label: 'Clear the log', run: () => setLog([]) });
      },
      [say]
    );
    return (
      <div className="flex h-screen">
        <div className="min-w-0 flex-1">
          <ExplorerApp
            data={data}
            menus={MENUS}
            onReady={onReady}
            panelComponents={HOST_PANELS}
            panels={(rail) => {
              const at = rail.findIndex((p) => p.id === 'export');
              return [...rail.slice(0, at), VERSIONS, ...rail.slice(at)];
            }}
            panelOptions={{
              changes: {
                saveTarget: 'Saves to the stand-in backend',
                onSave: () => {
                  say('save sent');
                  return new Promise<void>((resolve) => setTimeout(resolve, 600));
                }
              }
            }}
            onLayoutStart={(run) => say(`layout started · ${run.nodeCount} nodes`)}
            onLayoutEnd={(run) => say(`layout ${run.reason}`)}
          />
        </div>
        <PanelBox title="Host log" className="w-72 shrink-0">
          {log.length ? log.map((line, i) => <Eyebrow key={`${i}-${line}`}>{line}</Eyebrow>) : <Eyebrow>nothing yet</Eyebrow>}
        </PanelBox>
      </div>
    );
  }
};
