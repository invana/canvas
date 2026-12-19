import { BackgroundLayer, CanvasThemeSync, DragPanBehaviour, GraphCanvas, GraphLayer, ThemeBehaviour, WheelZoomBehaviour } from '@invana/canvas-react';
import type { CanvasConfig } from '@invana/canvas';
import { schemaCardStructure, type GraphData, type SchemaTypeData } from '@invana/graph';
import type { Meta, StoryObj } from '@storybook/react-vite';

/**
 * **`schemaCardStructure(…, { maxRows })` — a long type stays a card.** Past
 * `maxRows` the card draws its first rows and a muted `+ n more properties`
 * row; at or under it, a `n properties` row. Without `maxRows` every property
 * has a row and there is no count row (the control, right).
 *
 * | Card | Properties | `maxRows` | Last row |
 * |---|---|---|---|
 * | airport | 10 | 5 | `+ 5 more properties` |
 * | country | 3 | 5 | `3 properties` |
 * | airport (all rows) | 10 | — | `opened`, no count |
 */
const meta: Meta = { title: 'graph/Nodes/Types/SchemaCard/MaxRows' };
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
        'schema:country': schemaCardStructure('schema:country', COUNTRY, { subtitle: '{data.frame}', maxRows: 5 }),
        'schema:airport-all': schemaCardStructure('schema:airport-all', AIRPORT, { subtitle: '{data.frame}' })
      },
      nodeTypes: {
        airport: { structure: 'schema:airport', styling: 'label', bindings: {} },
        country: { structure: 'schema:country', styling: 'label', bindings: {} },
        'airport-all': { structure: 'schema:airport-all', styling: 'label', bindings: {} }
      },
      nodeStylingTemplates: { label: { name: 'label' } }
    }
  }
} as unknown as CanvasConfig;

const DATA = {
  nodes: [
    { id: 'airport', type: 'airport', data: AIRPORT, position: { x: 0, y: 0 } },
    { id: 'country', type: 'country', data: COUNTRY, position: { x: 340, y: 0 } },
    { id: 'airport-all', type: 'airport-all', data: { ...AIRPORT, label: 'airport (all rows)' }, position: { x: 680, y: 0 } }
  ],
  edges: []
} as unknown as GraphData;

export const MaxRows: Story = {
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
