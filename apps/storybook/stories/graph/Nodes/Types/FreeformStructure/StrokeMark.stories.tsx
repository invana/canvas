import {
  BackgroundLayer,
  CanvasThemeSync,
  DragNodeBehaviour,
  DragPanBehaviour,
  GraphCanvas,
  GraphLayer,
  TextResolutionLODBehaviour,
  ThemeBehaviour,
  WheelZoomBehaviour,
  type GraphLayerProps
} from '@invana/canvas-react';
import type { CanvasConfig } from '@invana/canvas';
import type { GraphData, NodeStructureRegistry, NodeTypeRegistry } from '@invana/graph';
import type { Meta, StoryObj } from '@storybook/react-vite';

/**
 * **`FreeformStructure.strokeMark` — a mark on the silhouette, read off the
 * record.** One card structure, three records: the mark's `lookup` maps
 * `data.change` to a colour, its `dash` maps it to a dash pattern. A record the
 * lookup matches wears the mark's colour and width over the card's own stroke;
 * a record it doesn't keeps the stroke.
 *
 * | `data.change` | Border | Chip | Name |
 * |---|---|---|---|
 * | — | `strokeRole: 'stroke'`, 1 px | none | full width (`unless: 'data.change'`) |
 * | `added` | green, 1.5 px, dashed `[5, 4]` | `added` | narrowed (`requires: 'data.change'`) |
 * | `changed` | amber, 1.5 px, solid (no dash entry) | `changed` | narrowed |
 *
 * The chip is a `rect` whose `strokeLookup` outlines it in the same colour — the
 * rect's border read off the record, as its `fillLookup` reads the tint.
 */
const meta: Meta = { title: 'graph/Nodes/Types/FreeformStructure/StrokeMark' };
export default meta;
type Story = StoryObj;

const CHANGE = { bind: 'data.change', map: { added: 0x22c55e, changed: 0xf59e0b } } as const;

const STRUCTURES: NodeStructureRegistry = {
  typeCard: {
    name: 'typeCard',
    kind: 'freeform',
    width: 240,
    height: 90,
    cornerRadius: 10,
    bgRole: 'cardBg',
    strokeRole: 'stroke',
    strokeWidth: 1,
    strokeMark: { lookup: CHANGE, width: 1.5, dash: { bind: 'data.change', map: { added: [5, 4] } } },
    elements: [
      { id: 'name', type: 'text', x: 16, y: 4, bind: 'data.label', unless: 'data.change', fontSize: 15, fontWeight: 700, colorRole: 'heading', maxWidth: 208 },
      { id: 'name-changed', type: 'text', x: 16, y: 4, bind: 'data.label', requires: 'data.change', fontSize: 15, fontWeight: 700, colorRole: 'heading', maxWidth: 140 },
      { id: 'chip', type: 'rect', x: 170, y: 14, width: 54, height: 18, cornerRadius: 5, fillLookup: CHANGE, fillAlpha: 0.14, strokeLookup: CHANGE, strokeWidth: 1, requires: 'data.change' },
      { id: 'chip-text', type: 'text', x: 197, y: 9, bind: 'data.change', requires: 'data.change', anchor: 'center', fontSize: 10, fontWeight: 600, colorLookup: CHANGE },
      { id: 'note', type: 'text', x: 16, y: 44, bind: 'data.note', fontSize: 11, colorRole: 'muted', maxWidth: 208 }
    ]
  }
};

const TYPES: NodeTypeRegistry = { type: { structure: 'typeCard', styling: '', bindings: {} } };

const DATA: GraphData = {
  nodes: [
    { id: 'country', type: 'type', position: { x: -280, y: 0 }, data: { label: 'country', note: 'Unchanged — the card’s own stroke.' } },
    { id: 'terminal', type: 'type', position: { x: 0, y: 0 }, data: { label: 'Terminal', change: 'added', note: 'New in the draft — dashed green.' } },
    { id: 'airport', type: 'type', position: { x: 280, y: 0 }, data: { label: 'airport', change: 'changed', note: 'Changed in the draft — solid amber.' } }
  ],
  edges: []
} as unknown as GraphData;

const NODE: GraphLayerProps['node'] = { style: { labelText: '' } };

const CONFIG: CanvasConfig = { fitOnLoad: true };

export const StrokeMark: Story = {
  render: () => (
    <div className="h-dvh w-full">
      <GraphCanvas autoResize config={CONFIG}>
        <BackgroundLayer id="bg" type="pattern" patternType="dots" />
        <ThemeBehaviour id="theme" mode="document" />
        <CanvasThemeSync />
        <GraphLayer id="graph" data={DATA} node={NODE} nodeStructureTemplates={STRUCTURES} nodeTypes={TYPES} />
        <DragPanBehaviour id="pan" />
        <WheelZoomBehaviour id="wheel" />
        <DragNodeBehaviour id="drag" />
        <TextResolutionLODBehaviour id="label-lod" targetLayerId="graph" />
      </GraphCanvas>
    </div>
  )
};
