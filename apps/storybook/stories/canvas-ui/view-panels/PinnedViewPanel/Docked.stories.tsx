/**
 * **`PinnedViewPanel`, docked.** The panel in a `GraphCanvasApp` `right`
 * region, which renders before the engine is ready and so hands the panel
 * `canvas: null` first. The panel shows "No graph here" for that moment, then
 * the pinned nodes — Valjean, Javert and Cosette — with *Show all pinned* and
 * *Only pinned*.
 *
 * See `docs/rfcs/fix/2026-12-21-the-pinned-panel-crashes-before-its-canvas-is-ready.md`.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useCallback, useMemo } from 'react';
import type { CanvasConfig } from '@invana/canvas';
import type { GraphCanvas } from '@invana/graph';
import { GraphCanvasApp, PinnedViewPanel } from '@invana/canvas-ui';
import { lesMiserables } from '@invana/graph-datasets';
import { PanelContent } from '@invana/ui';

const meta: Meta = { title: 'canvas-ui/view-panels/PinnedViewPanel/Docked' };
export default meta;
type Story = StoryObj;

const CONFIG: CanvasConfig = { layoutPreset: { id: 'network' } };

export const DockedStory: Story = {
  name: 'Docked',
  render: function Render() {
    const data = useMemo(() => lesMiserables, []);
    const onReady = useCallback((canvas: GraphCanvas | null) => {
      canvas?.store.actions.pinned.pin('graph', ['Valjean', 'Javert', 'Cosette']);
    }, []);
    return (
      <GraphCanvasApp
        data={data}
        config={CONFIG}
        onReady={onReady}
        header={{ title: 'PinnedViewPanel · Docked' }}
        right={{
          content: (ctx) => (
            <PanelContent titleText="Pinned">
              <PinnedViewPanel canvas={ctx.canvas as GraphCanvas | null} className="p-2" />
            </PanelContent>
          ),
          defaultSize: '320px',
        }}
      />
    );
  },
};
