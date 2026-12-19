/**
 * `<CreateNodeEditorPanel>` — *Place on node types* (`throughTypes`): the
 * comma-separated node types that stand for a frame. *Empty* is a frame drawn
 * as an ordinary sized node (`frame.empty`, an empty model); listed, a click
 * on it places a node there instead of being taken by it. Clear the field and
 * **Apply** to see *Empty* take the click again.
 *
 * | Field | Option |
 * |---|---|
 * | Place inside groups | `throughGroups` |
 * | Place on node types | `throughTypes` (`frame.empty` here; default none) |
 * | Modes | `modes` |
 *
 * `config` turns the app bundle's `click-select` off (it claims the same
 * `pointer+click` gesture) and `create-node` on.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import type { CanvasConfig } from '@invana/canvas';
import { CreateNodeBehaviour } from '@invana/canvas-react';
import { CreateNodeEditorPanel, createNodeFormToOptions, createNodeOptionsToForm, GraphCanvasApp } from '@invana/canvas-ui';
import type { GraphData } from '@invana/graph';

const meta: Meta = { title: 'canvas-ui/editors/CreateNodeEditorPanel/ThroughTypes' };
export default meta;
type Story = StoryObj;

export const ThroughTypesStory: Story = {
  name: 'ThroughTypes',
  render: function Render() {
    const options = useMemo(() => ({ throughGroups: true, throughTypes: ['frame.empty'] }), []);
    const config = useMemo(
      () =>
        ({
          layers: {
            graph: {
              node: { style: { shape: { kind: 'rect', width: 110, height: 44, cornerRadius: 8 }, labelPlacement: 'center' } },
            },
          },
          behaviours: { 'click-select': { enabled: false }, 'create-node': { enabled: true, ...options } },
        }) as unknown as CanvasConfig,
      [options],
    );
    const data = useMemo(
      () =>
        ({
          nodes: [
            { id: 'sales', type: 'frame', position: { x: 0, y: 0 }, style: { labelText: 'Sales', bgStrokeWidth: 1, group: { autoFit: true, padding: 40 } } },
            { id: 'order', type: 'card', parentId: 'sales', position: { x: 0, y: 0 }, style: { labelText: 'Order' } },
            {
              id: 'empty',
              type: 'frame.empty',
              position: { x: 300, y: 0 },
              style: { shape: { kind: 'rect', width: 220, height: 130, cornerRadius: 8 }, bgAlpha: 0.3, bgStrokeWidth: 1, bgStrokeDashArray: [6, 4], labelText: 'Empty', labelPlacement: 'inside-top-left' },
            },
          ],
          edges: [],
        }) as unknown as GraphData,
      [],
    );
    return (
      <GraphCanvasApp
        data={data}
        config={config}
        header={{ title: 'Create Node Editor — place on node types' }}
        right={{
          content: (ctx) => (
            <CreateNodeEditorPanel
              defaults={createNodeOptionsToForm(options)}
              onSubmit={(values) => ctx.canvas?.update({ behaviours: { 'create-node': { ...createNodeFormToOptions(values) } } })}
            />
          ),
          defaultSize: 28,
        }}
      >
        <CreateNodeBehaviour id="create-node" targetLayerId="graph" throughGroups throughTypes={options.throughTypes} />
      </GraphCanvasApp>
    );
  },
};
