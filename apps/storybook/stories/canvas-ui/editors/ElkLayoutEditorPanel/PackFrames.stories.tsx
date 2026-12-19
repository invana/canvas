/**
 * `<ElkLayoutEditorPanel>` from `@invana/canvas-ui` — the schema-driven form
 * for an `ElkLayout`'s options, docked into a `<GraphCanvasApp>`'s `right`
 * region, here on a board of group frames. Under **Groups**, *Pack frames in a
 * block* (`packGroups`, `layered` only) and, while it is on, the block's
 * aspect ratio and the gap between frames. **Apply** writes the options and
 * re-runs the layout.
 *
 * | Field | Option |
 * |---|---|
 * | Pack frames in a block | `packGroups` |
 * | Block aspect ratio | `packAspectRatio` (default 1.6) |
 * | Gap between frames | `packSpacing` (default the node spacing) |
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import type { CanvasConfig } from '@invana/canvas';
import { ElkLayout } from '@invana/canvas-react/elk';
import { ElkLayoutEditorPanel, elkLayoutFormToOptions, elkLayoutOptionsToForm, GraphCanvasApp } from '@invana/canvas-ui';
import type { GraphData } from '@invana/graph';

const meta: Meta = { title: 'canvas-ui/editors/ElkLayoutEditorPanel/PackFrames' };
export default meta;
type Story = StoryObj;

const ELK = { algorithm: 'layered', direction: 'RIGHT', nodeSpacing: 40, layerSpacing: 80, defaultNodeSize: { width: 140, height: 56 }, packGroups: true, packAspectRatio: 1.6 } as const;

const CONFIG = {
  activeLayout: 'elk',
  layers: {
    graph: {
      nodeStructureTemplates: {
        frame: { name: 'frame', kind: 'simple', shape: { kind: 'tabbed-rect', width: 200, height: 90, tabHeight: 28, cornerRadius: 10, tabCornerRadius: 6 }, slots: { label: true } },
        card: { name: 'card', kind: 'simple', shape: { kind: 'rect', width: 140, height: 56, cornerRadius: 8 }, slots: { label: true } }
      },
      nodeStylingTemplates: {
        frame: {
          name: 'frame',
          fillRole: 'muted',
          fillAlpha: 0.1,
          strokeRole: 'stroke',
          strokeWidth: 1.5,
          group: { autoFit: true, padding: 24, headerHeight: 28, showToggle: false },
          label: { fontSize: 12, fontWeight: 700, colorRole: 'heading', placement: 'inside-center' }
        },
        card: { name: 'card', fillRole: 'cardBg', strokeRole: 'stroke', label: { fontSize: 12, colorRole: 'foreground', placement: 'inside-center' } }
      },
      nodeTypes: {
        frame: { structure: 'frame', styling: 'frame', bindings: { label: 'data.name' } },
        card: { structure: 'card', styling: 'card', bindings: { label: 'data.name' } }
      }
    }
  },
  layouts: { elk: ELK }
} as unknown as CanvasConfig;

const DATA = {
  nodes: [
    { id: 'Sales', type: 'frame', data: { name: 'Sales' } },
    { id: 'order', type: 'card', parentId: 'Sales', data: { name: 'Order' } },
    { id: 'line', type: 'card', parentId: 'Sales', data: { name: 'Order line' } },
    { id: 'Stock', type: 'frame', data: { name: 'Stock' } },
    { id: 'product', type: 'card', parentId: 'Stock', data: { name: 'Product' } },
    { id: 'warehouse', type: 'card', parentId: 'Stock', data: { name: 'Warehouse' } },
    { id: 'People', type: 'frame', data: { name: 'People' } },
    { id: 'customer', type: 'card', parentId: 'People', data: { name: 'Customer' } },
    { id: 'address', type: 'card', parentId: 'People', data: { name: 'Address' } },
    { id: 'Billing', type: 'frame', data: { name: 'Billing' } },
    { id: 'invoice', type: 'card', parentId: 'Billing', data: { name: 'Invoice' } },
    { id: 'payment', type: 'card', parentId: 'Billing', data: { name: 'Payment' } }
  ],
  edges: [
    { id: 'has-line', source: 'order', target: 'line' },
    { id: 'stored-in', source: 'product', target: 'warehouse' },
    { id: 'lives-at', source: 'customer', target: 'address' },
    { id: 'paid-by', source: 'invoice', target: 'payment' },
    { id: 'of-product', source: 'line', target: 'product' },
    { id: 'placed-by', source: 'order', target: 'customer' },
    { id: 'billed-as', source: 'order', target: 'invoice' }
  ]
} as unknown as GraphData;

export const PackFramesStory: Story = {
  name: 'PackFrames',
  render: function Render() {
    const data = useMemo(() => DATA, []);
    return (
      <GraphCanvasApp
        data={data}
        config={CONFIG}
        header={{ title: 'ELK Layout Editor — packed frames' }}
        right={{
          content: (ctx) => (
            <ElkLayoutEditorPanel
              defaults={elkLayoutOptionsToForm(ELK)}
              onSubmit={(values) => {
                ctx.canvas?.update({ layouts: { elk: { ...elkLayoutFormToOptions(values) } } });
                void ctx.canvas?.runLayout('elk', { fitCamera: { padding: 60 } });
              }}
            />
          ),
          defaultSize: 28
        }}
      >
        <ElkLayout id="elk" targetLayerId="graph" fitPadding={60} />
      </GraphCanvasApp>
    );
  }
};
