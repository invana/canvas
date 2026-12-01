/**
 * What each expand added, and what a Collapse takes back — pure bookkeeping
 * over a read-only view of the graph, so it tests without a canvas.
 *
 * **The ledger.** Per expanded node, the nodes and edges its expands brought
 * in — only those that were not on the canvas already. It is read through the
 * canvas: an id no longer on it counts for nothing, so an undo, a redo or a
 * new graph never leaves it stale.
 *
 * **The collapse rule.** Collapsing a node takes back what its expands added,
 * and, for each added node that was itself expanded, what that one added —
 * and so on down. A node among those stays when an edge links it to a node
 * that stays (anything not being taken back, other than the collapsing node);
 * a node linked to one that stays, stays too. What stays is no longer counted
 * as added by anyone. The edges the expands added go with it, except one
 * between two nodes that both stay, neither of them collapsing.
 */

import type { GraphData, GraphEdge, GraphNode } from '@invana/graph';

/** The read-only slice of a graph store the ledger needs. `GraphStore` is one. */
export interface GraphView {
  hasNode(id: string): boolean;
  hasEdge(id: string): boolean;
  /** Every edge touching the node, either way. */
  edgesOf(nodeId: string): Iterable<Pick<GraphEdge, 'id' | 'source' | 'target'>>;
}

/** What a collapse of some nodes would do. */
export interface CollapsePlan {
  /** Nodes their expands added that are still on the canvas — the "of M". */
  added: string[];
  /** Nodes it removes — the "N". */
  removeNodes: string[];
  /** Edges it removes: those the expands added, and every edge of a removed node. */
  removeEdges: string[];
  /** Added nodes that stay, each with one node that keeps it. */
  kept: Array<{ id: string; linkedTo: string }>;
}

/**
 * The records among `pages` not on the canvas yet — each once, nodes first.
 * An edge is kept only when both its ends are on the canvas or arrive with it.
 */
export function newRecords(view: GraphView, pages: readonly GraphData[]): { nodes: GraphNode[]; edges: GraphEdge[] } {
  const nodes = new Map<string, GraphNode>();
  const edges = new Map<string, GraphEdge>();
  for (const page of pages) {
    for (const n of page.nodes) if (!view.hasNode(n.id) && !nodes.has(n.id)) nodes.set(n.id, n);
  }
  const present = (id: string) => view.hasNode(id) || nodes.has(id);
  for (const page of pages) {
    for (const e of page.edges) {
      if (view.hasEdge(e.id) || edges.has(e.id)) continue;
      if (present(e.source) && present(e.target)) edges.set(e.id, e);
    }
  }
  return { nodes: [...nodes.values()], edges: [...edges.values()] };
}

/** Per expanded node, what its expands added. See the module doc. */
export class ExpandLedger {
  private readonly byOrigin = new Map<string, { nodes: Set<string>; edges: Set<string> }>();

  /** Note that expanding `origin` added these nodes and edges. */
  record(origin: string, nodeIds: Iterable<string>, edgeIds: Iterable<string>): void {
    let entry = this.byOrigin.get(origin);
    if (!entry) this.byOrigin.set(origin, (entry = { nodes: new Set(), edges: new Set() }));
    for (const id of nodeIds) entry.nodes.add(id);
    for (const id of edgeIds) entry.edges.add(id);
  }

  /** These nodes are no longer anyone's additions. */
  forget(nodeIds: Iterable<string>): void {
    const ids = [...nodeIds];
    for (const entry of this.byOrigin.values()) for (const id of ids) entry.nodes.delete(id);
  }

  /** Forget everything. */
  clear(): void {
    this.byOrigin.clear();
  }

  /** What collapsing `origins` would remove and keep, read against `view` now. */
  plan(view: GraphView, origins: readonly string[]): CollapsePlan {
    const collapsing = new Set(origins);
    const candidates = new Set<string>();
    const ledgerEdges = new Set<string>();
    const queue = [...origins];
    const seen = new Set<string>();
    while (queue.length > 0) {
      const origin = queue.shift()!;
      if (seen.has(origin)) continue;
      seen.add(origin);
      const entry = this.byOrigin.get(origin);
      if (!entry) continue;
      for (const id of entry.edges) if (view.hasEdge(id)) ledgerEdges.add(id);
      for (const id of entry.nodes) {
        if (!view.hasNode(id) || collapsing.has(id) || candidates.has(id)) continue;
        candidates.add(id);
        queue.push(id);
      }
    }

    // Fixed point: a candidate linked to a node that stays (not collapsing) stays.
    const kept = new Map<string, string>();
    const stays = (id: string) => !collapsing.has(id) && (!candidates.has(id) || kept.has(id));
    for (let changed = true; changed; ) {
      changed = false;
      for (const id of candidates) {
        if (kept.has(id)) continue;
        for (const e of view.edgesOf(id)) {
          const other = e.source === id ? e.target : e.source;
          if (other !== id && stays(other)) {
            kept.set(id, other);
            changed = true;
            break;
          }
        }
      }
    }

    const removeNodes = [...candidates].filter((id) => !kept.has(id));
    const removed = new Set(removeNodes);
    const removeEdges = new Set<string>();
    for (const id of removeNodes) for (const e of view.edgesOf(id)) removeEdges.add(e.id);
    for (const nodeId of [...origins, ...kept.keys()]) {
      for (const e of view.edgesOf(nodeId)) {
        if (!ledgerEdges.has(e.id)) continue;
        // An added edge goes unless both ends stay and neither is collapsing.
        const ends = [e.source, e.target];
        if (ends.some((end) => collapsing.has(end) || removed.has(end))) removeEdges.add(e.id);
      }
    }
    return {
      added: [...candidates],
      removeNodes,
      removeEdges: [...removeEdges],
      kept: [...kept].map(([id, linkedTo]) => ({ id, linkedTo })),
    };
  }
}
