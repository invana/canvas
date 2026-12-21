import { BackgroundLayer, CanvasThemeSync, DragPanBehaviour, GraphCanvas, GraphLayer, ThemeBehaviour, WheelZoomBehaviour } from '@invana/canvas-react';
import type { CanvasConfig } from '@invana/canvas';
import type { GraphData } from '@invana/graph';
import type { Meta, StoryObj } from '@storybook/react-vite';

/**
 * **A simple node dashes its border from its record** (`strokeDashLookup`).
 * The styling template binds the dash to `data.hidden`:
 *
 * | Node | `data.hidden` | Border |
 * |---|---|---|
 * | Source | `true` | dashed `[4, 4]` |
 * | airport | — | solid (the control) |
 * | City | `false` | solid (the control) |
 */
const meta: Meta = { title: 'graph/Nodes/DashedByData' };
export default meta;
type Story = StoryObj;

const CONFIG = {
  fitOnLoad: true,
  layers: {
    graph: {
      nodeStructureTemplates: {
        dot: { name: 'dot', kind: 'simple', shape: { kind: 'circle', radius: 28 }, slots: { label: true } }
      },
      nodeStylingTemplates: {
        dot: {
          name: 'dot',
          fillRole: 'surface',
          strokeRole: 'muted',
          strokeWidth: 2,
          strokeDashLookup: { bind: 'data.hidden', map: { true: [4, 4] } },
          label: { placement: 'bottom', offsetY: 6, fontSize: 13, fontWeight: 700, colorRole: 'heading' }
        }
      },
      nodeTypes: { type: { structure: 'dot', styling: 'dot', bindings: { label: 'data.label' } } }
    }
  }
} as unknown as CanvasConfig;

const DATA = {
  nodes: [
    { id: 'source', type: 'type', data: { label: 'Source', hidden: true }, position: { x: 0, y: 0 } },
    { id: 'airport', type: 'type', data: { label: 'airport' }, position: { x: 160, y: 0 } },
    { id: 'city', type: 'type', data: { label: 'City', hidden: false }, position: { x: 320, y: 0 } }
  ],
  edges: []
} as unknown as GraphData;

export const DashedByData: Story = {
  render: () => (
    <div className="h-dvh w-full">
      <GraphCanvas autoResize config={CONFIG}>
        <BackgroundLayer id="bg" type="pattern" patternType="dots" />
        <ThemeBehaviour id="theme" mode="document" />
        <CanvasThemeSync />
        <GraphLayer id="graph" data={DATA} />
        <DragPanBehaviour id="pan" />
        <WheelZoomBehaviour id="wheel" />
      </GraphCanvas>
    </div>
  )
};
