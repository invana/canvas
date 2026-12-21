/**
 * **Filter in the Explorer's rail.** `<ExplorerApp>` with the Filter panel open,
 * second in the rail after Legend, and the board's two rules —
 * `airport.routes > 40`, `country.iso = IE` — saved with the board (the graph
 * layer's `filter` option). The panel title carries "4 of 10"; the status line
 * says the others are dimmed.
 *
 * | Do | Result |
 * |---|---|
 * | *Hide* | the six that don't match leave the board; *Dim* brings them back dimmed |
 * | × on a rule | the rule goes; ⌘Z brings it back |
 * | *Add rule* → `airport.routes`, `<`, `20` | a third rule: only ORK of the airports matches |
 * | Legend → untick *country* | the countries leave the count: "3 of 6" |
 *
 * See `docs/rfcs/feat/2026-12-21-a-board-cannot-narrow-its-nodes-by-their-fields.md`.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useMemo } from 'react';
import type { CanvasConfig } from '@invana/canvas';
import type { GraphData } from '@invana/graph';
import { ExplorerApp } from '@invana/canvas-ui';

const meta: Meta = { title: 'canvas-ui/apps/ExplorerApp/Filter' };
export default meta;
type Story = StoryObj;

const DATA: GraphData = {
  nodes: [
    { id: 'DUB', type: 'airport', data: { name: 'Dublin', routes: 180 } },
    { id: 'LHR', type: 'airport', data: { name: 'Heathrow', routes: 220 } },
    { id: 'CDG', type: 'airport', data: { name: 'Charles de Gaulle', routes: 160 } },
    { id: 'MAN', type: 'airport', data: { name: 'Manchester', routes: 38 } },
    { id: 'SNN', type: 'airport', data: { name: 'Shannon', routes: 30 } },
    { id: 'ORK', type: 'airport', data: { name: 'Cork', routes: 12 } },
    { id: 'IE', type: 'country', data: { name: 'Ireland', iso: 'IE' } },
    { id: 'GB', type: 'country', data: { name: 'United Kingdom', iso: 'GB' } },
    { id: 'FR', type: 'country', data: { name: 'France', iso: 'FR' } },
    { id: 'NL', type: 'country', data: { name: 'Netherlands', iso: 'NL' } },
  ],
  edges: [
    { id: 'DUB-IE', source: 'DUB', target: 'IE', type: 'in' },
    { id: 'SNN-IE', source: 'SNN', target: 'IE', type: 'in' },
    { id: 'ORK-IE', source: 'ORK', target: 'IE', type: 'in' },
    { id: 'LHR-GB', source: 'LHR', target: 'GB', type: 'in' },
    { id: 'MAN-GB', source: 'MAN', target: 'GB', type: 'in' },
    { id: 'CDG-FR', source: 'CDG', target: 'FR', type: 'in' },
    { id: 'DUB-LHR', source: 'DUB', target: 'LHR', type: 'route' },
    { id: 'DUB-CDG', source: 'DUB', target: 'CDG', type: 'route' },
    { id: 'DUB-MAN', source: 'DUB', target: 'MAN', type: 'route' },
    { id: 'LHR-CDG', source: 'LHR', target: 'CDG', type: 'route' },
    { id: 'ORK-LHR', source: 'ORK', target: 'LHR', type: 'route' },
  ],
};

const CONFIG: CanvasConfig = {
  layers: {
    graph: {
      filter: {
        mode: 'dim',
        rules: [
          { id: 'r1', type: 'airport', field: 'routes', op: '>', value: 40 },
          { id: 'r2', type: 'country', field: 'iso', op: '=', value: 'IE' },
        ],
      },
    },
  },
};

export const FilterStory: Story = {
  name: 'Filter',
  render: function Render() {
    const data = useMemo(() => DATA, []);
    return (
      <div className="h-screen">
        <ExplorerApp data={data} config={CONFIG} defaultPanel="filter" />
      </div>
    );
  },
};
