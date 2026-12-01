/**
 * The **expand contract** — what a board asks of its host to grow the graph
 * around a node, page by page.
 *
 * The board owns everything on the canvas (the menus, the merge, the ledger of
 * what each expand added, Collapse, the status line, undo); the host only
 * answers two questions about its data through an {@link ExpandSource}:
 *
 * | Call | Answers | Used by |
 * |---|---|---|
 * | `options(canvasId, nodeId)` | which edge types lead away from the node, each way, and how many | *Expand along ▸* |
 * | `neighbours(req)` | one page of the node's neighbours, with the edges between | every expand, *More 25* |
 *
 * `via` is exactly an edge's `type` as it appears in the canvas's `GraphData`.
 */

import type { GraphData } from '@invana/graph';

/** Which way an expand walks from a node: its outgoing edges, its incoming ones, or both. */
export type ExpandDirection = 'out' | 'in' | 'both';

/** One row of *Expand along*: an edge type (or stitch) and direction around a node, counted by the host. */
export interface ExpandOption {
  /** The edge type walked — an edge's `type` as the canvas has it. */
  via: string;
  /** How the edge type reads to people in the menu and the status line; `via` when absent. */
  name?: string;
  /** Out of the node, or into it. */
  direction: 'out' | 'in';
  /** The type of the nodes at the far end. */
  to: string;
  /** How many neighbours lie that way. */
  count: number;
  /** A stitch — a link the model draws between types rather than a stored edge. */
  stitch?: boolean;
}

/** One page of neighbours, asked of {@link ExpandSource.neighbours}. */
export interface ExpandRequest {
  /** The board canvas the node is on (`AppCanvasPanel`'s `canvasId`). */
  canvasId: string;
  /** The node expanded. */
  nodeId: string;
  direction: ExpandDirection;
  /** Only along this edge type; every type when absent. */
  via?: string;
  /** How many neighbours earlier pages already returned — `0` for the first page. */
  after: number;
  /** Page size: at most this many neighbours. */
  limit: number;
}

/** A page of neighbours: the node, its neighbours and the edges between, as GraphData; `next` is the `after` of the next page, null at the end. */
export interface ExpandPage {
  data: GraphData;
  next: number | null;
}

/** The host's side of expanding — see the module doc. */
export interface ExpandSource {
  options(canvasId: string, nodeId: string): Promise<ExpandOption[]>;
  neighbours(req: ExpandRequest): Promise<ExpandPage>;
  /** How an edge type (`via`) reads to people in the edge menu and the status line; `via` itself when absent. */
  name?(via: string): string;
}

/** Neighbours fetched per node per page. */
export const EXPAND_PAGE_SIZE = 25;
