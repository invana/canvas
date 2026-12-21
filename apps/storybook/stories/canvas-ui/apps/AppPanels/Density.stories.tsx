/**
 * **Board density** — how much chrome an Explorer on a board draws.
 *
 * | Density | Draws | Reached by |
 * |---|---|---|
 * | `quiet` (default) | the graph and a Legend chip; Controls and Maximise in the panel's strip | the panel at rest |
 * | `hover` | the same, and a small dock (zoom · fit · show all pinned) while the pointer is over the panel | `density: 'hover'` |
 * | `on` | one condensed row and the icon rail; no minimap or presenter | `density: 'on'`, or the Controls button |
 * | `full` | the app's whole layout over the board, on the same engine, so the board's story keeps driving it | Maximise; Esc returns |
 *
 * A panel 480px wide or less stays quiet, and its Controls opens the full view.
 * A click on a node opens its Element card at the node in every density — quiet
 * has no rail, so it is the only way to read a node there — and nothing while the
 * panel is narrow.
 * `panels` names the rail's panels, in order; a panel the board draws beside the
 * canvas is left off the list.
 *
 * Each toolbar item names the lowest density it shows in (`density`, default
 * `'on'`) — one catalog, every density.
 */

import { useCallback, useMemo } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Board, type BoardSpec } from '@invana/boards';
import { APP_PANELS, AppPanelsProvider, type AppCanvasPanelOptions, type AppPanelKinds } from '@invana/canvas-ui/app-panels';
import type { GraphData } from '@invana/graph';

import { valjeanScenes } from '../ExplorerApp/data';

const meta: Meta = { title: 'canvas-ui/apps/AppPanels/Density', parameters: { layout: 'fullscreen' } };
export default meta;
type Story = StoryObj;

/** One Explorer panel on a board, `width` px wide (the page's width when omitted). */
function DensityBoard({ options, width }: { options: Partial<AppCanvasPanelOptions>; width?: number }) {
  const spec = useMemo<BoardSpec<AppPanelKinds>>(
    () => ({
      title: 'Les Misérables',
      rows: [{ fill: true, panels: [{ id: 'graph', kind: 'canvas', title: 'Scenes', flush: true, options: { dataRef: 'scenes', ...options } }] }],
    }),
    [options],
  );
  const graphs = useMemo<Record<string, GraphData>>(() => ({ scenes: valjeanScenes() }), []);
  const resolveData = useCallback((ref: string) => graphs[ref], [graphs]);
  return (
    <div className="bg-background text-foreground h-dvh" style={{ width: width ?? '100dvw' }}>
      <AppPanelsProvider resolveData={resolveData}>
        <Board<AppPanelKinds> registry={APP_PANELS} spec={spec} />
      </AppPanelsProvider>
    </div>
  );
}

/** The default: the graph and its Legend chip. Controls and Maximise sit in the panel's strip. */
export const Quiet: Story = { render: () => <DensityBoard options={{}} /> };

/** Move the pointer over the panel: zoom, fit and show all pinned appear in a dock. */
export const Hover: Story = { render: () => <DensityBoard options={{ density: 'hover' }} /> };

/** Controls on: the condensed row and the icon rail — no minimap, no presenter. */
export const ControlsOn: Story = { render: () => <DensityBoard options={{ density: 'on' }} /> };

/** Maximised: the full floating layout over the board, minimap and presenter included. Esc returns. */
export const Maximise: Story = {
  render: () => <DensityBoard options={{}} />,
  play: async ({ canvasElement }) => {
    canvasElement.querySelector<HTMLButtonElement>('button[aria-label="Maximise"]')?.click();
  },
};

/** A panel 440px wide stays quiet; Controls opens the full view instead of the rail. */
export const Narrow: Story = { render: () => <DensityBoard options={{}} width={440} /> };

/** `panels: [...]` — the rail lists only these, in this order. */
export const PanelsOption: Story = {
  render: () => <DensityBoard options={{ density: 'on', panels: ['styling', 'legend', 'pinned'] }} />,
};
