/**
 * `<LanesLayerEditorPanel>` from `@invana/canvas-ui` — the schema-driven form
 * for a `LanesLayer`'s options, docked into a `<GraphCanvasApp>`'s `right`
 * region. Edit the lanes (one `key: Title` per line), the padding or the
 * colours and **Apply**: the bands behind the graph repaint in place.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { LanesLayer } from '@invana/canvas-react';
import { ElkLayout } from '@invana/canvas-react/elk';
import { GraphCanvasApp, LanesLayerEditorPanel, lanesLayerFormToOptions, lanesLayerOptionsToForm } from '@invana/canvas-ui';
import type { GraphData, LanesLayer as Lanes } from '@invana/graph';
import { accessMap, accessMapLanes, accessMapSettings } from '@invana/graph-datasets/usecase-demos';

const meta: Meta = { title: 'canvas-ui/editors/LanesLayerEditorPanel' };
export default meta;
type Story = StoryObj;

export const LanesLayerEditorStory: Story = {
  name: 'LanesLayerEditorPanel',
  render: () => (
    <GraphCanvasApp
      data={accessMap as unknown as GraphData}
      config={accessMapSettings}
      header={{ title: 'Lanes Layer Editor' }}
      right={{
        content: (ctx) => (
          <LanesLayerEditorPanel
            defaults={lanesLayerOptionsToForm({ laneBy: 'data.lane', lanes: accessMapLanes, padding: 32, headerHeight: 36, emptyWidth: 160, fillAlpha: 0.05 })}
            onSubmit={(values) => ctx.canvas?.layers.get<Lanes>('lanes')?.setOptions(lanesLayerFormToOptions(values))}
          />
        ),
        defaultSize: 28,
      }}
    >
      <ElkLayout id="elk" targetLayerId="graph" fitPadding={null} />
      <LanesLayer laneBy="data.lane" lanes={accessMapLanes} />
    </GraphCanvasApp>
  ),
};
