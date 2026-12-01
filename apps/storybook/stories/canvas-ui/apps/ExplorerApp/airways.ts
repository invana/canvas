/**
 * A small airways graph for the Expand stories: airports, the airlines based
 * at them and their countries. Dublin has more routes than one page (25)
 * holds, so *More 25* has something to fetch; LHR also flies to some of
 * Dublin's destinations, so a Collapse of Dublin keeps those.
 */

import type { GraphData, GraphEdge, GraphNode } from '@invana/graph';

const AIRPORTS: Array<[code: string, country: string]> = [
  ['DUB', 'IE'], ['LHR', 'GB'], ['JFK', 'US'], ['ORK', 'IE'], ['SNN', 'IE'], ['MAN', 'GB'], ['EDI', 'GB'], ['BHX', 'GB'],
  ['CDG', 'FR'], ['NCE', 'FR'], ['LYS', 'FR'], ['AMS', 'NL'], ['FRA', 'DE'], ['MUC', 'DE'], ['BER', 'DE'], ['MAD', 'ES'],
  ['BCN', 'ES'], ['AGP', 'ES'], ['PMI', 'ES'], ['LIS', 'PT'], ['FAO', 'PT'], ['FCO', 'IT'], ['MXP', 'IT'], ['ZRH', 'CH'],
  ['GVA', 'CH'], ['VIE', 'AT'], ['CPH', 'DK'], ['OSL', 'NO'], ['ARN', 'SE'], ['HEL', 'FI'], ['BOS', 'US'], ['ORD', 'US'],
  ['YYZ', 'CA'], ['DXB', 'AE'],
];

/** Dublin flies to every other airport; Heathrow to every fourth. */
const ROUTES: Array<[string, string]> = [
  ...AIRPORTS.slice(1).map(([code]): [string, string] => ['DUB', code]),
  ...AIRPORTS.slice(2)
    .filter((_, i) => i % 4 === 0)
    .map(([code]): [string, string] => ['LHR', code]),
  ['JFK', 'DUB'],
  ['BOS', 'DUB'],
];

const AIRLINES: Array<[name: string, hub: string]> = [
  ['Aer Lingus', 'DUB'],
  ['Ryanair', 'DUB'],
  ['British Airways', 'LHR'],
];

export function airways(): GraphData {
  const nodes: GraphNode[] = [
    ...AIRPORTS.map(([code]) => ({ id: code, type: 'airport', data: { code } })),
    ...[...new Set(AIRPORTS.map(([, c]) => c))].map((c) => ({ id: c, type: 'country', data: { code: c } })),
    ...AIRLINES.map(([name]) => ({ id: name, type: 'airline', data: { name } })),
  ];
  const edges: GraphEdge[] = [
    ...ROUTES.map(([s, t]) => ({ id: `route:${s}-${t}`, source: s, target: t, type: 'ROUTE' })),
    ...AIRPORTS.map(([code, c]) => ({ id: `in:${code}`, source: code, target: c, type: 'IN_COUNTRY' })),
    ...AIRLINES.map(([name, hub]) => ({ id: `hub:${name}`, source: name, target: hub, type: 'HUB_OF' })),
  ];
  return { nodes, edges };
}

/** What the first answer drew: Dublin and Heathrow, and the route between. */
export function dublinAndHeathrow(): GraphData {
  const all = airways();
  return {
    nodes: all.nodes.filter((n) => n.id === 'DUB' || n.id === 'LHR'),
    edges: all.edges.filter((e) => e.id === 'route:DUB-LHR'),
  };
}
