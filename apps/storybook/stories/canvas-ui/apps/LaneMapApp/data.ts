/**
 * The access map as `<LaneMapApp>` takes it: its lanes, its nodes as cards, its
 * edges by type, each type's look and the legend's keys. Shared by the
 * LaneMapApp stories; every look here is a literal so the legend reads the same
 * in either theme.
 */

import type { LaneMapEdge, LaneMapLegendKey, LaneMapNode } from '@invana/canvas-ui';
import type { EdgeStyle } from '@invana/graph';
import { accessMap, accessMapLanes } from '@invana/graph-datasets/usecase-demos';

export const LANES = accessMapLanes;

export const NODES: LaneMapNode[] = accessMap.nodes.map((n) => ({
  id: n.id,
  lane: n.data.lane,
  title: n.data.title,
  hue: n.data.hue,
  ...(n.data.subtitle ? { subtitle: n.data.subtitle } : {}),
}));

export const EDGES: LaneMapEdge[] = accessMap.edges.map((e) => ({ id: e.id, source: e.source, target: e.target, type: e.type ?? '' }));

export const EDGE_TYPES: Record<string, Partial<EdgeStyle>> = {
  job: { strokeColor: 0x3b82f6, strokeWidth: 1.25 },
  model: { strokeColor: 0x8a8f98, strokeWidth: 1.25 },
  read: { strokeColor: 0x0ea5e9, strokeWidth: 1.25 },
  read_write: { strokeColor: 0xf59e0b, strokeWidth: 2 },
  none: { strokeColor: 0xef4444, strokeWidth: 2, strokeDashArray: [5, 4] },
  tool: { strokeColor: 0x8b5cf6, strokeWidth: 1.25 },
  sends: { strokeColor: 0x8a8f98, strokeWidth: 1, strokeDashArray: [2, 4] },
  sends_blocked: { strokeColor: 0xef4444, strokeWidth: 2, strokeDashArray: [2, 4] },
  cap: { strokeColor: 0x14b8a6, strokeWidth: 1.25 },
};

export const LEGEND: LaneMapLegendKey[] = [
  { type: 'read', label: 'Read' },
  { type: 'read_write', label: 'Read and write' },
  { type: 'none', label: 'None / blocked' },
  { type: 'model', label: 'Model fields' },
  { type: 'tool', label: 'May call' },
  { type: 'sends', label: 'Sends to' },
  { type: 'cap', label: 'Caps' },
];
