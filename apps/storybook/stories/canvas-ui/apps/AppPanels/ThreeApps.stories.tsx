/**
 * **Each app as a board panel.** One kit `Board`, three `canvas` panels, each
 * naming its app with `app`: `explorer` (the default), `modeller`,
 * `visualiser`. Each panel resolves its graph by `dataRef` and registers its
 * engine under its own `canvasId`.
 */

import { useCallback, useMemo } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { Board, type BoardSpec } from '@invana/boards';
import { APP_PANELS, AppPanelsProvider, type AppPanelKinds } from '@invana/canvas-ui/app-panels';
import type { GraphData } from '@invana/graph';

import { valjeanScenes } from '../ExplorerApp/data';
import { airwaysSchema } from '../ModellerApp/data';
import { projectPlan } from '../VisualiserApp/data';

const meta: Meta = { title: 'canvas-ui/apps/AppPanels/ThreeApps', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

const SPEC: BoardSpec<AppPanelKinds> = {
  title: 'Three apps on one board',
  rows: [
    {
      fill: true,
      panels: [
        { id: 'explore', kind: 'canvas', title: 'Explorer', flush: true, options: { dataRef: 'scenes', canvasId: 'explore' } },
        { id: 'model', kind: 'canvas', title: 'Modeller', flush: true, options: { app: 'modeller', dataRef: 'schema', canvasId: 'model' } },
        { id: 'plan', kind: 'canvas', title: 'Visualiser', flush: true, options: { app: 'visualiser', dataRef: 'plan', canvasId: 'plan' } },
      ],
    },
  ],
};

function ThreeAppsBoard() {
  const graphs = useMemo<Record<string, GraphData>>(
    () => ({ scenes: valjeanScenes(), schema: airwaysSchema(), plan: projectPlan() }),
    [],
  );
  const resolveData = useCallback((ref: string) => graphs[ref], [graphs]);
  return (
    <div className="bg-background text-foreground h-dvh w-dvw">
      <AppPanelsProvider resolveData={resolveData}>
        <Board<AppPanelKinds> registry={APP_PANELS} spec={SPEC} />
      </AppPanelsProvider>
    </div>
  );
}

export const ThreeApps: Story = { render: () => <ThreeAppsBoard /> };
