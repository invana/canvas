/**
 * **App panels — the rail and its one floating panel.** The shell draws
 * a vertical rail top-right (`app.panel` toggles, one per `PanelSpec`) and floats
 * the open panel just left of it on the kit's `FloatingPanel` — title · count ·
 * its own actions · ✕. One panel at a time: opening another replaces it, its
 * icon or ✕ closes it. Each panel names a body in the panel catalog and hands it `options`.
 *
 * | Panel | Content | Actions in its bar | Modes |
 * |---|---|---|---|
 * | Legend | `LegendViewPanel` — click a type to hide it | — | every |
 * | Styling | `StylingViewPanel` | *Size by connections* | every |
 * | Canvas history | `HistoryViewPanel` | undo · redo | every |
 * | Element | `ElementViewPanel` | — | Edit |
 * | Export | `ExportViewPanel` — Image or Data | — | every, after a line |
 *
 * Switch the mode from the row to see Element join the rail in Edit. ⌘K lists
 * *Panel* too — the rail is a command, not a private toggle.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo, useState } from 'react';
import type { AppSpec } from '@invana/canvas-ui';
import type { CanvasConfig } from '@invana/canvas';
import { AppModes, ClickInspectBehaviour, Toolbar, NodeCentralityBehaviour, type AppModeSpec } from '@invana/canvas-react';
import {
  CommandPalette,
  GraphCanvasApp,
  HISTORY_TOOLBAR_ITEMS,
  type TypeStylingPatch
} from '@invana/canvas-ui';
import { twitterActivity } from '@invana/graph-datasets';

const meta: Meta = { title: 'canvas-ui/apps/ExplorerApp/Panels' };
export default meta;
type Story = StoryObj;

const MODES: AppModeSpec[] = [
  { id: 'explore', label: 'Explore', icon: 'compass', description: 'Look, ask and expand' },
  { id: 'edit', label: 'Edit', icon: 'pencil', description: 'Add, change and delete data' }
];

const CONFIG: CanvasConfig = { layoutPreset: { id: 'network' } };

export const PanelsStory: Story = {
  name: 'AppPanels',
  render: () => {
    const data = useMemo(() => twitterActivity, []);
    const [styling, setStyling] = useState<TypeStylingPatch>({});

    const app = useMemo<AppSpec>(
      () => ({
        layout: 'floating',
        defaultPanel: 'legend',
        panels: [
          { id: 'legend', component: 'legend', title: 'Legend', icon: 'legend' },
          {
            id: 'styling',
            component: 'styling',
            title: 'Styling',
            icon: 'palette',
            actions: [{ type: 'toggle', command: 'behaviour.toggle', args: { id: 'size-by-connections' }, icon: 'size-by-connections', label: 'Size by connections' }],
            options: { value: styling, onChange: setStyling }
          },
          { id: 'history', component: 'history', title: 'Canvas history', icon: 'history', actions: [...HISTORY_TOOLBAR_ITEMS], options: { showUndoRedo: false } },
          { id: 'element', component: 'element', title: 'Element', icon: 'properties', modes: ['edit'], options: { editable: true } },
          { id: 'export', component: 'export', title: 'Export', icon: 'download', separatorBefore: true, options: { filename: 'twitter' } }
        ]
      }),
      [styling]
    );

    return (
      <GraphCanvasApp data={data} config={CONFIG} app={app} header={{ title: 'App panels' }}>
        <AppModes modes={MODES} />
        <NodeCentralityBehaviour id="size-by-connections" enabled={false} />
        {/* What the Element panel reads: the clicked element. */}
        <ClickInspectBehaviour id="click-inspect" targetLayerId="graph" />
        <Toolbar id="row" region="top-left" offset={12} surface="hairline" items={[{ type: 'widget', widget: 'app-mode' }]} />
        <CommandPalette />
      </GraphCanvasApp>
    );
  }
};
