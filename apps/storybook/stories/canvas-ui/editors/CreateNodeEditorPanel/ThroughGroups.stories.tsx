/**
 * `<CreateNodeEditorPanel>` from `@invana/canvas-ui` — the schema-driven form
 * for a `CreateNodeBehaviour`'s options, docked into a `<GraphCanvasApp>`'s
 * `right` region over a board of group frames. *Place inside groups*
 * (`throughGroups`) decides whether a click inside a frame places a node in it
 * or is taken by the frame. **Apply** writes the options live.
 *
 * | Field | Option |
 * |---|---|
 * | Place inside groups | `throughGroups` (default off) |
 * | Modes | `modes` |
 *
 * `config` turns the app bundle's `click-select` off (it claims the same
 * `pointer+click` gesture) and `create-node` on — the app applies `config` to
 * the instance, so `enabled` must be in it.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import type { CanvasConfig } from '@invana/canvas';
import { CreateNodeBehaviour } from '@invana/canvas-react';
import { CreateNodeEditorPanel, createNodeFormToOptions, createNodeOptionsToForm, GraphCanvasApp } from '@invana/canvas-ui';
import type { GraphData } from '@invana/graph';

const meta: Meta = { title: 'canvas-ui/editors/CreateNodeEditorPanel/ThroughGroups' };
export default meta;
type Story = StoryObj;

export const ThroughGroupsStory: Story = {
  name: 'ThroughGroups',
  render: function Render() {
    const options = useMemo(() => ({ throughGroups: true }), []);
    const config = useMemo(
      () =>
        ({
          layers: {
            graph: {
              node: { style: { shape: { kind: 'rect', width: 110, height: 44, cornerRadius: 8 }, labelPlacement: 'center' } },
            },
          },
          // Click-select shares the click gesture with create-node; the app bundle enables it, so turn it off here.
          behaviours: { 'click-select': { enabled: false }, 'create-node': { enabled: true, ...options } },
        }) as unknown as CanvasConfig,
      [options],
    );
    const data = useMemo(
      () =>
        ({
          nodes: [
            { id: 'sales', type: 'frame', position: { x: 0, y: 0 }, style: { labelText: 'Sales', bgStrokeWidth: 1, group: { autoFit: true, padding: 40 } } },
            { id: 'order', type: 'card', parentId: 'sales', position: { x: -70, y: 0 }, style: { labelText: 'Order' } },
            { id: 'invoice', type: 'card', parentId: 'sales', position: { x: 70, y: 0 }, style: { labelText: 'Invoice' } },
          ],
          edges: [],
        }) as unknown as GraphData,
      [],
    );
    return (
      <GraphCanvasApp
        data={data}
        config={config}
        header={{ title: 'Create Node Editor — place inside groups' }}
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
        <CreateNodeBehaviour id="create-node" targetLayerId="graph" throughGroups />
      </GraphCanvasApp>
    );
  },
};
