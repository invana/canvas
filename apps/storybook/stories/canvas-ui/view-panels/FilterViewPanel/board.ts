/**
 * The board `ctp4` draws (*Legend and Filter*): six airports with their route
 * counts and four countries, each airport in its country. With the board's two
 * rules — `airport.routes > 40` and `country.iso = IE` — 4 of the 10 match:
 * DUB, LHR, CDG and IE.
 */

import type { CanvasConfig } from '@invana/canvas';
import type { GraphData, GraphFilter } from '@invana/graph';

export const board: GraphData = {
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

/** The board's two rules. */
export const BOARD_RULES: GraphFilter['rules'] = [
  { id: 'r1', type: 'airport', field: 'routes', op: '>', value: 40 },
  { id: 'r2', type: 'country', field: 'iso', op: '=', value: 'IE' },
];

/** A network layout, framed on load; `filter` seeds the graph layer's filter as a saved board would. */
export function boardConfig(filter?: GraphFilter, extra: CanvasConfig['layers'] = {}): CanvasConfig {
  return {
    layoutPreset: { id: 'network' },
    layers: { ...extra, graph: { ...(extra['graph'] ?? {}), ...(filter ? { filter } : {}) } },
  };
}
