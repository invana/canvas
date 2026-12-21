/**
 * `D3ForceLayout` — d3-force-directed `Layout` for `@invana/graph`.
 *
 * The flow is intentionally tiny:
 *   1. Snapshot nodes + edges from `layer.store` into d3-force datums.
 *   2. Build a simulation. d3 owns the tick loop.
 *   3. On each tick, bulk-write positions back to the store; the store
 *      emits `node:update` events and the renderer reacts on its own.
 *   4. Listen to external `node:update` (e.g. a drag) and mirror new
 *      positions onto the sim, reheating α so neighbours readjust.
 *
 * Every option defaults to `undefined`. A force is only added when its
 * option is provided; a setter is only called when its sub-option is
 * provided. d3-force's own defaults apply otherwise. See `./types`.
 *
 * @example
 * const layout = new D3ForceLayout({
 *   charge: { strength: -300 },
 *   link: { distance: 80 },
 *   center: { x: 0, y: 0 },
 * });
 * await layout.apply(graphLayer);
 */

import {
  forceCenter,
  forceCollide,
  forceLink,
  forceManyBody,
  forceRadial,
  forceSimulation,
  forceX,
  forceY,
  type Simulation,
  type SimulationLinkDatum,
  type SimulationNodeDatum,
} from 'd3-force';

import { Layout, type LayoutOptions, type LayoutRunOptions, type LayoutSetOptions } from '@invana/canvas-core';
import { collectLayoutEdges, groupInsets, isPlaceableNode, type GraphLayer, type GraphNode } from '@invana/graph';

import type { D3ForceLayoutOptions } from './types';
import {
  solveForces,
  makeClusterForce,
  makeGroupSeparationForce,
  DEFAULT_CLUSTER_STRENGTH,
  DEFAULT_SEPARATION_PADDING,
  DEFAULT_SEPARATION_STRENGTH,
  type GroupSeparationInput,
  type ForceSolveInput,
  type ForceSolveParams,
  type ForceSolveProgress,
  type ForceSolveRequest,
  type ForceSolveResponse,
} from './forceSolver';

interface SimNode extends SimulationNodeDatum {
  id: string;
  /** Group index for the clustering force (`cluster` option). Unset = ungrouped. */
  cluster?: number;
}
interface SimLink extends SimulationLinkDatum<SimNode> {}

/** α target re-applied when an external `node:update` arrives. */
const REHEAT_ALPHA = 0.3;

export class D3ForceLayout extends Layout<GraphLayer> {
  override readonly kind = 'd3-force-layout';
  private opts: D3ForceLayoutOptions;
  /** Last layer `apply()` ran against — so `setOptions` can re-heat it live. */
  private lastLayer: GraphLayer | null = null;
  private sim: Simulation<SimNode, SimLink> | null = null;
  private nodes: SimNode[] = [];
  private ids: string[] = [];
  private nodeById = new Map<string, SimNode>();
  /** GraphNode snapshot indexed by id — used by per-node force callbacks
   *  (e.g. `collide.radius(d => ...)`) without coupling SimNode to GraphNode. */
  private graphNodeById = new Map<string, GraphNode>();
  /** Ids of nodes whose `GraphNode.locked === true` — permanent locks from
   *  user data. Driven via d3-force's `fx/fy` so the simulation keeps them
   *  fixed. Live: lock/unlock patches on `node:update` add/remove entries. */
  private lockedIds = new Set<string>();
  /** Ids of nodes currently being dragged by a user behaviour. Populated
   *  on `node:drag-start` from the layer, drained on `node:drag-end`. While
   *  an id is in this set, position updates mirror onto `fx/fy` so the
   *  simulation can't push the node away from the cursor. On drag-end the
   *  transient `fx/fy` clears (unless the node is also in `lockedIds`,
   *  which is the permanent-lock path). Decoupled from `locked` so a drag
   *  never mutates user-data semantics — lock-on-release is opt-in via a
   *  separate behaviour. */
  private draggedIds = new Set<string>();
  /**
   * The live run's anchor ({@link LayoutRunOptions.anchorNodeId}): indices of
   * the sim nodes that stand for it and the centroid they must keep. `null`
   * when the run is not anchored, or anchoring is off because the run has
   * locked nodes (they already hold the picture in place — shifting the free
   * nodes around them would pull the two apart).
   */
  private anchor: { indices: number[]; cx: number; cy: number } | null = null;
  private buffer = new Float32Array(0);
  /** True while our own bulk write is in-flight, so the `node:update`
   *  events it triggers don't bounce back into the sim. Relies on the
   *  store's default sync flush firing events inside the bulk call. */
  private writing = false;
  private unsubscribe: (() => void) | null = null;
  private offDragStart: (() => void) | null = null;
  private offDragEnd: (() => void) | null = null;
  /** True while a run is active. Guards `stop()` so it only emits `end`
   *  once per run, even if called externally after a natural settle. */
  private running = false;

  // ─── `animate: false` static-settle worker ────────────────────────────────
  /** Lazily-created solver worker, reused for the instance's lifetime. */
  private worker: Worker | null = null;
  /** Sticky flag: no `Worker` global, or construction/runtime failed → always
   *  use the synchronous fallback. */
  private workerBroken = false;
  /** Monotonic id for each static solve; bumped on every dispatch and on
   *  `stop()`, so a worker reply for a superseded run is dropped. */
  private solveToken = 0;
  /** In-flight static solves keyed by token. The `input` is retained so a
   *  worker `onerror` can complete the run via the synchronous fallback. */
  private pendingSolves = new Map<
    number,
    { resolve: (positions: Float32Array) => void; input: ForceSolveInput }
  >();

  constructor(opts: D3ForceLayoutOptions & LayoutOptions = {}) {
    super(opts);
    this.opts = opts;
  }

  /**
   * Merge a force-options patch (deep, so `{ charge: { strength } }` keeps the
   * other charge fields) and re-run the simulation so the change takes effect
   * live — including a switch of `animate` (live ⇄ static) or a re-heat while the
   * graph sits idle after its first settle. Re-applies whenever the layout has a
   * layer to run against (`lastLayer`), matching the one-shot layouts; before the
   * first `apply()` there's nothing to re-run, so it just stores the patch.
   * Called by `Canvas.update({ layouts: { id: patch } })`.
   */
  override setOptions(patch: Partial<D3ForceLayoutOptions>, opts?: LayoutSetOptions): void {
    this.opts = mergeDeep(this.opts, patch);
    if (this.lastLayer && opts?.rerun !== false) void this.apply(this.lastLayer);
  }

  /** Snapshot of the current (merged) force options — seeds a settings editor. */
  getOptions(): Readonly<D3ForceLayoutOptions> {
    return this.opts;
  }

  /**
   * Run the layout against `layer`. Resolves when the simulation settles
   * naturally OR is cancelled via `stop()` / a second `apply()` call.
   * Lifecycle events (`start` / `tick` / `end`) fire around the run.
   */
  apply(layer: GraphLayer, run: LayoutRunOptions = {}): Promise<void> {
    this.stop();
    this.lastLayer = layer;
    this.runOptions = run;
    layer.beginLayoutRun(this);
    return this.opts.animate === false ? this.runStatic(layer) : this.runLive(layer);
  }

  /**
   * Static settle (`animate: false`): snapshot the store straight into a flat,
   * transferable solve input, run it to convergence OFF the main thread in a
   * Web Worker (synchronous fallback when none), and commit the settled
   * positions in one paint. Holds NO live-interaction state — `nodeById` /
   * `lockedIds` / `draggedIds` belong to {@link runLive}; this path never drags,
   * locks, or reheats. Snapshot → solve → commit, with nothing to tear down:
   * a superseding `apply()` calls `stop()`, which owns teardown and the
   * staleness `end`.
   */
  /**
   * Per-node collide radius derived from the node's render footprint —
   * `max(width, height) / 2`, the tightest circle covering the node's larger
   * extent so rectangular / composite cards don't overlap on their dominant axis.
   *
   * Size comes from {@link GraphLayer.boundsOfNode}, which computes the shape's
   * bounds **on demand** from its geometry spec (`boundsOf`) — a pure
   * calculation that does *not* need the node to have rendered yet. That matters
   * for the very first run: the active layout initialises `forceCollide` (which
   * reads + caches each radius **once**) before the frame-coalesced flush has
   * drawn anything, so the cached `GraphNode.boundingBox` is still empty and
   * every card would otherwise fall back to `1` and settle overlapping. Order:
   * on-demand bounds → cached `boundingBox` → `1` (d3's default). Used only when
   * `collide.radius` is unset; an explicit number / function still wins.
   */
  private collideRadius(node: GraphNode): number {
    const b = this.lastLayer?.boundsOfNode(node) ?? node.boundingBox;
    return b ? Math.max(b.width, b.height) / 2 : 1;
  }

  private async runStatic(layer: GraphLayer): Promise<void> {
    const store = layer.store;
    const { ids, input } = this.snapshotStatic(layer);
    if (input.count === 0) return;

    this.running = true;
    this.events.emit('start', {
      nodeCount: input.count,
      edgeCount: input.links.length / 2,
      animate: false,
    });

    // Anchored run: the centroid the anchor starts at, from the seeds. Skipped
    // when anything is fixed: locks already hold the picture, and moving the
    // free nodes would pull away from them.
    const anchorId = this.runOptions.anchorNodeId;
    const anchorIdx =
      anchorId !== undefined && !input.fixed.includes(1) ? anchorIndices(layer, anchorId, ids) : [];
    const before = centroid(input.positions, anchorIdx, input.seeded);

    const token = ++this.solveToken;
    const positions = await this.dispatchSolve(input, token);

    // A newer `apply()` / `stop()` superseded this run while the worker solved
    // (it bumped `solveToken` and emitted its own `end`) — drop the result.
    if (token !== this.solveToken) return;

    // Shift the settled result so the anchor's centroid lands back where it
    // started.
    if (before) {
      const after = centroid(positions, anchorIdx);
      if (after) {
        const dx = before.x - after.x;
        const dy = before.y - after.y;
        for (let j = 0; j < positions.length; j += 2) {
          positions[j] = positions[j]! + dx;
          positions[j + 1] = positions[j + 1]! + dy;
        }
      }
    }

    this.writing = true;
    store.setPositionsBulk(ids, positions);
    this.writing = false;

    this.running = false;
    this.events.emit('tick', {});
    this.events.emit('end', { reason: 'completed' });
  }

  /**
   * Assign each placed node a cluster group index for the `cluster` force: a
   * **member** (its parent is a placed group) → that group; a **container**
   * (a placed group with ≥1 placed child) → its own id. Ungrouped nodes are
   * absent from the map. Returns `null` when clustering is off or nothing
   * groups. Shared by the live and static paths (both build a placed-id set).
   *
   * Only nodes whose resolved style carries `group` count as containers.
   * `parentId` is the shared hierarchy field — it carries plain trees too — so
   * clustering on it alone would drag every parent's children into a blob and
   * fight whatever structure the tree was expressing.
   */
  private clusterIndices(
    layer: GraphLayer,
    placed: Set<string>,
  ): Map<string, number> | null {
    if (!this.opts.cluster) return null;
    const store = layer.store;
    const isGroup = (id: string): boolean => {
      const node = store.getNode(id);
      return node ? layer.isGroupNode(node) : false;
    };
    const byGroup = new Map<string, number>();
    const out = new Map<string, number>();
    for (const id of placed) {
      const node = store.getNode(id);
      let key: string | undefined;
      if (node?.parentId && placed.has(node.parentId) && isGroup(node.parentId)) {
        key = node.parentId;
      } else if (isGroup(id)) {
        for (const child of store.childrenOf(id)) {
          if (placed.has(child)) {
            key = id;
            break;
          }
        }
      }
      if (key === undefined) continue;
      let ci = byGroup.get(key);
      if (ci === undefined) {
        ci = byGroup.size;
        byGroup.set(key, ci);
      }
      out.set(id, ci);
    }
    return out.size > 0 ? out : null;
  }

  /**
   * Read the store into a transferable {@link ForceSolveInput} using only
   * locals — no instance maps. `collide.radius` (number or function) is resolved
   * per node here; un-positioned nodes are left un-`seeded` so the solver
   * phyllotaxis-scatters them apart. An incremental add (some nodes already
   * settled) reheats to `reheatAlpha` for stability; the first run uses `alpha`.
   */
  private snapshotStatic(layer: GraphLayer): { ids: string[]; input: ForceSolveInput } {
    const store = layer.store;
    // Exclude explicitly-hidden nodes and collapsed-group members (unless
    // `includeHidden`); their incident edges drop out below (endpoints missing
    // from `indexOf`).
    const includeHidden = this.opts.includeHidden === true;
    const nodeList = [...store.nodes()].filter((n) => isPlaceableNode(layer, n, includeHidden));
    const count = nodeList.length;
    const ids: string[] = new Array(count);
    const positions = new Float32Array(count * 2);
    const seeded = new Uint8Array(count);
    const fixed = new Uint8Array(count);
    const indexOf = new Map<string, number>();
    let seededCount = 0;
    // A reseeded run starts every free node unplaced, so the solver scatters
    // them afresh instead of settling back into the arrangement they hold.
    const reseed = this.runOptions.reseed === true;
    for (let i = 0; i < count; i++) {
      const n = nodeList[i]!;
      ids[i] = n.id;
      indexOf.set(n.id, i);
      const pos = store.getPosition(n.id);
      if (n.locked) {
        // Locked → a fixed point (fx/fy), still seeded so neighbours feel it.
        positions[i * 2] = pos?.x ?? 0;
        positions[i * 2 + 1] = pos?.y ?? 0;
        seeded[i] = 1;
        fixed[i] = 1;
        seededCount++;
      } else if (!reseed && pos && (pos.x !== 0 || pos.y !== 0)) {
        // Real stored position. (0, 0) is the column default; leaving it
        // un-seeded lets the solver scatter colocated nodes apart.
        positions[i * 2] = pos.x;
        positions[i * 2 + 1] = pos.y;
        seeded[i] = 1;
        seededCount++;
      }
    }

    // Layout edges, not raw store edges: an edge into a collapsed group's
    // (unplaced) members is re-pointed at the frame standing in for them, so a
    // collapsed frame keeps its links instead of floating away on repulsion
    // alone. Parallel results are merged, so a frame isn't yanked N times.
    const edges = collectLayoutEdges(layer, new Set(ids));
    const linkPairs = new Uint32Array(edges.length * 2);
    let w = 0;
    for (const e of edges) {
      const s = indexOf.get(e.source);
      const t = indexOf.get(e.target);
      if (s === undefined || t === undefined) continue;
      linkPairs[w++] = s;
      linkPairs[w++] = t;
    }

    let radii: Float32Array | null = null;
    const collide = this.opts.collide;
    if (collide !== undefined) {
      radii = new Float32Array(count);
      const r = collide.radius;
      if (typeof r === 'function') {
        for (let i = 0; i < count; i++) radii[i] = r(nodeList[i]!);
      } else if (typeof r === 'number') {
        radii.fill(r);
      } else {
        // Unset → derive each node's radius from its cached render bounds.
        for (let i = 0; i < count; i++) radii[i] = this.collideRadius(nodeList[i]!);
      }
    }

    // Group clustering — resolve each node's group index into a transferable
    // typed array (null when clustering is off / nothing groups).
    let clusters: Int32Array | null = null;
    const clusterMap = this.clusterIndices(layer, new Set(ids));
    if (clusterMap) {
      clusters = new Int32Array(count).fill(-1);
      for (let i = 0; i < count; i++) {
        const ci = clusterMap.get(ids[i]!);
        if (ci !== undefined) clusters[i] = ci;
      }
    }

    const alpha = seededCount === 0 ? this.opts.alpha ?? 1 : this.opts.reheatAlpha ?? 0.5;
    // Default centre = where the graph already is — the same rule as the live
    // path (`configureForces`), handed to the solver as an explicit `center`.
    const { center, x, y, radial } = this.opts;
    let effectiveCenter = center;
    if (center === undefined && x === undefined && y === undefined && radial === undefined) {
      const placed = seededCentroid(positions, seeded);
      if (placed) effectiveCenter = { x: placed.x, y: placed.y };
    }
    const params: ForceSolveParams = {
      link: this.opts.link,
      charge: this.opts.charge,
      center: effectiveCenter,
      collide: collide ? { strength: collide.strength, iterations: collide.iterations } : undefined,
      x: this.opts.x,
      y: this.opts.y,
      radial: this.opts.radial,
      cluster: this.opts.cluster,
      separateGroups: this.opts.separateGroups,
      alpha,
      alphaMin: this.opts.alphaMin,
      alphaDecay: this.opts.alphaDecay,
      alphaTarget: this.opts.alphaTarget,
      velocityDecay: this.opts.velocityDecay,
    };

    return {
      ids,
      input: {
        count,
        positions,
        seeded,
        fixed,
        links: w === linkPairs.length ? linkPairs : linkPairs.slice(0, w),
        radii,
        clusters,
        separation: this.separationInput(layer, ids),
        params,
      },
    };
  }

  /**
   * Live settle (`animate: true`): d3 owns the tick loop on the main thread;
   * positions write back every tick and external nudges (drag, lock flips,
   * cursor-followers) reheat the running simulation. This is the path that holds
   * the interactive snapshot — `nodeById` (mirror updates onto the datum),
   * `lockedIds` / `draggedIds` (lock `fx/fy`), `graphNodeById` (per-node force
   * callbacks).
   */
  private runLive(layer: GraphLayer): Promise<void> {
    const store = layer.store;

    // 1. Snapshot store → sim datums + interactive lookup maps.
    this.nodes = [];
    this.ids = [];
    this.nodeById.clear();
    this.graphNodeById.clear();
    this.lockedIds.clear();
    this.draggedIds.clear();
    // Exclude explicitly-hidden nodes and the members of collapsed groups
    // (unless `includeHidden`) from the live sim — the latter are hidden
    // derivedly, so a plain `hidden` check would simulate invisible nodes and
    // let them push the visible graph around.
    const includeHidden = this.opts.includeHidden === true;
    const reseed = this.runOptions.reseed === true;
    for (const n of store.nodes()) {
      if (!isPlaceableNode(layer, n, includeHidden)) continue;
      const pos = store.getPosition(n.id);
      const node: SimNode = { id: n.id };
      if (n.locked) {
        // Locked nodes use d3-force's `fx/fy` so the sim treats them as
        // immovable but still applies their forces to neighbours
        // (e.g. a cursor-follower that pushes other nodes via collide).
        const px = pos?.x ?? 0;
        const py = pos?.y ?? 0;
        node.fx = px;
        node.fy = py;
        node.x = px;
        node.y = py;
        this.lockedIds.add(n.id);
      } else if (!reseed && pos && (pos.x !== 0 || pos.y !== 0)) {
        // Only seed if the store has a real position. (0, 0) is treated as
        // the typed-array default; leaving x/y `undefined` lets
        // `forceSimulation` phyllotaxis-scatter the cluster — without it,
        // all-colocated nodes can't break their tie under d3 defaults.
        node.x = pos.x;
        node.y = pos.y;
      }
      this.nodes.push(node);
      this.ids.push(n.id);
      this.nodeById.set(n.id, node);
      this.graphNodeById.set(n.id, n);
    }
    if (this.nodes.length === 0) return Promise.resolve();
    this.buffer = new Float32Array(this.nodes.length * 2);

    // Tag each grouped node with its cluster index for the `cluster` force.
    const clusterMap = this.clusterIndices(layer, new Set(this.nodeById.keys()));
    if (clusterMap) {
      for (const [id, sim] of this.nodeById) {
        const ci = clusterMap.get(id);
        if (ci !== undefined) sim.cluster = ci;
      }
    }

    const links: SimLink[] = [];
    // Layout edges, not raw store edges — see `snapshotStatic`: edges into a
    // collapsed group are re-pointed at its frame rather than dropped.
    for (const e of collectLayoutEdges(layer, new Set(this.nodeById.keys()))) {
      // Defensive: d3-force errors on a link that references an id absent from
      // the node set (collectLayoutEdges already filters to it).
      if (!this.nodeById.has(e.source) || !this.nodeById.has(e.target)) continue;
      links.push({ source: e.source, target: e.target });
    }

    // Anchored run: remember the centroid the anchor's nodes start at, so each
    // tick can hold it there. Needs every anchor node seeded (a real position).
    this.anchor = null;
    const anchorId = this.runOptions.anchorNodeId;
    if (anchorId !== undefined && this.lockedIds.size === 0) {
      const indices = anchorIndices(layer, anchorId, this.ids);
      const seeded = indices.every((i) => this.nodes[i]!.x !== undefined);
      if (indices.length > 0 && seeded) {
        const c = simCentroid(this.nodes, indices);
        this.anchor = { indices, cx: c.x, cy: c.y };
      }
    }

    // 2. Build the live (`animate: true`) simulation — d3 owns the tick loop.
    const sim = forceSimulation<SimNode, SimLink>(this.nodes);
    this.configureForces(
      sim,
      links,
      this.separationInput(layer, this.ids),
      placedCentroid(this.nodes),
    );
    this.configureSimulation(sim);
    // A re-flow (an anchored run — e.g. after a group frame toggles) starts from
    // a settled picture, so it eases in at a low α rather than d3's full-energy
    // `1`, which would briefly compact the graph and overlap cards before it
    // settled again.
    if (this.runOptions.anchorNodeId !== undefined) sim.alpha(this.opts.reheatAlpha ?? REHEAT_ALPHA);
    this.sim = sim;

    // 3. Each d3 tick → optionally bulk write to store + emit lifecycle
    //    `tick`. When `animate` is `false` we skip the per-tick store
    //    writeback (and the renderer storm that follows) and defer to a
    //    single writeback in the natural-end handler below — see
    //    `D3ForceLayoutOptions.animate` for the rationale.
    const animate = this.opts.animate ?? true;
    sim.on('tick', () => {
      this.holdAnchor();
      if (animate) this.writeBack(store);
      this.events.emit('tick', {});
    });

    // 4. External writes (drag, cursor-follower, lock flips) → mirror onto the
    //    sim + reheat. Only **locked** nodes are honoured: permanently locked
    //    (`lockedIds`, user-data semantics) or transiently held by an in-flight
    //    drag (`draggedIds`, from `node:drag-start` / `node:drag-end` on the
    //    layer's events). Their position writes to `fx/fy` so forces can't push
    //    them off the supplied point.
    //
    //    A **free** node's position `node:update` is deliberately ignored while
    //    the sim runs — it's a stale echo of our own per-tick `writeBack`. The
    //    store re-emits our bulk write back to us *asynchronously*, on the
    //    frame-coalesced flush (GraphLayer forces `flushMode: 'frame'`), long
    //    after the synchronous `writing` guard has reset. Acting on those echoes
    //    would (a) stomp the sim's just-computed position with the older flushed
    //    one — fighting `collide`, so nodes never separate — and (b) reheat on
    //    every flush, so α never decays to `alphaMin` and the run never ends.
    //    While the sim runs it OWNS every free node's position; genuine external
    //    nudges arrive via the locked path (drag / lock), not as free writes.
    //
    //    Lock patches are tracked live so a mid-run flip takes effect on the next
    //    `node:update` without a fresh `apply()`.
    this.unsubscribe = store.events.on('node:update', ({ nodeId, patch }) => {
      if (this.writing) return;
      const node = this.nodeById.get(nodeId);
      if (!node) return;

      if ('locked' in patch) {
        if (patch.locked) {
          this.lockedIds.add(nodeId);
        } else {
          this.lockedIds.delete(nodeId);
          // Unlocked mid-run and not mid-drag → release the fixed point so
          // forces move it again (the free-node path below no longer clears
          // `fx/fy`). Reheat so it actually starts moving.
          if (!this.draggedIds.has(nodeId) && node.fx !== undefined) {
            node.fx = undefined as unknown as number;
            node.fy = undefined as unknown as number;
            if (sim.alpha() < REHEAT_ALPHA) sim.alpha(REHEAT_ALPHA).restart();
          }
        }
      }

      if (!patch.position) return;
      // Free node → sim-owned; ignore the echo (see block comment above).
      if (!this.lockedIds.has(nodeId) && !this.draggedIds.has(nodeId)) return;

      const { x, y } = patch.position;
      // No-op echo (e.g. a stationary locked node re-emitting its fixed
      // position each flush) → don't reheat, or the run never settles.
      if (node.fx === x && node.fy === y) return;
      node.fx = x;
      node.fy = y;
      // Mirror onto `x/y` so the rendered position matches before the next force
      // tick — `forceCenter`/`forceX`/`forceY` read `x/y`.
      node.x = x;
      node.y = y;
      if (sim.alpha() < REHEAT_ALPHA) sim.alpha(REHEAT_ALPHA).restart();
    });

    // 4b. Subscribe to drag lifecycle on the layer. `node:drag-start` puts
    //     the node in `draggedIds` (so subsequent position updates lock via
    //     `fx/fy`) and reheats the sim. `node:drag-end` removes it and —
    //     unless the node is also permanently locked — clears `fx/fy` so
    //     forces can move it again. The store's `locked` flag is never
    //     touched here; permanent lock-on-release is a separate behaviour's
    //     concern.
    // `nodeIds` carries every primary being dragged (a multi-selection drag
    // moves them all); fall back to `[nodeId]` for safety. Clamp / release
    // each one's `fx/fy` independently.
    this.offDragStart = layer.events.on('node:drag-start', ({ nodeId, nodeIds }) => {
      for (const id of nodeIds ?? [nodeId]) {
        const node = this.nodeById.get(id);
        if (!node) continue;
        this.draggedIds.add(id);
        const pos = store.getNode(id)?.position;
        if (pos) {
          node.fx = pos.x;
          node.fy = pos.y;
          node.x = pos.x;
          node.y = pos.y;
        }
      }
      if (sim.alpha() < REHEAT_ALPHA) sim.alpha(REHEAT_ALPHA).restart();
    });
    this.offDragEnd = layer.events.on('node:drag-end', ({ nodeId, nodeIds }) => {
      for (const id of nodeIds ?? [nodeId]) {
        this.draggedIds.delete(id);
        const node = this.nodeById.get(id);
        if (!node) continue;
        if (!this.lockedIds.has(id)) {
          node.fx = undefined as unknown as number;
          node.fy = undefined as unknown as number;
        }
      }
    });

    // 5. Mark run as active and announce `start` after wiring is in place
    //    so handlers see a fully-initialised layout.
    this.running = true;
    this.events.emit('start', { nodeCount: this.nodes.length, edgeCount: links.length, animate });

    // 6. Resolve on natural settle. The `end` emission happens here (not in
    //    `stop()`) so a natural settle reports `reason: 'completed'`;
    //    external `stop()` flips `running` first and emits `'stopped'`.
    return new Promise<void>((resolve) => {
      sim.on('end', () => {
        if (this.running) {
          // `animate: false` runs deferred every per-tick writeback —
          // flush the final settled positions now so the renderer
          // actually sees the layout result.
          if (!animate) this.writeBack(store);
          this.running = false;
          this.events.emit('end', { reason: 'completed' });
        }
        resolve();
      });
    });
  }

  /**
   * Cancel an in-flight run. No-op when idle.
   *
   * Bumps {@link solveToken} so an in-flight `animate: false` worker solve,
   * when it replies, is recognised as stale and dropped (its positions never
   * reach the store). The `animate: true` live simulation is stopped directly.
   * The worker itself is kept alive for reuse.
   */
  stop(): void {
    const wasRunning = this.running;
    this.running = false;
    this.solveToken++;
    this.sim?.stop();
    this.sim = null;
    this.unsubscribe?.();
    this.unsubscribe = null;
    this.offDragStart?.();
    this.offDragStart = null;
    this.offDragEnd?.();
    this.offDragEnd = null;
    this.anchor = null;
    this.nodes = [];
    this.ids = [];
    this.nodeById.clear();
    this.graphNodeById.clear();
    this.lockedIds.clear();
    this.draggedIds.clear();
    if (wasRunning) this.events.emit('end', { reason: 'stopped' });
  }

  // ─── Static-settle (animate: false) helpers ───────────────────────────────

  /**
   * Dispatch a static solve to the worker, resolving with the settled
   * positions. Falls back to a synchronous solve on the main thread when no
   * worker is available. The `input` is retained (not transferred) so a worker
   * `onerror` can still complete the run synchronously.
   *
   * The solve's progress is re-emitted as `progress` while its run is current.
   */
  private dispatchSolve(input: ForceSolveInput, token: number): Promise<Float32Array> {
    const worker = this.getWorker();
    if (!worker) return Promise.resolve(solveForces(input, this.progressFor(token)));
    return new Promise<Float32Array>((resolve) => {
      this.pendingSolves.set(token, { resolve, input });
      worker.postMessage({ token, input } satisfies ForceSolveRequest);
    });
  }

  /** A progress reporter for the solve `token` — silent once a newer run supersedes it. */
  private progressFor(token: number): (done: number, total: number) => void {
    return (done, total) => {
      if (token === this.solveToken) this.events.emit('progress', { done, total });
    };
  }

  /**
   * Lazily construct (and memoise) the solver worker. Returns `null` — caller
   * uses the synchronous fallback — when no `Worker` global exists or
   * construction throws. A worker runtime error marks it permanently broken and
   * completes any in-flight solves synchronously.
   */
  private getWorker(): Worker | null {
    if (this.workerBroken) return null;
    if (this.worker) return this.worker;
    if (typeof Worker === 'undefined') {
      this.workerBroken = true;
      return null;
    }
    try {
      const factory = this.opts.workerFactory ?? defaultForceWorkerFactory;
      const worker = factory();
      worker.onmessage = (event: MessageEvent<ForceSolveResponse | ForceSolveProgress>) => {
        if (!('positions' in event.data)) {
          const { token, done, total } = event.data;
          this.progressFor(token)(done, total);
          return;
        }
        const pending = this.pendingSolves.get(event.data.token);
        if (!pending) return; // superseded / unknown token
        this.pendingSolves.delete(event.data.token);
        pending.resolve(event.data.positions);
      };
      worker.onerror = () => {
        this.workerBroken = true;
        this.worker = null;
        for (const [token, pending] of this.pendingSolves) {
          pending.resolve(solveForces(pending.input, this.progressFor(token)));
        }
        this.pendingSolves.clear();
      };
      this.worker = worker;
      return worker;
    } catch {
      this.workerBroken = true;
      return null;
    }
  }

  // ─── Configuration ─────────────────────────────────────────────────────

  private configureForces(
    sim: Simulation<SimNode, SimLink>,
    links: SimLink[],
    separation: GroupSeparationInput | null,
    placed: { x: number; y: number } | null,
  ): void {
    const { link, charge, center, collide, x, y, radial, cluster, separateGroups } = this.opts;

    if (link !== undefined) {
      const force = forceLink<SimNode, SimLink>(links).id((d) => d.id);
      if (link.distance !== undefined) force.distance(link.distance);
      if (link.strength !== undefined) force.strength(link.strength);
      if (link.iterations !== undefined) force.iterations(link.iterations);
      sim.force('link', force);
    }

    if (charge !== undefined) {
      const force = forceManyBody<SimNode>();
      if (charge.strength !== undefined) force.strength(charge.strength);
      if (charge.theta !== undefined) force.theta(charge.theta);
      if (charge.distanceMin !== undefined) force.distanceMin(charge.distanceMin);
      if (charge.distanceMax !== undefined) force.distanceMax(charge.distanceMax);
      sim.force('charge', force);
    }

    // Centering. An explicit `center` wins. Otherwise, when the config gives no
    // positional anchor at all (`center`/`x`/`y`/`radial`), add a default
    // `forceCenter`: it recentres the centroid every tick, so the simulation
    // can't translate off-screen. Without it, disconnected components and
    // asymmetric forces impart a net momentum that (with `velocityDecay < 1`)
    // drifts the whole graph steadily along an axis — the classic "the layout
    // slides sideways while it animates" artifact.
    //
    // The default sits where the graph **already is** (`placed`, the centroid
    // of the positioned nodes), and at the origin only when nothing is placed
    // yet. d3's `forceCenter` moves the whole graph by the full offset on its
    // first tick, so an origin centre threw a graph laid out elsewhere (ELK
    // places from a top-left origin) half its width aside on every layout
    // switch. See rfc:fix-2026-09-26-layout-rerun-glides-under-a-stale-camera F7.
    if (center !== undefined) {
      const force = forceCenter<SimNode>(center.x ?? 0, center.y ?? 0);
      if (center.strength !== undefined) force.strength(center.strength);
      sim.force('center', force);
    } else if (x === undefined && y === undefined && radial === undefined) {
      sim.force('center', forceCenter<SimNode>(placed?.x ?? 0, placed?.y ?? 0));
    }

    if (collide !== undefined) {
      const force = forceCollide<SimNode>();
      if (collide.radius !== undefined) {
        if (typeof collide.radius === 'function') {
          const fn = collide.radius;
          const refs = this.graphNodeById;
          force.radius((d) => {
            const node = refs.get(d.id);
            return node ? fn(node) : 0;
          });
        } else {
          force.radius(collide.radius);
        }
      } else {
        // Unset → derive each node's radius from its cached render bounds.
        const refs = this.graphNodeById;
        force.radius((d) => {
          const node = refs.get(d.id);
          return node ? this.collideRadius(node) : 0;
        });
      }
      if (collide.strength !== undefined) force.strength(collide.strength);
      if (collide.iterations !== undefined) force.iterations(collide.iterations);
      sim.force('collide', force);
    }

    if (x !== undefined) {
      const force = forceX<SimNode>();
      if (x.x !== undefined) force.x(x.x);
      if (x.strength !== undefined) force.strength(x.strength);
      sim.force('x', force);
    }

    if (y !== undefined) {
      const force = forceY<SimNode>();
      if (y.y !== undefined) force.y(y.y);
      if (y.strength !== undefined) force.strength(y.strength);
      sim.force('y', force);
    }

    if (radial !== undefined) {
      const force = forceRadial<SimNode>(radial.radius, radial.x ?? 0, radial.y ?? 0);
      if (radial.strength !== undefined) force.strength(radial.strength);
      sim.force('radial', force);
    }

    // Group clustering — pull nodes toward their group centroid (SimNode.cluster
    // is tagged in `runLive`). Shares the solver's implementation.
    if (cluster !== undefined) {
      sim.force(
        'cluster',
        makeClusterForce<SimNode>(
          (n) => n.cluster ?? -1,
          cluster.strength ?? DEFAULT_CLUSTER_STRENGTH,
        ),
      );
    }

    // Group-frame separation — keyed by d3's `node.index`, which matches the
    // order of `this.nodes` / `this.ids` the membership was built from.
    if (separation && separateGroups !== undefined) {
      sim.force(
        'separateGroups',
        makeGroupSeparationForce<SimNode>(
          separation,
          separateGroups.strength ?? DEFAULT_SEPARATION_STRENGTH,
          separateGroups.padding ?? DEFAULT_SEPARATION_PADDING,
        ),
      );
    }
  }

  /**
   * Build the box membership for the `separateGroups` force over the placed
   * nodes `ids` (in sim order). Each node's box is its **outermost** placed
   * group ancestor, or itself when it has none; a group frame whose members are
   * placed is a box sized from those members plus the frame's insets
   * (`groupInsets` — the helper ELK sizes containers with), and its own node
   * does not count toward the bounds. Returns `null` when the option is off or
   * no box is a group.
   *
   * Nested frames are approximated: the outer box is sized from all its placed
   * descendants plus the **outer** insets only, so an inner frame's padding is
   * not added. Fine for separation between top-level frames, which is all this
   * force does.
   */
  private separationInput(layer: GraphLayer, ids: readonly string[]): GroupSeparationInput | null {
    if (!this.opts.separateGroups) return null;
    const store = layer.store;
    const placed = new Set(ids);
    const isGroup = (id: string): boolean => {
      const node = store.getNode(id);
      return node ? layer.isGroupNode(node) : false;
    };
    const hasPlacedChild = (id: string): boolean => {
      for (const child of store.childrenOf(id)) if (placed.has(child)) return true;
      return false;
    };
    /** Outermost placed group ancestor of `id`, or `id` itself. */
    const ownerOf = (id: string): string => {
      let owner = id;
      let cur = store.getNode(id);
      const seen = new Set<string>([id]);
      while (cur?.parentId && !seen.has(cur.parentId)) {
        seen.add(cur.parentId);
        if (placed.has(cur.parentId) && isGroup(cur.parentId)) owner = cur.parentId;
        cur = store.getNode(cur.parentId);
      }
      return owner;
    };

    const count = ids.length;
    const boxIndex = new Map<string, number>();
    const boxOf = new Int32Array(count);
    const halfSize = new Float32Array(count * 2);
    const counts = new Uint8Array(count);
    const owners: string[] = [];
    for (let i = 0; i < count; i++) {
      const id = ids[i]!;
      const owner = ownerOf(id);
      let b = boxIndex.get(owner);
      if (b === undefined) {
        b = owners.length;
        boxIndex.set(owner, b);
        owners.push(owner);
      }
      boxOf[i] = b;
      // An expanded frame is drawn around its members — its own node's position
      // is not where the frame is, so it doesn't size the box.
      const frame = isGroup(id) && hasPlacedChild(id);
      counts[i] = frame ? 0 : 1;
      const node = store.getNode(id);
      const bounds = node ? (layer.boundsOfNode(node) ?? node.boundingBox) : undefined;
      halfSize[i * 2] = (bounds?.width ?? 0) / 2;
      halfSize[i * 2 + 1] = (bounds?.height ?? 0) / 2;
    }

    const boxCount = owners.length;
    const insets = new Float32Array(boxCount * 4);
    const groupFlags = new Uint8Array(boxCount);
    let anyGroup = false;
    for (let b = 0; b < boxCount; b++) {
      const owner = owners[b]!;
      const node = store.getNode(owner);
      if (!node || !isGroup(owner) || !hasPlacedChild(owner)) continue;
      const inset = groupInsets(layer, node);
      insets[b * 4] = inset.top;
      insets[b * 4 + 1] = inset.right;
      insets[b * 4 + 2] = inset.bottom;
      insets[b * 4 + 3] = inset.left;
      groupFlags[b] = 1;
      anyGroup = true;
    }
    return anyGroup ? { boxCount, boxOf, halfSize, counts, insets, isGroup: groupFlags } : null;
  }

  private configureSimulation(sim: Simulation<SimNode, SimLink>): void {
    const { alpha, alphaMin, alphaDecay, alphaTarget, velocityDecay } = this.opts;
    if (alpha !== undefined) sim.alpha(alpha);
    if (alphaMin !== undefined) sim.alphaMin(alphaMin);
    if (alphaDecay !== undefined) sim.alphaDecay(alphaDecay);
    if (alphaTarget !== undefined) sim.alphaTarget(alphaTarget);
    if (velocityDecay !== undefined) sim.velocityDecay(velocityDecay);
  }

  /**
   * Translate every free sim node so the anchor's centroid is back where the
   * run started — the per-tick half of {@link LayoutRunOptions.anchorNodeId}.
   * Paused while a node is being dragged: the dragged node is held by `fx/fy`,
   * and shifting the rest would slide them out from under the cursor.
   */
  private holdAnchor(): void {
    const anchor = this.anchor;
    if (!anchor || this.draggedIds.size > 0) return;
    const c = simCentroid(this.nodes, anchor.indices);
    const dx = anchor.cx - c.x;
    const dy = anchor.cy - c.y;
    if (dx === 0 && dy === 0) return;
    for (const n of this.nodes) {
      if (n.fx != null) continue;
      n.x = (n.x ?? 0) + dx;
      n.y = (n.y ?? 0) + dy;
    }
  }

  private writeBack(store: GraphLayer['store']): void {
    const { nodes, buffer } = this;
    for (let i = 0, j = 0; i < nodes.length; i++, j += 2) {
      buffer[j] = nodes[i]!.x!;
      buffer[j + 1] = nodes[i]!.y!;
    }
    this.writing = true;
    store.setPositionsBulk(this.ids, buffer);
    this.writing = false;
  }
}

/**
 * Default solver-worker factory: load this package's bundled worker chunk. The
 * `new Worker(new URL(specifier, import.meta.url))` form is the web-standard
 * pattern that Vite / webpack 5 / Rollup statically detect and rewrite to a
 * bundled worker asset (mirrors `ElkLayout`'s factory). `forceSolver.worker.js`
 * is the second tsup entry (`dist/forceSolver.worker.js`), an ESM module — hence
 * `{ type: 'module' }`. Override via `D3ForceLayoutOptions.workerFactory`.
 */
function defaultForceWorkerFactory(): Worker {
  return new Worker(new URL('./forceSolver.worker.js', import.meta.url), { type: 'module' });
}

/** Deep-merge plain objects; arrays / primitives replace. */
function mergeDeep<T>(base: T, patch: Partial<T>): T {
  const isObj = (v: unknown): v is Record<string, unknown> =>
    typeof v === 'object' && v !== null && !Array.isArray(v);
  if (!isObj(base) || !isObj(patch)) return patch as T;
  const out: Record<string, unknown> = { ...base };
  for (const [k, v] of Object.entries(patch)) {
    // Skip prototype-polluting keys from untrusted option patches.
    if (k === '__proto__' || k === 'constructor' || k === 'prototype') continue;
    out[k] = isObj(v) && isObj(out[k]) ? mergeDeep(out[k], v) : v;
  }
  return out as T;
}

/**
 * Indices (into `ids`) of the nodes that stand for `anchorId` in this run: an
 * expanded group's placed descendants — its frame is drawn around them, so
 * their centroid is where the frame sits — or the anchor itself when it has
 * none placed (a collapsed group, or a plain node).
 */
function anchorIndices(layer: GraphLayer, anchorId: string, ids: readonly string[]): number[] {
  const indexOf = new Map<string, number>();
  ids.forEach((id, i) => indexOf.set(id, i));
  const members: number[] = [];
  for (const id of layer.store.descendantsOf(anchorId)) {
    const i = indexOf.get(id);
    if (i !== undefined) members.push(i);
  }
  if (members.length > 0) return members;
  const self = indexOf.get(anchorId);
  return self === undefined ? [] : [self];
}

/**
 * Centroid of `indices` in an interleaved position buffer. `null` when there
 * is nothing to average, or (with `seeded`) when any of them has no real
 * position yet.
 */
function centroid(
  positions: Float32Array,
  indices: readonly number[],
  seeded?: Uint8Array,
): { x: number; y: number } | null {
  if (indices.length === 0) return null;
  let x = 0;
  let y = 0;
  for (const i of indices) {
    if (seeded && seeded[i] !== 1) return null;
    x += positions[i * 2]!;
    y += positions[i * 2 + 1]!;
  }
  return { x: x / indices.length, y: y / indices.length };
}

/**
 * Centroid of the seeded (positioned) entries of a flat `[x0,y0,…]` buffer, or
 * `null` when none is seeded — the static path's default `forceCenter`.
 */
function seededCentroid(positions: Float32Array, seeded: Uint8Array): { x: number; y: number } | null {
  let x = 0;
  let y = 0;
  let n = 0;
  for (let i = 0; i < seeded.length; i++) {
    if (seeded[i] !== 1) continue;
    x += positions[i * 2]!;
    y += positions[i * 2 + 1]!;
    n++;
  }
  return n === 0 ? null : { x: x / n, y: y / n };
}

/**
 * Centroid of the sim nodes that start with a position, or `null` when none
 * does (a first load) — the live path's default `forceCenter`.
 */
function placedCentroid(nodes: readonly SimNode[]): { x: number; y: number } | null {
  let x = 0;
  let y = 0;
  let n = 0;
  for (const node of nodes) {
    if (node.x === undefined || node.y === undefined) continue;
    x += node.x;
    y += node.y;
    n++;
  }
  return n === 0 ? null : { x: x / n, y: y / n };
}

/** Centroid of the sim nodes at `indices` (all assumed positioned). */
function simCentroid(nodes: readonly SimNode[], indices: readonly number[]): { x: number; y: number } {
  let x = 0;
  let y = 0;
  for (const i of indices) {
    x += nodes[i]!.x ?? 0;
    y += nodes[i]!.y ?? 0;
  }
  return { x: x / indices.length, y: y / indices.length };
}
