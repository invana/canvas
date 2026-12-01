/**
 * `ExpandController` — one board canvas's expanding and collapsing, over a
 * host's {@link ExpandSource}.
 *
 * | Does | How |
 * |---|---|
 * | expand nodes (out · in · both, along a type) | fetches one page per node, appends what is new — never replacing the graph — as **one history entry** written as `engine` (so it is undoable and never "unsaved") |
 * | mark what arrived | the `added` state while the status shows, when the graph layer draws one; else selects it |
 * | say what happened | a {@link ExpandStatusState} with *More 25* (the next pages) and *Undo* |
 * | collapse | takes back what the node's expands added, by the {@link ExpandLedger} rule; one history entry |
 * | *Expand along* rows | the node's options, fetched once per menu opening |
 *
 * *Undo* on the status undoes the step through `canvas.history` when it is
 * still the newest undoable entry; otherwise it writes the inverse as a new one.
 * The controller holds no React; `useExpand` binds it to a board.
 */

import type { Canvas } from '@invana/canvas';
import {
  type ClickSelectBehaviour,
  type GraphCanvas,
  type GraphEdge,
  type GraphLayer,
  type GraphNode,
  type GraphStore,
  readableLabel,
} from '@invana/graph';

import { type CollapsePlan, ExpandLedger, newRecords } from './ledger';
import { EXPAND_PAGE_SIZE, type ExpandDirection, type ExpandOption, type ExpandPage, type ExpandSource } from './types';

/** The *Expand along* rows of one node, as fetched. */
export type ExpandOptionsState =
  | { status: 'loading' }
  | { status: 'ready'; options: ExpandOption[] }
  | { status: 'error'; message: string };

/** One expand: these nodes, this way, maybe along one edge type. */
export interface ExpandAsk {
  nodeIds: readonly string[];
  direction: ExpandDirection;
  /** Only along this edge type. */
  via?: string;
  /** How `via` reads to people; `via` when absent. */
  name?: string;
  /** The far nodes' type, when known — names what was added ("12 airport"). */
  to?: string;
}

/** The board's one status line about expanding. */
export interface ExpandStatusState {
  /** Bumps per status, so a view can restart its timer. */
  id: number;
  tone: 'busy' | 'info' | 'error';
  text: string;
  /** *More 25*: the next page of each node that has one. */
  more?: () => void;
  undo?: () => void;
}

export interface ExpandControllerOptions {
  /** The host's source, read at call time. */
  source: () => ExpandSource | undefined;
  /** The board canvas's id, read at call time. */
  canvasId: () => string;
  /** Default `'graph'`. */
  layerId?: string;
  /** Default `'click-select'`. */
  selectId?: string;
  /** How long a settled status shows, ms. Default `8000`. */
  statusMs?: number;
}

/** What a finished step can take back. */
type Step =
  | { kind: 'expand'; entryId: string | undefined; nodeIds: string[]; edgeIds: string[] }
  | { kind: 'collapse'; entryId: string | undefined; nodes: GraphNode[]; edges: GraphEdge[] };

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
const message = (e: unknown) => (e instanceof Error ? e.message : String(e));

/** See the module doc. */
export class ExpandController {
  readonly ledger = new ExpandLedger();
  private readonly options = new Map<string, ExpandOptionsState>();
  private readonly listeners = new Set<() => void>();
  private _version = 0;
  private _status: ExpandStatusState | null = null;
  private _busy = false;
  private nextStatusId = 1;
  private timer: ReturnType<typeof setTimeout> | null = null;
  private marked: { nodes: string[]; edges: string[] } | null = null;
  private disposed = false;

  constructor(
    private readonly canvas: GraphCanvas,
    private readonly opts: ExpandControllerOptions,
  ) {}

  /** The graph store, or `undefined` before the layer mounts. */
  get store(): GraphStore | undefined {
    return this.canvas.layers.get<GraphLayer>(this.opts.layerId ?? 'graph')?.store;
  }

  /** Whether an expand is fetching. */
  get busy(): boolean {
    return this._busy;
  }

  get status(): ExpandStatusState | null {
    return this._status;
  }

  /** Bumps on every change — a `useSyncExternalStore` snapshot. */
  get version(): number {
    return this._version;
  }

  /** Hear every change. Returns the unsubscribe. */
  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  /** An edge type's name for people: the source's, else `via` itself. */
  nameOf(via: string): string {
    return this.opts.source()?.name?.(via) ?? via;
  }

  /** A node's name for people: its readable label, else its id. */
  label(id: string): string {
    const node = this.store?.getNode(id);
    return node ? readableLabel(node) : id;
  }

  // ─── Expand along ───────────────────────────────────────────────────────

  /** Fetch the node's *Expand along* rows afresh. */
  loadOptions(nodeId: string): void {
    const source = this.opts.source();
    if (!source) return;
    const loading: ExpandOptionsState = { status: 'loading' };
    this.options.set(nodeId, loading);
    this.changed();
    source.options(this.opts.canvasId(), nodeId).then(
      (options) => this.settleOptions(nodeId, loading, { status: 'ready', options }),
      (e: unknown) => this.settleOptions(nodeId, loading, { status: 'error', message: message(e) }),
    );
  }

  /** The node's rows as last fetched, or `undefined` when never asked. */
  optionsOf(nodeId: string): ExpandOptionsState | undefined {
    return this.options.get(nodeId);
  }

  private settleOptions(nodeId: string, asked: ExpandOptionsState, next: ExpandOptionsState): void {
    // A later opening's fetch wins over this one.
    if (this.disposed || this.options.get(nodeId) !== asked) return;
    this.options.set(nodeId, next);
    this.changed();
  }

  // ─── Expand ─────────────────────────────────────────────────────────────

  /**
   * Fetch a page of each node's neighbours (`after` per node, default the first
   * page) and append what is new as one undoable step.
   */
  async expand(ask: ExpandAsk, after?: ReadonlyMap<string, number>): Promise<void> {
    const source = this.opts.source();
    const store = this.store;
    if (!source || !store || this._busy) return;
    const nodeIds = ask.nodeIds.filter((id) => store.hasNode(id));
    if (nodeIds.length === 0) return;
    const subject = this.subject(nodeIds);
    this._busy = true;
    this.setStatus({ tone: 'busy', text: `Expanding ${subject}…` });
    const results = await Promise.allSettled(
      nodeIds.map((nodeId) =>
        source.neighbours({
          canvasId: this.opts.canvasId(),
          nodeId,
          direction: ask.direction,
          ...(ask.via !== undefined ? { via: ask.via } : {}),
          after: after?.get(nodeId) ?? 0,
          limit: EXPAND_PAGE_SIZE,
        }),
      ),
    );
    this._busy = false;
    const live = this.store;
    if (this.disposed || !live) return;

    const pages: Array<{ nodeId: string; page: ExpandPage }> = [];
    let failure: unknown;
    results.forEach((r, i) => {
      if (r.status === 'fulfilled') pages.push({ nodeId: nodeIds[i]!, page: r.value });
      else failure ??= r.reason;
    });
    if (pages.length === 0) {
      this.setStatus({ tone: 'error', text: `Could not expand ${subject} — ${message(failure)}` });
      return;
    }

    // Each node is credited with what its own page brought that no earlier page did.
    const nodes: GraphNode[] = [];
    const edges: GraphEdge[] = [];
    const taken = new Set<string>();
    for (const { nodeId, page } of pages) {
      const fresh = newRecords(live, [page.data]);
      const own = {
        nodes: fresh.nodes.filter((n) => !taken.has(n.id)),
        edges: fresh.edges.filter((e) => !taken.has(`e:${e.id}`)),
      };
      for (const n of own.nodes) taken.add(n.id);
      for (const e of own.edges) taken.add(`e:${e.id}`);
      this.ledger.record(nodeId, own.nodes.map((n) => n.id), own.edges.map((e) => e.id));
      nodes.push(...this.placeNear(live, nodeId, own.nodes));
      edges.push(...own.edges);
    }

    let entryId: string | undefined;
    if (nodes.length + edges.length > 0) {
      live.applyDelta({ added: { nodes, edges } }, { actor: 'engine', title: `expand ${subject}` });
      entryId = this.newestUndoableId();
      this.mark(nodes.map((n) => n.id), edges.map((e) => e.id));
    }

    const cursors = new Map<string, number>();
    for (const { nodeId, page } of pages) if (page.next !== null) cursors.set(nodeId, page.next);
    const step: Step = { kind: 'expand', entryId, nodeIds: nodes.map((n) => n.id), edgeIds: edges.map((e) => e.id) };
    const remaining = nodeIds.length === 1 && cursors.size === 1 ? this.remaining(nodeIds[0]!, ask, cursors.get(nodeIds[0]!)!) : undefined;
    const more = cursors.size === 0 ? '' : remaining !== undefined ? ` · ${remaining} more` : ' · more';
    const lead = nodes.length > 0 ? `Added ${nodes.length} ${this.noun(nodes.length, ask)}` : 'Nothing new';
    this.setStatus({
      tone: failure === undefined ? 'info' : 'error',
      text: `${lead} ${this.relation(ask, subject)}${more}${failure === undefined ? '' : ` — some failed: ${message(failure)}`}`,
      ...(cursors.size > 0 ? { more: () => void this.expand({ ...ask, nodeIds: [...cursors.keys()] }, cursors) } : {}),
      ...(nodes.length + edges.length > 0 ? { undo: () => this.undo(step) } : {}),
    });
  }

  /** "along ROUTE → out of DUB", "around 3 nodes". */
  private relation(ask: ExpandAsk, subject: string): string {
    const arrow = ask.direction === 'out' ? '→ ' : ask.direction === 'in' ? '← ' : '';
    const along = ask.via !== undefined ? `along ${ask.name ?? this.nameOf(ask.via)} ${arrow}` : '';
    const way = ask.direction === 'out' ? 'out of' : ask.direction === 'in' ? 'into' : 'around';
    return `${along}${way} ${subject}`;
  }

  /** What was added, named: the far type when one was asked for, else nodes. */
  private noun(n: number, ask: ExpandAsk): string {
    return ask.to !== undefined ? ask.to : n === 1 ? 'node' : 'nodes';
  }

  /** How many neighbours are still to fetch, from the node's counted options — when they were fetched. */
  private remaining(nodeId: string, ask: ExpandAsk, next: number): number | undefined {
    const state = this.options.get(nodeId);
    if (state?.status !== 'ready') return undefined;
    const counted = state.options.filter(
      (o) => !o.stitch && (ask.via === undefined || o.via === ask.via) && (ask.direction === 'both' || o.direction === ask.direction),
    );
    if (counted.length === 0) return undefined;
    return Math.max(0, counted.reduce((sum, o) => sum + o.count, 0) - next);
  }

  /** New nodes without a position start beside the node they came from, so the layout grows them out of it. */
  private placeNear(store: GraphStore, nodeId: string, nodes: GraphNode[]): GraphNode[] {
    const at = store.getPosition(nodeId);
    if (!at) return nodes;
    return nodes.map((n, i) => {
      if (n.position) return n;
      const angle = (i / Math.max(1, nodes.length)) * Math.PI * 2;
      return { ...n, position: { x: at.x + Math.cos(angle) * 60, y: at.y + Math.sin(angle) * 60 } };
    });
  }

  // ─── Collapse ───────────────────────────────────────────────────────────

  /** What collapsing these nodes would do now. */
  collapsePlan(nodeIds: readonly string[]): CollapsePlan {
    const store = this.store;
    return store ? this.ledger.plan(store, nodeIds) : { added: [], removeNodes: [], removeEdges: [], kept: [] };
  }

  /** Take back what these nodes' expands added — see {@link ExpandLedger}. One undoable step. */
  collapse(nodeIds: readonly string[]): void {
    const store = this.store;
    if (!store) return;
    const plan = this.ledger.plan(store, nodeIds);
    if (plan.removeNodes.length === 0 && plan.removeEdges.length === 0) return;
    const subject = this.subject(nodeIds);
    const nodes = plan.removeNodes.flatMap((id) => {
      const n = store.getNode(id);
      if (!n) return [];
      const position = store.getPosition(id);
      return [position ? { ...n, position: { x: position.x, y: position.y } } : n];
    });
    const edges = plan.removeEdges.flatMap((id) => store.getEdge(id) ?? []);
    this.unmark();
    store.applyDelta(
      { removed: { nodeIds: plan.removeNodes, edgeIds: plan.removeEdges } },
      { actor: 'engine', title: `collapse ${subject}` },
    );
    this.ledger.forget(plan.kept.map((k) => k.id));
    const step: Step = { kind: 'collapse', entryId: this.newestUndoableId(), nodes, edges };
    const first = plan.kept[0];
    const kept = !first
      ? ''
      : ` · ${this.label(first.id)}${plan.kept.length > 1 ? ` and ${plan.kept.length - 1} more stay` : ' stays'}, linked to ${this.label(first.linkedTo)}`;
    this.setStatus({
      tone: 'info',
      text: `Collapsed ${plural(plan.removeNodes.length, 'node', 'nodes')} from ${subject}${kept}`,
      undo: () => this.undo(step),
    });
  }

  // ─── Undo ───────────────────────────────────────────────────────────────

  /** Take a step back: by `history.undo` while it is the newest undoable entry, else by writing its inverse. */
  private undo(step: Step): void {
    const store = this.store;
    if (!store) return;
    this.unmark();
    if (step.entryId !== undefined && this.newestUndoableId() === step.entryId) {
      this.canvas.history.undo();
    } else if (step.kind === 'expand') {
      store.applyDelta(
        {
          removed: {
            nodeIds: step.nodeIds.filter((id) => store.hasNode(id)),
            edgeIds: step.edgeIds.filter((id) => store.hasEdge(id)),
          },
        },
        { actor: 'engine', title: 'undo expand' },
      );
    } else {
      store.applyDelta(
        { added: { nodes: step.nodes.filter((n) => !store.hasNode(n.id)), edges: step.edges.filter((e) => !store.hasEdge(e.id)) } },
        { actor: 'engine', title: 'undo collapse' },
      );
    }
    this.setStatus(null);
  }

  /** The id of the entry plain undo would revert, or `undefined`. */
  private newestUndoableId(): string | undefined {
    const entries = this.canvas.history.entries();
    for (let i = entries.length - 1; i >= 0; i--) {
      const e = entries[i]!;
      if (e.coalesced) continue;
      if (e.parts.some((p) => p.kind === 'data' || p.undoable)) return e.id;
    }
    return undefined;
  }

  // ─── Status and marks ───────────────────────────────────────────────────

  /** Put the status down (and the marks on what was added). */
  dismiss(): void {
    this.setStatus(null);
  }

  private setStatus(next: Omit<ExpandStatusState, 'id'> | null): void {
    if (this.timer !== null) clearTimeout(this.timer);
    this.timer = null;
    if (next === null) this.unmark();
    this._status = next === null ? null : { ...next, id: this.nextStatusId++ };
    if (next !== null && next.tone !== 'busy') {
      this.timer = setTimeout(() => this.dismiss(), this.opts.statusMs ?? 8000);
    }
    this.changed();
  }

  /** Ring what arrived with the layer's `added` state, or select it when the layer draws none. */
  private mark(nodeIds: string[], edgeIds: string[]): void {
    this.unmark();
    const layer = this.canvas.layers.get<GraphLayer>(this.opts.layerId ?? 'graph');
    if (!layer) return;
    const options = layer.options as { useDefaultStates?: boolean; node?: { state?: Record<string, unknown> } };
    if (options.useDefaultStates !== false || options.node?.state?.added !== undefined) {
      for (const id of nodeIds) layer.store.internal.setNodeState(id, 'added', true);
      for (const id of edgeIds) layer.store.internal.setEdgeState(id, 'added', true);
      this.marked = { nodes: nodeIds, edges: edgeIds };
      return;
    }
    const select = this.canvas.behaviours.get<ClickSelectBehaviour>(this.opts.selectId ?? 'click-select');
    if (!select || nodeIds.length === 0) return;
    select.clearSelection();
    for (const id of nodeIds) select.select(id, 'shape');
  }

  private unmark(): void {
    const marked = this.marked;
    this.marked = null;
    const store = this.store;
    if (!marked || !store) return;
    for (const id of marked.nodes) if (store.hasNode(id)) store.internal.setNodeState(id, 'added', false);
    for (const id of marked.edges) if (store.hasEdge(id)) store.internal.setEdgeState(id, 'added', false);
  }

  /** "DUB", "DUB and LHR", "3 nodes". */
  private subject(nodeIds: readonly string[]): string {
    if (nodeIds.length === 1) return this.label(nodeIds[0]!);
    if (nodeIds.length === 2) return `${this.label(nodeIds[0]!)} and ${this.label(nodeIds[1]!)}`;
    return `${nodeIds.length} nodes`;
  }

  private changed(): void {
    if (this.disposed) return;
    this._version++;
    for (const l of [...this.listeners]) l();
    (this.canvas as Canvas).commands.invalidate();
  }

  /** Stop listening, drop the marks and any timer. */
  dispose(): void {
    if (this.timer !== null) clearTimeout(this.timer);
    this.timer = null;
    this.unmark();
    this.disposed = true;
    this.listeners.clear();
  }
}
