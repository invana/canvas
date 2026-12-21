/**
 * Board changes as steps over a real `GraphCanvas`: the commands' sentences,
 * and `history.takeBack` reversing one step on its own. See
 * `docs/rfcs/feat/2026-12-21-a-viewer-cannot-see-or-take-back-what-they-changed-on-a-board.md`
 * (V1, V4).
 */
import { beforeAll, describe, expect, it } from 'vitest';
import { HeadlessRenderer, boardSteps } from '@invana/canvas';
import { GraphCanvas } from '../../src/canvas/GraphCanvas';
import { GraphLayer } from '../../src/layer/GraphLayer';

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
      { id: 'DUB', type: 'airport', data: { name: 'Dublin Airport', routes: 180 }, position: { x: 0, y: 0 } },
      { id: 'DXB', type: 'airport', data: { name: 'Dubai', routes: 300 }, position: { x: 100, y: 0 } },
      { id: 'ORK', type: 'airport', data: { name: 'Cork', routes: 12 }, position: { x: 200, y: 0 } },
      { id: 'SNN', type: 'airport', data: { name: 'Shannon', routes: 30 }, position: { x: 300, y: 0 } },
      { id: 'IE', type: 'country', data: { name: 'Ireland' }, position: { x: 0, y: 100 } },
    ],
    edges: [{ id: 'DUB-IE', source: 'DUB', target: 'IE', type: 'in' }],
  });
  layer.store.flush();
  canvas.history.clear();
  return { canvas, layer, store: layer.store };
}

const titles = (canvas: GraphCanvas): string[] => boardSteps(canvas.history).map((s) => s.title);

describe('board steps read as sentences (V4)', () => {
  it('hide, pin, type, filter and show all each write one', () => {
    const { canvas } = makeCanvas();
    const c = canvas.commands;
    c.run('graph.hide', { target: { kind: 'node', id: 'DXB' } });
    c.run('graph.hide', { target: { kind: 'selection', nodeIds: ['DUB', 'ORK', 'SNN', 'IE'], edgeIds: [] } });
    c.run('graph.pin', { target: { kind: 'node', id: 'DUB' } });
    c.run('graph.typeVisible', { kind: 'node', type: 'country' });
    c.run('graph.filter', { rules: [{ id: 'r1', type: 'airport', field: 'routes', op: '>=', value: 40 }] });
    c.run('graph.filterMode', { value: 'hide' });
    c.run('graph.showAll');
    expect(titles(canvas)).toEqual([
      'Showed 5 nodes',
      'Filter: hide the rest',
      'Filter: airport.routes ≥ 40',
      'Hid type country',
      'Pinned Dublin Airport',
      'Hid 4 nodes',
      'Hid Dubai',
    ]);
    canvas.destroy();
  });
});

describe('history.takeBack on a graph (V1)', () => {
  it('takes back the middle step alone; the take-back undoes', () => {
    const { canvas, store } = makeCanvas();
    const c = canvas.commands;
    c.run('graph.hide', { target: { kind: 'node', id: 'DXB' } });
    c.run('graph.pin', { target: { kind: 'node', id: 'DUB' } });
    store.applyDelta(
      { added: { nodes: [{ id: 'LHR', type: 'airport', data: { name: 'Heathrow' } }], edges: [{ id: 'DUB-LHR', source: 'DUB', target: 'LHR', type: 'route' }] } },
      { actor: 'engine', title: 'Expanded Dublin Airport (+1)' },
    );
    store.flush();
    const steps = boardSteps(canvas.history);
    expect(steps.map((s) => s.title)).toEqual(['Expanded Dublin Airport (+1)', 'Pinned Dublin Airport', 'Hid Dubai']);

    // Take back the hide (the oldest): Dubai shows; the pin and the expansion stay.
    expect(canvas.history.takeBack(steps[2]!.id)).toBe(true);
    store.flush();
    expect(store.isNodeHidden('DXB')).toBe(false);
    expect(canvas.store.view.getState().definition.pinned['graph']).toEqual(['DUB']);
    expect(store.hasNode('LHR')).toBe(true);
    expect(boardSteps(canvas.history)[0]).toMatchObject({ title: 'Took back: Hid Dubai' });
    expect(boardSteps(canvas.history).find((s) => s.title === 'Hid Dubai')).toMatchObject({ takenBack: true, canTakeBack: false });

    // Take back the pin (a view step) and the expansion (data with an edge).
    const now = boardSteps(canvas.history);
    canvas.history.takeBack(now.find((s) => s.title === 'Pinned Dublin Airport')!.id);
    canvas.history.takeBack(now.find((s) => s.title.startsWith('Expanded'))!.id);
    store.flush();
    expect(canvas.store.view.getState().definition.pinned['graph'] ?? []).toEqual([]);
    expect(store.hasNode('LHR')).toBe(false);
    expect(store.hasEdge('DUB-LHR')).toBe(false);

    // Undo the last take-back: Heathrow and its edge come back.
    canvas.history.undo();
    store.flush();
    expect(store.hasNode('LHR')).toBe(true);
    expect(store.hasEdge('DUB-LHR')).toBe(true);
    canvas.destroy();
  });
});
