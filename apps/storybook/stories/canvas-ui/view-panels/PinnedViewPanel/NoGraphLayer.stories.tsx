/**
 * **`PinnedViewPanel` with no graph layer.** `layerId` names a layer the canvas
 * does not have (`people`), so the panel says "No graph here — Pinned nodes
 * need a graph layer" instead of listing anything. The board itself is drawn
 * as usual on its `graph` layer.
 *
 * See `docs/rfcs/fix/2026-12-21-the-pinned-panel-crashes-before-its-canvas-is-ready.md`.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import type { CanvasConfig } from '@invana/canvas';
import type { GraphCanvas } from '@invana/graph';
import { GraphCanvasApp, PinnedViewPanel } from '@invana/canvas-ui';
import { lesMiserables } from '@invana/graph-datasets';
import { PanelContent } from '@invana/ui';

const meta: Meta = { title: 'canvas-ui/view-panels/PinnedViewPanel/NoGraphLayer' };
export default meta;
type Story = StoryObj;

const CONFIG: CanvasConfig = { layoutPreset: { id: 'network' } };

export const NoGraphLayerStory: Story = {
  name: 'NoGraphLayer',
  render: function Render() {
    const data = useMemo(() => lesMiserables, []);
    return (
      <GraphCanvasApp
        data={data}
        config={CONFIG}
        header={{ title: 'PinnedViewPanel · NoGraphLayer' }}
        right={{
          content: (ctx) => (
            <PanelContent titleText="Pinned">
              <PinnedViewPanel canvas={ctx.canvas as GraphCanvas | null} layerId="people" className="p-2" />
            </PanelContent>
          ),
          defaultSize: '320px',
        }}
      />
    );
  },
};
