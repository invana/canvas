/**
 * An {@link ExpandSource} over a graph held in memory — for stories, tests and
 * hosts whose whole graph is already in the page.
 *
 * ```ts
 * <ExplorerApp data={firstAnswer} expand={memoryExpandSource(wholeGraph)} />
 * ```
 *
 * `options` groups the node's edges by type, direction and the far node's
 * type; `neighbours` pages the distinct neighbours in edge order and returns
 * them with the node and every edge among them.
 */

import type { GraphData, GraphEdge, GraphNode } from '@invana/graph';

import type { ExpandOption, ExpandPage, ExpandRequest, ExpandSource } from './types';

/** An {@link ExpandSource} answering from `data`. `delayMs` waits before each answer, as a network would. */
export function memoryExpandSource(data: GraphData, opts: { delayMs?: number } = {}): ExpandSource {
  const nodes = new Map<string, GraphNode>(data.nodes.map((n) => [n.id, n]));
  const wait = () => new Promise<void>((resolve) => setTimeout(resolve, opts.delayMs ?? 0));
  const typeOf = (id: string) => String(nodes.get(id)?.type ?? '');

  /** The node's edges a request walks, each with the neighbour at its far end. */
  const walk = (nodeId: string, direction: ExpandRequest['direction'], via?: string) =>
    data.edges.flatMap((e): Array<{ edge: GraphEdge; other: string; dir: 'out' | 'in' }> => {
      if (via !== undefined && e.type !== via) return [];
      const out = e.source === nodeId && direction !== 'in' ? [{ edge: e, other: e.target, dir: 'out' as const }] : [];
      const inn = e.target === nodeId && direction !== 'out' ? [{ edge: e, other: e.source, dir: 'in' as const }] : [];
      return [...out, ...inn];
    });

  return {
    async options(_canvasId: string, nodeId: string): Promise<ExpandOption[]> {
      await wait();
      const rows = new Map<string, ExpandOption & { seen: Set<string> }>();
      for (const { edge, other, dir } of walk(nodeId, 'both')) {
        const key = `${edge.type}\u0000${dir}\u0000${typeOf(other)}`;
        const row = rows.get(key) ?? { via: String(edge.type), direction: dir, to: typeOf(other), count: 0, seen: new Set<string>() };
        if (!row.seen.has(other)) {
          row.seen.add(other);
          row.count++;
        }
        rows.set(key, row);
      }
      return [...rows.values()].map(({ via, direction, to, count }) => ({ via, direction, to, count }));
    },

    async neighbours(req: ExpandRequest): Promise<ExpandPage> {
      await wait();
      const all = [...new Set(walk(req.nodeId, req.direction, req.via).map((w) => w.other))];
      const page = all.slice(req.after, req.after + req.limit);
      const ids = new Set([req.nodeId, ...page]);
      const end = req.after + page.length;
      return {
        data: {
          nodes: [...ids].flatMap((id) => (nodes.has(id) ? [nodes.get(id)!] : [])),
          edges: data.edges.filter((e) => ids.has(e.source) && ids.has(e.target)),
        },
        next: end < all.length ? end : null,
      };
    },
  };
}
