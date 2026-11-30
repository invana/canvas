/**
 * `graph.pin` · `graph.fitPinned` · `graph.onlyPinned` — over a real
 * `GraphCanvas` on the shipped `HeadlessRenderer`, no mocks.
 */
import { beforeAll, describe, expect, it } from 'vitest';
import { HeadlessRenderer } from '@invana/canvas';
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
      { id: 'a', type: 'airport', position: { x: 0, y: 0 } },
      { id: 'b', type: 'airport', position: { x: 400, y: 0 } },
      { id: 'c', type: 'airport', position: { x: 800, y: 0 } },
    ],
    edges: [],
  });
  layer.store.flush();
  return { canvas, layer, store: layer.store };
}

const dimmed = (store: GraphLayer['store'], id: string): boolean => store.hasNodeState(id, 'dimmed');

describe('pinned commands', () => {
  it('pins and unpins a target node, and Only pinned dims the rest and restores them', () => {
    const { canvas, store } = makeCanvas();
    const c = canvas.commands;

    c.run('graph.pin', { target: { kind: 'node', id: 'a' } });
    expect([...store.pinnedIds()]).toEqual(['a']);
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
    expect(store.isPinned('a')).toBe(false);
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
});
