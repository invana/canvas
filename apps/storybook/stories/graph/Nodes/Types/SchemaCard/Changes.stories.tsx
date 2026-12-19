import { BackgroundLayer, CanvasThemeSync, DragPanBehaviour, GraphCanvas, GraphLayer, ThemeBehaviour, WheelZoomBehaviour } from '@invana/canvas-react';
import type { CanvasConfig } from '@invana/canvas';
import { schemaCardStructure, type GraphData, type SchemaTypeData } from '@invana/graph';
import type { Meta, StoryObj } from '@storybook/react-vite';

/**
 * **A schema card marks what the draft does to its type.** The host passes
 * `data.change` on the type's record; the card draws it with no option:
 *
 * | Card | `data.change` | Border | Chip |
 * |---|---|---|---|
 * | airport | `changed` | amber, solid | `changed` |
 * | Terminal | `added` | green, dashed | `added` |
 * | country | — | its hue (the control) | none |
 *
 * The name stops short of the chip when there is one.
 */
const meta: Meta = { title: 'graph/Nodes/Types/SchemaCard/Changes' };
export default meta;
type Story = StoryObj;

const AIRPORT: SchemaTypeData = {
  label: 'airport',
  description: 'An airport, keyed by its IATA code.',
  icon: 'lucide/hexagon',
  frame: 'AirRoutes',
  hue: 1,
  properties: [
    { name: 'code', type: 'string', identity: true },
    { name: 'name', type: 'string' },
    { name: 'city', type: 'string' },
    { name: 'location', type: 'point' },
    { name: 'opened', type: 'date' },
    { name: 'icao', type: 'string' },
    { name: 'runways', type: 'integer' },
    { name: 'elevation', type: 'float' },
    { name: 'international', type: 'boolean' },
    { name: 'size', type: 'enum' }
  ]
};
const COUNTRY: SchemaTypeData = {
  label: 'country',
  description: 'A country an airport sits in.',
  icon: 'lucide/hexagon',
  frame: 'AirRoutes',
  hue: 1,
  properties: [
    { name: 'code', type: 'string', identity: true },
    { name: 'name', type: 'string' },
    { name: 'population', type: 'integer' }
  ]
};

const CONFIG = {
  fitOnLoad: true,
  layers: {
    graph: {
      nodeStructureTemplates: {
        'schema:airport': schemaCardStructure('schema:airport', AIRPORT, { subtitle: '{data.frame}', maxRows: 5 }),
        'schema:country': schemaCardStructure('schema:country', COUNTRY, { subtitle: '{data.frame}', maxRows: 5 })
      },
      nodeTypes: {
        airport: { structure: 'schema:airport', styling: 'label', bindings: {} },
        country: { structure: 'schema:country', styling: 'label', bindings: {} }
      },
      nodeStylingTemplates: { label: { name: 'label' } }
    }
  }
} as unknown as CanvasConfig;

const DATA = {
  nodes: [
    { id: 'airport', type: 'airport', data: { ...AIRPORT, change: 'changed' }, position: { x: 0, y: 0 } },
    { id: 'terminal', type: 'country', data: { ...COUNTRY, label: 'Terminal', description: 'A terminal at an airport. New in v2.', change: 'added' }, position: { x: 340, y: 0 } },
    { id: 'country', type: 'country', data: COUNTRY, position: { x: 680, y: 0 } }
  ],
  edges: []
} as unknown as GraphData;

export const Changes: Story = {
  render: () => (
    <div className="h-dvh w-full">
      <GraphCanvas autoResize config={CONFIG}>
        <BackgroundLayer id="bg" type="pattern" patternType="dots" />
        <ThemeBehaviour id="theme" mode="document" />
        <CanvasThemeSync />
        <GraphLayer id="graph" data={DATA} node={{ style: { labelText: '' } }} />
        <DragPanBehaviour id="pan" />
        <WheelZoomBehaviour id="wheel" />
      </GraphCanvas>
    </div>
  )
};
