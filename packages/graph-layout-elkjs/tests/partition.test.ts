/**
 * `partition` pins each node to its column, read off the record as data.
 *
 * Runs the in-process ELK build (no `Worker` under Node) against an unmounted
 * `GraphLayer`, so the store and style resolution are real and nothing renders.
 */
import { describe, expect, it } from 'vitest';
import { GraphLayer } from '@invana/graph';
import { ElkLayout } from '../src';

const LANES = { map: { a: 0, b: 1, c: 2 }, bind: 'data.lane' } as const;

/** Each node in its lane; one edge runs back from lane `c` to lane `a`, and `c3` has no edge at all. */
function graph(): GraphLayer {
  const layer = new GraphLayer({ id: 'graph', options: {} });
  layer.store.addData({
    nodes: [
      { id: 'a1', type: 'n', data: { lane: 'a' } },
      { id: 'a2', type: 'n', data: { lane: 'a' } },
      { id: 'b1', type: 'n', data: { lane: 'b' } },
      { id: 'c1', type: 'n', data: { lane: 'c' } },
      { id: 'c2', type: 'n', data: { lane: 'c' } },
      // On its own: ELK would lay it out as a component of one, in column 0.
      { id: 'c3', type: 'n', data: { lane: 'c' } },
    ],
    edges: [
      // a2 has no edge into lane b: without columns ELK would put it beside c1.
      { id: 'e1', source: 'a1', target: 'b1' },
      { id: 'e2', source: 'b1', target: 'c1' },
      { id: 'e3', source: 'a2', target: 'c2' },
      { id: 'e4', source: 'c2', target: 'a1' },
    ],
  });
  return layer;
}

const x = (layer: GraphLayer, id: string) => layer.store.getPosition(id)!.x;

describe('ElkLayout partition', () => {
  it('keeps every node in its column, left to right, even across a back edge', async () => {
    const layer = graph();
    await new ElkLayout({ direction: 'RIGHT', partition: LANES, transition: false }).apply(layer);
    expect(x(layer, 'a1')).toBeCloseTo(x(layer, 'a2'), 0);
    expect(x(layer, 'c1')).toBeCloseTo(x(layer, 'c2'), 0);
    expect(x(layer, 'c3')).toBeCloseTo(x(layer, 'c1'), 0);
    expect(x(layer, 'a1')).toBeLessThan(x(layer, 'b1'));
    expect(x(layer, 'b1')).toBeLessThan(x(layer, 'c1'));
  });

  it('keeps an empty column open, so the columns after it do not close up', async () => {
    const layer = graph();
    const map = { a: 0, empty: 1, b: 2, c: 3 };
    await new ElkLayout({ direction: 'RIGHT', partition: LANES, transition: false }).apply(layer);
    const closed = x(layer, 'b1') - x(layer, 'a1');
    await new ElkLayout({ direction: 'RIGHT', partition: { bind: 'data.lane', map }, transition: false }).apply(layer);
    expect(x(layer, 'b1') - x(layer, 'a1')).toBeGreaterThan(closed);
    expect(layer.store.getNode('__partition:1')).toBeUndefined();
  });

  it('is ignored by an algorithm other than layered', async () => {
    const layer = graph();
    await expect(
      new ElkLayout({ algorithm: 'stress', partition: LANES, transition: false }).apply(layer),
    ).resolves.not.toThrow();
  });
});
