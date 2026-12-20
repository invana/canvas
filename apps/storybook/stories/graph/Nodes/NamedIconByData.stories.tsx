import { BackgroundLayer, CanvasThemeSync, DragPanBehaviour, GraphCanvas, GraphLayer, ThemeBehaviour, WheelZoomBehaviour } from '@invana/canvas-react';
import type { CanvasConfig } from '@invana/canvas';
import type { GraphData } from '@invana/graph';
import type { Meta, StoryObj } from '@storybook/react-vite';

/**
 * **A simple node takes its icon's name from its record** (`nameBind` on a `named` icon).
 * The layer's `iconSet` holds the icons by name (no network); the styling template reads
 * `data.icon` and falls back to its own `name`:
 *
 * | Node | `data.icon` | Icon |
 * |---|---|---|
 * | airport | `plane` | the plane |
 * | country | `flag` | the flag |
 * | continent | — | the hexagon (the fallback) |
 * | Source | `rocket` (not in the set) | the hexagon (the fallback) |
 */
const meta: Meta = { title: 'graph/Nodes/NamedIconByData' };
export default meta;
type Story = StoryObj;

const CONFIG = {
  fitOnLoad: true,
  layers: {
    graph: {
      iconSet: {
        plane: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>',
        flag: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"/></svg>',
        hexagon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>'
      },
      nodeStructureTemplates: {
        dot: { name: 'dot', kind: 'simple', shape: { kind: 'circle', radius: 28 }, slots: { label: true, icon: true } }
      },
      nodeStylingTemplates: {
        dot: {
          name: 'dot',
          fillRole: 'surface',
          strokeRole: 'muted',
          strokeWidth: 2,
          icon: { kind: 'named', name: 'hexagon', nameBind: 'data.icon', sizeRatio: 0.6, strokeWidth: 2 },
          iconColorLookup: { bind: 'data.hue', categorical: true, fallback: 'muted' },
          label: { placement: 'bottom', offsetY: 6, fontSize: 13, fontWeight: 700, colorRole: 'heading' }
        }
      },
      nodeTypes: { type: { structure: 'dot', styling: 'dot', bindings: { label: 'data.label' } } }
    }
  }
} as unknown as CanvasConfig;

const DATA = {
  nodes: [
    { id: 'airport', type: 'type', data: { label: 'airport', icon: 'plane', hue: 1 }, position: { x: 0, y: 0 } },
    { id: 'country', type: 'type', data: { label: 'country', icon: 'flag', hue: 1 }, position: { x: 160, y: 0 } },
    { id: 'continent', type: 'type', data: { label: 'continent', hue: 1 }, position: { x: 320, y: 0 } },
    { id: 'source', type: 'type', data: { label: 'Source', icon: 'rocket', hue: 2 }, position: { x: 480, y: 0 } }
  ],
  edges: []
} as unknown as GraphData;

export const NamedIconByDataStory: Story = {
  name: 'NamedIconByData',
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
