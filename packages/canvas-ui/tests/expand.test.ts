/**
 * Expand · Collapse bookkeeping — the in-memory source's paging, what an expand
 * counts as new, and the collapse rule (what goes, what stays and why).
 */
import { describe, expect, it } from 'vitest';
import { GraphStore, type GraphData } from '@invana/graph';

import { ExpandLedger, newRecords } from '../src/expand/ledger';
import { memoryExpandSource } from '../src/expand/memorySource';

const node = (id: string, type = 'airport') => ({ id, type });
const edge = (source: string, target: string, type = 'ROUTE') => ({ id: `${source}-${target}`, source, target, type });

/** DUB has 30 routes out; LHR flies to DUB. */
const AIRWAYS: GraphData = {
  nodes: [node('DUB'), node('LHR'), ...Array.from({ length: 30 }, (_, i) => node(`A${i}`))],
  edges: [edge('LHR', 'DUB'), ...Array.from({ length: 30 }, (_, i) => edge('DUB', `A${i}`))],
};

function storeWith(data: GraphData): GraphStore {
  const store = new GraphStore();
  store.addData(data);
  return store;
}

describe('memoryExpandSource', () => {
  it('pages the neighbours 25 at a time and counts each way', async () => {
    const source = memoryExpandSource(AIRWAYS);
    const first = await source.neighbours({ canvasId: 'c', nodeId: 'DUB', direction: 'out', via: 'ROUTE', after: 0, limit: 25 });
    expect(first.next).toBe(25);
    expect(first.data.nodes).toHaveLength(26); // the node and its 25 neighbours
    const last = await source.neighbours({ canvasId: 'c', nodeId: 'DUB', direction: 'out', after: 25, limit: 25 });
    expect(last.next).toBeNull();
    expect(await source.options('c', 'DUB')).toEqual(
      expect.arrayContaining([
        { via: 'ROUTE', direction: 'out', to: 'airport', count: 30 },
        { via: 'ROUTE', direction: 'in', to: 'airport', count: 1 },
      ]),
    );
  });

  it('a node with no edges has nothing to expand', async () => {
    const source = memoryExpandSource({ nodes: [node('X')], edges: [] });
    expect(await source.options('c', 'X')).toEqual([]);
  });
});

describe('newRecords', () => {
  it('counts only what is not on the canvas, and drops an edge with a missing end', () => {
    const store = storeWith({ nodes: [node('DUB'), node('A0')], edges: [] });
    const fresh = newRecords(store, [
      { nodes: [node('DUB'), node('A0'), node('A1')], edges: [edge('DUB', 'A0'), edge('DUB', 'A1'), edge('A1', 'ZZZ')] },
    ]);
    expect(fresh.nodes.map((n) => n.id)).toEqual(['A1']);
    expect(fresh.edges.map((e) => e.id)).toEqual(['DUB-A0', 'DUB-A1']);
  });
});

describe('ExpandLedger.plan', () => {
  // DUB was expanded and added a, b, c; c also links to LHR, which was there before.
  // a was expanded in turn and added d.
  const graph: GraphData = {
    nodes: ['DUB', 'LHR', 'a', 'b', 'c', 'd'].map((id) => node(id)),
    edges: [edge('DUB', 'a'), edge('DUB', 'b'), edge('DUB', 'c'), edge('c', 'LHR'), edge('a', 'd')],
  };
  const ledger = () => {
    const l = new ExpandLedger();
    l.record('DUB', ['a', 'b', 'c'], ['DUB-a', 'DUB-b', 'DUB-c']);
    l.record('a', ['d'], ['a-d']);
    return l;
  };

  it('removes what the expands added, nested ones too, and keeps a node linked to one that stays', () => {
    const plan = ledger().plan(storeWith(graph), ['DUB']);
    expect(plan.added.sort()).toEqual(['a', 'b', 'c', 'd']);
    expect(plan.removeNodes.sort()).toEqual(['a', 'b', 'd']);
    expect(plan.kept).toEqual([{ id: 'c', linkedTo: 'LHR' }]);
    // DUB-c was added by the expand and goes; c-LHR keeps c and stays.
    expect(plan.removeEdges).toContain('DUB-c');
    expect(plan.removeEdges).not.toContain('c-LHR');
  });

  it('a node nothing was expanded from has nothing to collapse', () => {
    const plan = ledger().plan(storeWith(graph), ['LHR']);
    expect(plan).toEqual({ added: [], removeNodes: [], removeEdges: [], kept: [] });
  });
});
