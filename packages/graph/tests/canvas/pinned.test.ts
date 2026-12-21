/**
 * The board's pinned set — `graph.pin` · `graph.fitPinned` · `graph.pinnedCount` ·
 * `graph.onlyPinned` and the `pinned` state — over a real `GraphCanvas` on the
 * shipped `HeadlessRenderer`, no mocks. The set lives in `view.definition.pinned`
 * and never locks a node's position (`GraphNode.locked`).
 * See `docs/rfcs/feat/2026-12-21-pinning-a-node-also-freezes-it.md` (V3, V4).
 */
import { beforeAll, describe, expect, it } from 'vitest';
import { HeadlessRenderer, exportCanvasState, importCanvasState } from '@invana/canvas';
import { GraphCanvas } from '../../src/canvas/GraphCanvas';
import { GraphLayer } from '../../src/layer/GraphLayer';
import { PINNED_STATE } from '../../src/layer/types';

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
      { id: 'c', type: 'airport', position: { x: 800, y: 0 } },
    ],
    edges: [],
  });
  layer.store.flush();
  canvas.history.clear();
  return { canvas, layer, store: layer.store };
}

const dimmed = (store: GraphLayer['store'], id: string): boolean => store.hasNodeState(id, 'dimmed');
const pinnedState = (store: GraphLayer['store'], id: string): boolean => store.hasNodeState(id, PINNED_STATE);
const pinnedSet = (canvas: GraphCanvas): readonly string[] | undefined =>
  canvas.store.view.getState().definition.pinned['graph'];

describe('pinned set', () => {
  it('pins and unpins a target node, and Only pinned dims the rest and restores them', () => {
    const { canvas, store } = makeCanvas();
    const c = canvas.commands;

    c.run('graph.pin', { target: { kind: 'node', id: 'a' } });
    expect(pinnedSet(canvas)).toEqual(['a']);
    expect(c.isActive('graph.pin', { target: { kind: 'node', id: 'a' } })).toBe(true);
    expect(c.value('graph.pinnedCount')).toBe('1');

    // Show all pinned moves the camera onto the pinned nodes.
    const zoomBefore = canvas.camera.scale;
    expect(c.run('graph.fitPinned')).toBe(true);
    expect(canvas.camera.scale).not.toBe(zoomBefore);

    c.run('graph.onlyPinned');
    expect(c.isActive('graph.onlyPinned')).toBe(true);
    expect(['a', 'b', 'c'].map((id) => dimmed(store, id))).toEqual([false, true, true]);

    // A pin made while Only pinned is on lifts that node out of the dim.
    c.run('graph.pin', { target: { kind: 'node', id: 'b' } });
    expect(dimmed(store, 'b')).toBe(false);

    c.run('graph.onlyPinned');
    expect(['a', 'b', 'c'].some((id) => dimmed(store, id))).toBe(false);

    c.run('graph.pin', { target: { kind: 'node', id: 'a' } });
    expect(pinnedSet(canvas)).toEqual(['b']);
    canvas.destroy();
  });

  it('Show all pinned is disabled and does nothing while nothing is pinned', () => {
    const { canvas } = makeCanvas();
    const before = [canvas.camera.scale, canvas.camera.x, canvas.camera.y];
    expect(canvas.commands.isEnabled('graph.fitPinned')).toBe(false);
    expect(canvas.commands.run('graph.fitPinned')).toBe(false);
    expect([canvas.camera.scale, canvas.camera.x, canvas.camera.y]).toEqual(before);
    expect(canvas.commands.value('graph.pinnedCount')).toBeNull();
    canvas.destroy();
  });

  it('a pinned node carries the pinned state and is not locked', () => {
    const { canvas, store } = makeCanvas();
    canvas.commands.run('graph.pin', { target: { kind: 'node', id: 'a' } });
    store.flush();
    expect(pinnedState(store, 'a')).toBe(true);
    expect(pinnedState(store, 'b')).toBe(false);
    expect(store.isLocked('a')).toBe(false);
    expect([...store.lockedIds()]).toEqual([]);

    // Locking is its own thing: a locked node is not pinned.
    store.setLocked('c', true);
    expect(pinnedSet(canvas)).toEqual(['a']);
    expect(canvas.commands.value('graph.pinnedCount')).toBe('1');

    canvas.commands.run('graph.pin', { target: { kind: 'node', id: 'a' } });
    store.flush();
    expect(pinnedState(store, 'a')).toBe(false);
    canvas.destroy();
  });

  it('keeps an id whose node leaves the data, and pins the node again when it returns', () => {
    const { canvas, store } = makeCanvas();
    canvas.commands.run('graph.pin', { target: { kind: 'node', id: 'b' } });
    store.removeNode('b');
    store.flush();
    expect(pinnedSet(canvas)).toEqual(['b']);
    expect(canvas.commands.value('graph.pinnedCount')).toBeNull();
    expect(canvas.commands.isEnabled('graph.fitPinned')).toBe(false);

    store.addNode({ id: 'b', type: 'airport', position: { x: 400, y: 0 } });
    store.flush();
    expect(pinnedState(store, 'b')).toBe(true);
    expect(canvas.commands.value('graph.pinnedCount')).toBe('1');
    canvas.destroy();
  });

  it('with no target and nothing selected, pins the hovered node', () => {
    const { canvas } = makeCanvas();
    expect(canvas.commands.isEnabled('graph.pin')).toBe(false);
    canvas.store.view.update((s) => void (s.interaction.hover = 'c'), 'test:hover');
    expect(canvas.commands.isEnabled('graph.pin')).toBe(true);
    canvas.commands.run('graph.pin');
    expect(pinnedSet(canvas)).toEqual(['c']);
    canvas.destroy();
  });

  it('a pin is one undo step', () => {
    const { canvas, store } = makeCanvas();
    canvas.commands.run('graph.pin', { target: { kind: 'node', id: 'a' } });
    expect(canvas.history.canUndo()).toBe(true);
    canvas.commands.run('history.undo');
    store.flush();
    expect(pinnedSet(canvas) ?? []).toEqual([]);
    expect(pinnedState(store, 'a')).toBe(false);
    canvas.destroy();
  });

  it('is saved with the board: export, then import into a fresh canvas, keeps the set', () => {
    const { canvas } = makeCanvas();
    canvas.commands.run('graph.pin', { target: { kind: 'node', id: 'a' } });
    const snapshot = exportCanvasState(canvas);
    expect(snapshot.view.definition.pinned).toEqual({ graph: ['a'] });
    canvas.destroy();

    const { canvas: next, store } = makeCanvas();
    importCanvasState(next, snapshot);
    store.flush();
    expect(pinnedSet(next)).toEqual(['a']);
    expect(pinnedState(store, 'a')).toBe(true);
    next.destroy();
  });
});
