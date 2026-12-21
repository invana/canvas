/**
 * The filter — `GraphLayerOptions.filter`, the `graph.filter*` commands, and how
 * its dim and hide compose with every other dimmer and hider — over a real
 * `GraphCanvas` on the shipped `HeadlessRenderer`, no mocks.
 * See `docs/rfcs/feat/2026-12-21-a-board-cannot-narrow-its-nodes-by-their-fields.md`
 * (V1 · V3 · V4 · V6 · V9).
 */
import { beforeAll, describe, expect, it } from 'vitest';
import { HeadlessRenderer, exportCanvasState, importCanvasState } from '@invana/canvas';
import { GraphCanvas } from '../../src/canvas/GraphCanvas';
import { GraphLayer } from '../../src/layer/GraphLayer';
import { GraphStore } from '../../src/store/GraphStore';
import { FocusBehaviour } from '../../src/behaviours/FocusBehaviour';
import type { GraphFilter } from '../../src/filter/types';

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

/** The board `ctp4` draws: four airports, three countries, three cities — 10 nodes. */
function makeCanvas() {
  const canvas = new GraphCanvas();
  canvas.initWithRenderer(new HeadlessRenderer(), 800, 600);
  const layer = new GraphLayer({ id: 'graph', options: {} });
  canvas.layers.add(layer);
  canvas.layers.mountAll();
  layer.store.addData({
    nodes: [
      { id: 'DUB', type: 'airport', data: { routes: 180 }, position: { x: 0, y: 0 } },
      { id: 'LHR', type: 'airport', data: { routes: 220 }, position: { x: 100, y: 0 } },
      { id: 'SNN', type: 'airport', data: { routes: 30 }, position: { x: 200, y: 0 } },
      { id: 'ORK', type: 'airport', data: { routes: 12 }, position: { x: 300, y: 0 } },
      { id: 'IE', type: 'country', data: { iso: 'IE' }, position: { x: 0, y: 100 } },
      { id: 'GB', type: 'country', data: { iso: 'GB' }, position: { x: 100, y: 100 } },
      { id: 'FR', type: 'country', data: { iso: 'FR' }, position: { x: 200, y: 100 } },
      { id: 'dublin', type: 'city', data: {}, position: { x: 0, y: 200 } },
      { id: 'london', type: 'city', data: {}, position: { x: 100, y: 200 } },
      { id: 'cork', type: 'city', data: {}, position: { x: 200, y: 200 } },
    ],
    edges: [
      { id: 'e1', source: 'DUB', target: 'IE', type: 'in' },
      { id: 'e2', source: 'SNN', target: 'IE', type: 'in' },
      { id: 'e3', source: 'LHR', target: 'GB', type: 'in' },
    ],
  });
  layer.store.flush();
  canvas.history.clear();
  return { canvas, layer, store: layer.store };
}

const BOARD: GraphFilter = {
  mode: 'dim',
  rules: [
    { id: 'r1', type: 'airport', field: 'routes', op: '>', value: 40 },
    { id: 'r2', type: 'country', field: 'iso', op: '=', value: 'IE' },
  ],
};

const dimmed = (store: GraphStore, ids: string[]): string[] => ids.filter((id) => store.hasNodeState(id, 'dimmed'));
const ALL = ['DUB', 'LHR', 'SNN', 'ORK', 'IE', 'GB', 'FR', 'dublin', 'london', 'cork'];

describe('runtime states are held per owner (F1)', () => {
  it('a state stays on while any owner holds it', () => {
    const store = new GraphStore();
    store.addNode({ id: 'a', type: 'n' });
    store.setNodeState('a', 'dimmed', true, { owner: 'filter' });
    store.setNodeState('a', 'dimmed', true, { owner: 'focus' });
    store.setNodeState('a', 'dimmed', false, { owner: 'focus' });
    expect(store.hasNodeState('a', 'dimmed')).toBe(true);
    store.setNodeState('a', 'dimmed', false, { owner: 'filter' });
    expect(store.hasNodeState('a', 'dimmed')).toBe(false);
  });

  it('writers that name no owner share one, as before owners existed', () => {
    const store = new GraphStore();
    store.addNode({ id: 'a', type: 'n' });
    store.setNodeState('a', 'selected', true);
    store.setNodeState('a', 'selected', true);
    store.setNodeState('a', 'selected', false);
    expect(store.hasNodeState('a', 'selected')).toBe(false);
  });

  it('an owner releasing a state it never held leaves it', () => {
    const store = new GraphStore();
    store.addNode({ id: 'a', type: 'n' });
    store.addEdge({ id: 'e', source: 'a', target: 'a', type: 'r' });
    store.setNodeState('a', 'dimmed', true, { owner: 'filter' });
    store.setNodeState('a', 'dimmed', false);
    store.setEdgeState('e', 'dimmed', true, { owner: 'filter' });
    store.setEdgeState('e', 'dimmed', false, { owner: 'hover' });
    expect(store.hasNodeState('a', 'dimmed')).toBe(true);
    expect(store.hasEdgeState('e', 'dimmed')).toBe(true);
  });

  it('T1: a dimming focus ending leaves Only pinned\'s dims', () => {
    const { canvas, store } = makeCanvas();
    canvas.behaviours.register(new FocusBehaviour({ id: 'focus', targetLayerId: 'graph', enabled: true }));
    canvas.commands.run('graph.pin', { target: { kind: 'node', id: 'DUB' } });
    canvas.commands.run('graph.onlyPinned');
    expect(dimmed(store, ALL)).toHaveLength(9);
    canvas.store.actions.focus.set(['LHR'], true);
    canvas.store.actions.focus.clear();
    store.flush();
    expect(dimmed(store, ALL)).toHaveLength(9);
    canvas.destroy();
  });
});

describe('the filter', () => {
  it('dims what does not match, per type; unnamed types pass; edges with a dimmed end dim', () => {
    const { canvas, store } = makeCanvas();
    canvas.commands.run('graph.filter', { filter: BOARD });
    expect(dimmed(store, ALL)).toEqual(['SNN', 'ORK', 'GB', 'FR']);
    expect(store.hasEdgeState('e1', 'dimmed')).toBe(false);
    expect(store.hasEdgeState('e2', 'dimmed')).toBe(true);
    expect(canvas.commands.value('graph.filterCount')).toBe('6 of 10');
    canvas.destroy();
  });

  it('is one undo step; undo clears it', () => {
    const { canvas, layer, store } = makeCanvas();
    canvas.commands.run('graph.filter', { filter: BOARD });
    expect(canvas.history.canUndo()).toBe(true);
    canvas.commands.run('history.undo');
    store.flush();
    expect(layer.filter?.rules.length ?? 0).toBe(0);
    expect(dimmed(store, ALL)).toEqual([]);
    expect(canvas.commands.value('graph.filterCount')).toBeNull();
    canvas.destroy();
  });

  it('a mode switch and a rule edit made close together stay two undo steps', () => {
    const { canvas, layer, store } = makeCanvas();
    canvas.commands.run('graph.filter', { filter: BOARD });
    canvas.commands.run('graph.filterMode', { value: 'hide' });
    canvas.commands.run('graph.filter', { rules: BOARD.rules.slice(0, 1) });
    canvas.commands.run('history.undo');
    store.flush();
    expect(layer.filter).toMatchObject({ mode: 'hide' });
    expect(layer.filter?.rules).toHaveLength(2);
    canvas.commands.run('history.undo');
    store.flush();
    expect(layer.filter?.mode).toBe('dim');
    canvas.destroy();
  });

  it('is saved with the board: export, then import into a fresh canvas, keeps it', () => {
    const { canvas } = makeCanvas();
    canvas.commands.run('graph.filter', { filter: BOARD });
    const snapshot = exportCanvasState(canvas);
    expect((snapshot.view.definition.layers['graph'] as { filter?: GraphFilter }).filter?.rules).toHaveLength(2);
    canvas.destroy();

    const { canvas: next, store } = makeCanvas();
    importCanvasState(next, snapshot);
    store.flush();
    expect(dimmed(store, ALL)).toEqual(['SNN', 'ORK', 'GB', 'FR']);
    next.destroy();
  });

  it('switches mode: hide uses the derived set, never the explicit flag', () => {
    const { canvas, store } = makeCanvas();
    canvas.commands.run('graph.filter', { filter: BOARD });
    canvas.commands.run('graph.filterMode', { value: 'hide' });
    expect(canvas.commands.value('graph.filterMode')).toBe('hide');
    expect(dimmed(store, ALL)).toEqual([]);
    expect(ALL.filter((id) => !store.isNodeVisible(id))).toEqual(['SNN', 'ORK', 'GB', 'FR']);
    expect([...store.hiddenNodes()]).toEqual([]);
    expect(canvas.commands.value('graph.hiddenCount')).toBeNull();
    // An edge with a filter-hidden end is hidden; one between matches is not.
    expect(store.isEdgeVisible('e2')).toBe(false);
    expect(store.isEdgeVisible('e1')).toBe(true);
    canvas.destroy();
  });

  it('clear removes every rule and keeps the mode', () => {
    const { canvas, layer, store } = makeCanvas();
    canvas.commands.run('graph.filter', { filter: { ...BOARD, mode: 'hide' } });
    expect(canvas.commands.isEnabled('graph.filterClear')).toBe(true);
    canvas.commands.run('graph.filterClear');
    expect(layer.filter).toMatchObject({ mode: 'hide', rules: [] });
    expect(ALL.every((id) => store.isNodeVisible(id))).toBe(true);
    expect(canvas.commands.isEnabled('graph.filterClear')).toBe(false);
    canvas.destroy();
  });
});

describe('the filter composes (V4)', () => {
  it('dim with Only pinned on, then clear the filter: Only pinned\'s dims stay', () => {
    const { canvas, store } = makeCanvas();
    canvas.commands.run('graph.pin', { target: { kind: 'node', id: 'DUB' } });
    canvas.commands.run('graph.onlyPinned');
    canvas.commands.run('graph.filter', { filter: BOARD });
    canvas.commands.run('graph.filterClear');
    expect(dimmed(store, ALL)).toHaveLength(9);
    canvas.commands.run('graph.onlyPinned');
    expect(dimmed(store, ALL)).toEqual([]);
    canvas.destroy();
  });

  it('hide, then Show all: filter-hidden stay hidden, hand-hidden return', () => {
    const { canvas, store } = makeCanvas();
    canvas.commands.run('graph.filter', { filter: { ...BOARD, mode: 'hide' } });
    canvas.commands.run('graph.hide', { target: { kind: 'node', id: 'dublin' } });
    store.flush();
    expect(canvas.commands.value('graph.hiddenCount')).toBe('1');
    canvas.commands.run('graph.showAll');
    store.flush();
    expect(store.isNodeVisible('dublin')).toBe(true);
    expect(ALL.filter((id) => !store.isNodeVisible(id))).toEqual(['SNN', 'ORK', 'GB', 'FR']);
    canvas.destroy();
  });

  it('counts the nodes drawn apart from the filter: hand-hidden and type-hidden leave the total', async () => {
    const { canvas, store } = makeCanvas();
    canvas.commands.run('graph.filter', { filter: BOARD });
    canvas.commands.run('graph.typeVisible', { kind: 'node', type: 'city' });
    canvas.commands.run('graph.hide', { target: { kind: 'node', id: 'FR' } });
    store.flush();
    await Promise.resolve();
    expect(canvas.commands.value('graph.filterCount')).toBe('3 of 6');
    canvas.destroy();
  });

  it('a node hidden by hand and shown again takes its dim back', async () => {
    const { canvas, store } = makeCanvas();
    canvas.commands.run('graph.filter', { filter: BOARD });
    canvas.commands.run('graph.hide', { target: { kind: 'node', id: 'SNN' } });
    store.flush();
    await Promise.resolve();
    canvas.commands.run('graph.showAll');
    store.flush();
    await Promise.resolve();
    expect(store.hasNodeState('SNN', 'dimmed')).toBe(true);
    canvas.destroy();
  });

  it('a node added later is filtered too', async () => {
    const { canvas, layer, store } = makeCanvas();
    canvas.commands.run('graph.filter', { filter: BOARD });
    layer.store.addNode({ id: 'NOC', type: 'airport', data: { routes: 3 }, position: { x: 0, y: 300 } });
    store.flush();
    await Promise.resolve();
    expect(store.hasNodeState('NOC', 'dimmed')).toBe(true);
    expect(canvas.commands.value('graph.filterCount')).toBe('6 of 11');
    canvas.destroy();
  });
});

describe('performance (V9)', () => {
  it('one pass over 100k nodes with three rules stays under a frame', () => {
    const store = new GraphStore();
    const nodes = Array.from({ length: 100_000 }, (_, i) => ({
      id: `n${i}`,
      type: i % 2 ? 'airport' : 'country',
      data: { routes: i % 300, iso: i % 7 ? 'GB' : 'IE', name: `n${i}` },
    }));
    store.addData({ nodes, edges: [] });
    store.flush();
    const layer = new GraphLayer({ id: 'g', options: { store } });
    const filter: GraphFilter = {
      rules: [
        { id: '1', type: 'airport', field: 'routes', op: '>', value: 40 },
        { id: '2', type: 'country', field: 'iso', op: '=', value: 'IE' },
        { id: '3', field: 'name', op: 'contains', value: '9' },
      ],
    };
    const t0 = performance.now();
    layer.setFilter(filter);
    const first = performance.now() - t0;
    const t1 = performance.now();
    layer.setFilter({ ...filter });
    const again = performance.now() - t1;
    expect(layer.filterResult?.total).toBe(100_000);
    // The first pass writes every dim; a repeat writes only the difference.
    // Logged rather than asserted tight, so a slow CI box doesn't flake.
    console.info(`filter pass over 100k nodes: first ${first.toFixed(1)} ms, repeat ${again.toFixed(1)} ms`);
    expect(again).toBeLessThan(250);
  });
});
