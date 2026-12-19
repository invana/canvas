/**
 * `packGroups` packs the group frames in a block (`rectpacking`) instead of one
 * layered row, each frame still laying its members out `layered`.
 *
 * Runs the in-process ELK build (no `Worker` under Node) against an unmounted
 * `GraphLayer`: the store and style resolution are real, nothing renders.
 */
import { describe, expect, it } from 'vitest';
import { GraphLayer } from '@invana/graph';
import { ElkLayout } from '../src';

const FRAME = { group: { autoFit: true, padding: 30, headerHeight: 28 } };
const SIZE = { width: 264, height: 116 };

/** Four frames of three types each, chained inside, with edges across frames. */
function frames(orth = false): GraphLayer {
  const layer = new GraphLayer({ id: 'graph', options: orth ? { edge: { style: { shape: { pathType: 'orth' } } } } : {} });
  layer.store.addData({
    nodes: [
      { id: 'F1', style: FRAME },
      { id: 'F2', style: FRAME },
      { id: 'F3', style: FRAME },
      { id: 'F4', style: FRAME },
      { id: 'a1', parentId: 'F1' },
      { id: 'a2', parentId: 'F1' },
      { id: 'a3', parentId: 'F1' },
      { id: 'b1', parentId: 'F2' },
      { id: 'b2', parentId: 'F2' },
      { id: 'b3', parentId: 'F2' },
      { id: 'c1', parentId: 'F3' },
      { id: 'c2', parentId: 'F3' },
      { id: 'c3', parentId: 'F3' },
      { id: 'd1', parentId: 'F4' },
      { id: 'd2', parentId: 'F4' },
      { id: 'd3', parentId: 'F4' },
    ],
    edges: [
      { id: 'a12', source: 'a1', target: 'a2' },
      { id: 'a23', source: 'a2', target: 'a3' },
      { id: 'b12', source: 'b1', target: 'b2' },
      { id: 'b23', source: 'b2', target: 'b3' },
      { id: 'c12', source: 'c1', target: 'c2' },
      { id: 'c23', source: 'c2', target: 'c3' },
      { id: 'd12', source: 'd1', target: 'd2' },
      { id: 'd23', source: 'd2', target: 'd3' },
      // Across frames: in one layered problem these chain the frames into a row.
      { id: 'ab', source: 'a3', target: 'b1' },
      { id: 'bc', source: 'b3', target: 'c1' },
      { id: 'cd', source: 'c3', target: 'd1' },
    ],
  });
  return layer;
}

const MEMBERS = ['a1', 'a2', 'a3', 'b1', 'b2', 'b3', 'c1', 'c2', 'c3', 'd1', 'd2', 'd3'];

function extent(layer: GraphLayer, ids: readonly string[]) {
  const ps = ids.map((id) => layer.store.getPosition(id)!);
  const xs = ps.map((p) => p.x);
  const ys = ps.map((p) => p.y);
  return { w: Math.max(...xs) - Math.min(...xs) + SIZE.width, h: Math.max(...ys) - Math.min(...ys) + SIZE.height };
}

const opts = { direction: 'RIGHT', defaultNodeSize: SIZE, nodeSpacing: 90, layerSpacing: 200, transition: false } as const;

describe('ElkLayout packGroups', () => {
  it('packs four frames into a block near the aspect ratio, where one layered problem draws a row', async () => {
    const row = frames();
    await new ElkLayout(opts).apply(row);
    const r = extent(row, MEMBERS);
    const block = frames();
    await new ElkLayout({ ...opts, packGroups: true }).apply(block);
    const b = extent(block, MEMBERS);
    expect(r.w / r.h).toBeGreaterThan(4);
    expect(b.w / b.h).toBeLessThan(r.w / r.h / 2);
    expect(b.w / b.h).toBeGreaterThan(0.8);
    expect(b.w / b.h).toBeLessThan(3);
  });

  it('keeps each frame laid out along the direction, and the first frame top-left', async () => {
    const layer = frames();
    await new ElkLayout({ ...opts, packGroups: true }).apply(layer);
    const p = (id: string) => layer.store.getPosition(id)!;
    expect(p('a1').x).toBeLessThan(p('a2').x);
    expect(p('a2').x).toBeLessThan(p('a3').x);
    expect(p('a1').y).toBeCloseTo(p('a3').y, 0);
    const minX = Math.min(...MEMBERS.map((id) => p(id).x));
    const minY = Math.min(...MEMBERS.map((id) => p(id).y));
    expect(p('a1').x).toBeCloseTo(minX, 0);
    expect(p('a1').y).toBeCloseTo(minY, 0);
  });

  it('routes the edges inside a frame in absolute coordinates with edgeRouting', async () => {
    const layer = frames(true);
    await new ElkLayout({ ...opts, packGroups: true, edgeRouting: 'ORTHOGONAL' }).apply(layer);
    const shape = layer.resolveEdgeStyle(layer.store.getEdge('b12')!).shape ?? {};
    expect(shape.waypoints?.length ?? 0).toBeGreaterThanOrEqual(2);
    const start = shape.waypoints![0]!;
    const b1 = layer.store.getPosition('b1')!;
    expect(Math.abs(start.x - b1.x)).toBeLessThan(SIZE.width);
    expect(Math.abs(start.y - b1.y)).toBeLessThan(SIZE.height);
  });

  it('changes nothing on a graph without frames (control)', async () => {
    const flat = () => {
      const layer = new GraphLayer({ id: 'graph', options: {} });
      layer.store.addData({
        nodes: [{ id: 'x' }, { id: 'y' }, { id: 'z' }],
        edges: [
          { id: 'xy', source: 'x', target: 'y' },
          { id: 'yz', source: 'y', target: 'z' },
        ],
      });
      return layer;
    };
    const plain = flat();
    await new ElkLayout(opts).apply(plain);
    const packed = flat();
    await new ElkLayout({ ...opts, packGroups: true }).apply(packed);
    for (const id of ['x', 'y', 'z']) expect(packed.store.getPosition(id)).toEqual(plain.store.getPosition(id));
  });
});
