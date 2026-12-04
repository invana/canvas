/**
 * `LanesLayer` against the headless canvas: one band per lane, tiled left to
 * right, all the graph's height; an empty lane still gets a band.
 */
import { beforeAll, describe, expect, it } from 'vitest';
import { Canvas, HeadlessRenderer } from '@invana/canvas';

import { GraphLayer } from '../../src/layer/GraphLayer';
import { LanesLayer } from '../../src/layer/LanesLayer';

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
    getContext: () => ({
      font: '',
      measureText: (t: string) => ({ width: t.length * 7, actualBoundingBoxAscent: 8, actualBoundingBoxDescent: 2, fontBoundingBoxAscent: 10, fontBoundingBoxDescent: 3 }),
    }),
  });
  g['document'] ??= { createElement: element };
});

const LANES = [
  { key: 'a', title: 'A' },
  { key: 'b', title: 'B' },
  { key: 'c', title: 'C' },
];

function mount() {
  const canvas = new Canvas();
  canvas.initWithRenderer(new HeadlessRenderer(), 800, 600);
  canvas.layers.add(
    new GraphLayer({
      id: 'graph',
      options: {
        initData: {
          nodes: [
            { id: 'a1', type: 'v', data: { lane: 'a' }, position: { x: 0, y: 0 } },
            { id: 'a2', type: 'v', data: { lane: 'a' }, position: { x: 0, y: 200 } },
            { id: 'c1', type: 'v', data: { lane: 'c' }, position: { x: 600, y: 100 } },
            { id: 'stray', type: 'v', data: { lane: 'nowhere' }, position: { x: 5000, y: 5000 } },
          ],
          edges: [],
        },
      },
    }),
  );
  const lanes = new LanesLayer({ id: 'lanes', options: { graphLayerId: 'graph', laneBy: 'data.lane', lanes: LANES, padding: 10, headerHeight: 20 } });
  canvas.layers.add(lanes);
  canvas.layers.mountAll();
  lanes.tickAnimations(16);
  return { canvas, lanes };
}

describe('LanesLayer', () => {
  it('tiles one band per lane, the whole graph high, an empty lane included', () => {
    const { lanes } = mount();
    const [a, b, c] = LANES.map((l) => lanes.laneBounds(l.key)!);
    expect(a && b && c).toBeTruthy();
    expect(a!.x + a!.width).toBeCloseTo(b!.x, 5);
    expect(b!.x + b!.width).toBeCloseTo(c!.x, 5);
    expect(a!.height).toBe(c!.height);
    // The stray node names no lane, so it stretches no band.
    expect(c!.x + c!.width).toBeLessThan(1000);
    expect(c!.y + c!.height).toBeLessThan(1000);
  });

  it('drops a lane that is no longer listed', () => {
    const { lanes } = mount();
    lanes.setOptions({ lanes: LANES.slice(0, 2) });
    lanes.tickAnimations(16);
    expect(lanes.laneBounds('c')).toBeNull();
    expect(lanes.laneBounds('a')).not.toBeNull();
  });
});
