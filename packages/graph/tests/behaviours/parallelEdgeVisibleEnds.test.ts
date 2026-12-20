/**
 * F41 (RFC feat-2026-12-18 · V27): `ParallelEdgeBehaviour` with
 * `byVisibleEnds` fans the edges a collapse re-routes onto the same two frames,
 * and puts their shapes back on expand; without it nothing changes (control).
 */
import { beforeAll, describe, expect, it } from 'vitest';
import { Canvas, HeadlessRenderer } from '@invana/canvas';
import { GraphLayer } from '../../src/layer/GraphLayer';
import { ParallelEdgeBehaviour } from '../../src/behaviours/ParallelEdgeBehaviour';
import { COLLAPSED_STATE } from '../../src/layer/types';

beforeAll(() => {
  const g = globalThis as Record<string, unknown>;
  function FakeCtx2D(): void {}
  FakeCtx2D.prototype.letterSpacing = '';
  g['CanvasRenderingContext2D'] = FakeCtx2D;
  const element = (): unknown => ({
    style: {},
    addEventListener: () => {},
    removeEventListener: () => {},
    getBoundingClientRect: () => ({ x: 0, y: 0, width: 800, height: 600, top: 0, left: 0 }),
    getContext: () => ({ font: '', measureText: (t: string) => ({ width: t.length * 7, actualBoundingBoxAscent: 8, actualBoundingBoxDescent: 2, fontBoundingBoxAscent: 10, fontBoundingBoxDescent: 3 }) }),
  });
  g['document'] ??= { createElement: element };
});

const FRAME = { shape: { kind: 'rect' as const, width: 80, height: 60 }, group: { autoFit: true, padding: 20 } };

function mount(byVisibleEnds: boolean) {
  const canvas = new Canvas();
  canvas.initWithRenderer(new HeadlessRenderer(), 800, 600);
  const layer = new GraphLayer({
    id: 'graph',
    options: {
      initData: {
        nodes: [
          { type: 'node', id: 'A', position: { x: 0, y: 0 }, style: FRAME },
          { type: 'node', id: 'a1', parentId: 'A', position: { x: -40, y: 0 } },
          { type: 'node', id: 'a2', parentId: 'A', position: { x: 40, y: 0 } },
          { type: 'node', id: 'B', position: { x: 400, y: 0 }, style: FRAME },
          { type: 'node', id: 'b1', parentId: 'B', position: { x: 360, y: 0 } },
          { type: 'node', id: 'b2', parentId: 'B', position: { x: 440, y: 0 } },
        ],
        edges: [
          { id: 'e1', type: 'edge', source: 'a1', target: 'b1' },
          { id: 'e2', type: 'edge', source: 'a2', target: 'b2' },
        ],
      },
    },
  });
  canvas.layers.add(layer);
  canvas.layers.mountAll();
  const fan = new ParallelEdgeBehaviour({ id: 'fan', targetLayerId: 'graph', byVisibleEnds, enabled: true });
  canvas.behaviours.register(fan);
  const settle = () => { layer.store.flush(); layer.flush(); fan.recompute(); layer.store.flush(); };
  settle();
  const waypoints = (id: string) => JSON.stringify((layer.store.getEdge(id)!.style as { shape?: { waypoints?: unknown } } | undefined)?.shape?.waypoints ?? null);
  const collapse = (on: boolean) => {
    layer.store.setNodeState('A', COLLAPSED_STATE, on);
    layer.store.setNodeState('B', COLLAPSED_STATE, on);
    settle();
  };
  return { waypoints, collapse };
}

describe('ParallelEdgeBehaviour byVisibleEnds', () => {
  it('leaves edges alone on collapse without the option (control)', () => {
    const m = mount(false);
    m.collapse(true);
    expect(m.waypoints('e1')).toBe('null');
    expect(m.waypoints('e2')).toBe('null');
  });

  it('fans the edges re-routed onto the same two frames, and puts them back on expand', () => {
    const m = mount(true);
    expect(m.waypoints('e1')).toBe('null');
    m.collapse(true);
    expect(m.waypoints('e1')).not.toBe(m.waypoints('e2'));
    m.collapse(false);
    expect(m.waypoints('e1')).toBe('null');
    expect(m.waypoints('e2')).toBe('null');
  });
});
