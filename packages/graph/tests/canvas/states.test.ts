/**
 * The element states `proposed` · `staged` · `added` · `drift`, and the hidden
 * count / `graph.showAll` — over a real `GraphCanvas` on the shipped
 * `HeadlessRenderer`, no mocks.
 */
import { beforeAll, describe, expect, it } from 'vitest';
import { HeadlessRenderer } from '@invana/canvas';
import { GraphCanvas } from '../../src/canvas/GraphCanvas';
import { GraphLayer } from '../../src/layer/GraphLayer';
import { DEFAULT_EDGE_STATES, DEFAULT_NODE_STATES } from '../../src/layer/types';

beforeAll(() => {
  const g = globalThis as Record<string, unknown>;
  function FakeCtx2D(): void {}
  FakeCtx2D.prototype.letterSpacing = '';
  g['CanvasRenderingContext2D'] = FakeCtx2D;
  const element = (): unknown => ({
    style: {}, addEventListener: () => {}, removeEventListener: () => {},
    getBoundingClientRect: () => ({ x: 0, y: 0, width: 800, height: 600, top: 0, left: 0 }),
    getContext: () => ({ font: '', measureText: (t: string) => ({ width: t.length * 7, actualBoundingBoxAscent: 8, actualBoundingBoxDescent: 2, fontBoundingBoxAscent: 8, fontBoundingBoxDescent: 2 }) }),
  });
  g['document'] ??= { createElement: element };
});

function makeCanvas() {
  const canvas = new GraphCanvas();
  canvas.initWithRenderer(new HeadlessRenderer(), 800, 600);
  const layer = new GraphLayer({ id: 'graph', options: {} });
  canvas.layers.add(layer);
  canvas.layers.mountAll();
  layer.store.addData({
    nodes: [
      { id: 'a', type: 'airport', position: { x: 0, y: 0 } },
      { id: 'b', type: 'airport', position: { x: 400, y: 0 } },
    ],
    edges: [{ id: 'ab', source: 'a', target: 'b', type: 'route' }],
  });
  layer.store.flush();
  return { canvas, store: layer.store };
}

describe('element states', () => {
  it('combine with selected on a node and an edge, and clear one by one', () => {
    const { store } = makeCanvas();
    store.setNodeState('a', 'selected');
    store.setNodeState('a', 'proposed');
    store.setNodeState('a', 'staged');
    store.setEdgeState('ab', 'proposed');
    store.setEdgeState('ab', 'added');
    expect([...store.nodeStatesOf('a')].sort()).toEqual(['proposed', 'selected', 'staged']);
    expect([...store.edgeStatesOf('ab')].sort()).toEqual(['added', 'proposed']);

    store.setNodeState('a', 'proposed', false);
    store.setEdgeState('ab', 'added', false);
    expect([...store.nodeStatesOf('a')].sort()).toEqual(['selected', 'staged']);
    expect([...store.edgeStatesOf('ab')]).toEqual(['proposed']);
  });

  it('each new state has a default overlay on nodes and edges', () => {
    for (const name of ['proposed', 'staged', 'added', 'drift'] as const) {
      expect(Object.keys(DEFAULT_NODE_STATES[name]).length, `node ${name}`).toBeGreaterThan(0);
      expect(Object.keys(DEFAULT_EDGE_STATES[name]).length, `edge ${name}`).toBeGreaterThan(0);
    }
  });

  it('an unknown element takes no state', () => {
    const { store } = makeCanvas();
    store.setNodeState('nope', 'proposed');
    expect(store.nodeStatesOf('nope')).toEqual([]);
  });
});

describe('hidden count and Show all', () => {
  it('counts what is hidden one by one and Show all brings it back in one undo step', async () => {
    const { canvas, store } = makeCanvas();
    expect(canvas.commands.value('graph.hiddenCount')).toBeNull();

    store.setNodeHidden('b', true);
    store.setEdgeHidden('ab', true);
    store.flush();
    expect(canvas.commands.value('graph.hiddenCount')).toBe('2');

    await canvas.commands.run('graph.showAll');
    expect(canvas.commands.value('graph.hiddenCount')).toBeNull();
    expect(store.isNodeHidden('b')).toBe(false);
    expect(store.isEdgeHidden('ab')).toBe(false);

    await canvas.commands.run('history.undo');
    expect(canvas.commands.value('graph.hiddenCount')).toBe('2');
  });

  it('Hide every <type> is one undo step, however many share the type', async () => {
    const { canvas, store } = makeCanvas();
    await canvas.commands.run('graph.hideType', { target: { kind: 'node', id: 'a', type: 'airport' } });
    store.flush();
    expect(canvas.commands.value('graph.hiddenCount')).toBe('2');

    await canvas.commands.run('history.undo');
    store.flush();
    expect(canvas.commands.value('graph.hiddenCount')).toBeNull();
  });

  it('Show all is disabled while nothing is hidden', () => {
    const { canvas } = makeCanvas();
    expect(canvas.commands.isEnabled('graph.showAll')).toBe(false);
  });
});
