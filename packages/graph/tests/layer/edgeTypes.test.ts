/**
 * `edgeTypes` styles an edge by its `type`: over the layer template, under the
 * edge's own `style`. Runs against an unmounted `GraphLayer`, so the store and
 * style resolution are real and nothing renders.
 */
import { describe, expect, it } from 'vitest';
import { GraphLayer } from '../../src';

function layer(): GraphLayer {
  const graph = new GraphLayer({
    id: 'graph',
    options: {
      edge: { style: { strokeColor: 0x111111, strokeWidth: 1, shape: { pathType: 'bezier' } } },
      edgeTypes: {
        blocked: { strokeColor: 0xdc2626, strokeWidth: 2, strokeDashArray: [5, 4], shape: { sourceAnchor: 'right' } },
      },
    },
  });
  graph.store.addData({
    nodes: [{ id: 'a', type: 'n' }, { id: 'b', type: 'n' }],
    edges: [
      { id: 'typed', source: 'a', target: 'b', type: 'blocked' },
      { id: 'own', source: 'a', target: 'b', type: 'blocked', style: { strokeWidth: 3 } },
      { id: 'plain', source: 'a', target: 'b', type: 'other' },
    ],
  });
  return graph;
}

const style = (graph: GraphLayer, id: string) => graph.resolveEdgeStyle(graph.store.getEdge(id)!);

describe('GraphLayer edgeTypes', () => {
  it('lays the type over the template and under the edge’s own style', () => {
    const graph = layer();
    expect(style(graph, 'typed')).toMatchObject({ strokeColor: 0xdc2626, strokeWidth: 2, strokeDashArray: [5, 4] });
    expect(style(graph, 'typed').shape).toMatchObject({ pathType: 'bezier', sourceAnchor: 'right' });
    expect(style(graph, 'own')).toMatchObject({ strokeColor: 0xdc2626, strokeWidth: 3 });

    graph.setOptions({ edgeTypes: { other: { strokeColor: 0x2563eb } } });
    expect(style(graph, 'plain').strokeColor).toBe(0x2563eb);
    expect(style(graph, 'typed').strokeColor).toBe(0xdc2626);
  });

  it('leaves an edge of an unlisted type on the template', () => {
    const graph = layer();
    expect(style(graph, 'plain')).toMatchObject({ strokeColor: 0x111111, strokeWidth: 1 });
    expect(style(graph, 'plain').strokeDashArray).toBeUndefined();
  });
});
