/**
 * `ElkLayout` options. See the
 * [ELK reference](https://eclipse.dev/elk/reference.html) for the full
 * catalogue of algorithms and properties.
 *
 * Every field defaults to `undefined`. When omitted, ELK's own algorithm
 * defaults apply. The {@link ElkLayoutOptions.layoutOptions} escape hatch
 * passes raw property keys (`'elk.algorithm'`, `'elk.spacing.nodeNode'`,
 * etc.) straight through and wins over every convenience field above.
 *
 * @example
 * new ElkLayout({
 *   algorithm: 'layered',
 *   direction: 'RIGHT',
 *   nodeSpacing: 40,
 *   layerSpacing: 80,
 * });
 */

import type { OneShotLayoutOptions, ValueLookup } from '@invana/graph';
import type { GraphEdge, GraphNode } from '@invana/graph';

/**
 * Built-in ELK algorithm names shipped in `elkjs/lib/elk.bundled.js`.
 *
 * `'layered'` (Sugiyama hierarchical, the default) is the right choice for
 * most directed graphs. The other algorithms cover specialised cases:
 *
 *  - `'mrtree'` — tidy tree, single root.
 *  - `'radial'` — radial tree.
 *  - `'force'` — Eades / Fruchterman–Reingold force-directed.
 *  - `'stress'` — multi-dimensional scaling stress majorisation.
 *  - `'disco'` — disconnected-component packing wrapper.
 *  - `'sporeOverlap'` / `'sporeCompaction'` — SPOrE post-processors.
 *  - `'box'` / `'rectpacking'` — pack rectangles without edges.
 *  - `'random'` — debugging baseline.
 *  - `'fixed'` — keep user-supplied coordinates; only resolves edges.
 *
 * Pass any string to use a custom-registered algorithm.
 */
export type ElkAlgorithmName =
  | 'layered'
  | 'mrtree'
  | 'radial'
  | 'force'
  | 'stress'
  | 'disco'
  | 'sporeOverlap'
  | 'sporeCompaction'
  | 'box'
  | 'rectpacking'
  | 'random'
  | 'fixed'
  | (string & {});

/** Direction of the primary layout axis. Mapped to `elk.direction`. */
export type ElkDirection = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

/** Symmetric or per-side padding around the graph. Mapped to `elk.padding`. */
export type ElkPadding =
  | number
  | { top?: number; right?: number; bottom?: number; left?: number };

/**
 * Resolved node bounding box, in canvas units. ELK needs concrete width +
 * height for every node to place them — `ElkLayout` derives these from the
 * resolved node style by default, but you can override per-node via
 * {@link ElkLayoutOptions.nodeSize}.
 */
export interface NodeSize {
  width: number;
  height: number;
}

/**
 * `ElkLayout` constructor options. See top-level module doc.
 *
 * Extends {@link OneShotLayoutOptions}, so it also accepts `id` / `targetLayerId`
 * (registry + `config.activeLayout` wiring) and `transition` / `transitionEase`
 * (glide nodes to the ELK result instead of snapping — owned by the shared
 * `OneShotPositionLayout` base).
 */
export interface ElkLayoutOptions extends OneShotLayoutOptions {
  /**
   * Lay **groups** out as true nested containers — a compound layout. Each
   * group's members are nested under it in the ELK graph and ELK packs them
   * *inside* the group box, sized from the group's own `padding` /
   * `headerHeight`, so the group renders as one crisp contained cluster.
   *
   * A "group" here means what it means everywhere else in the engine: a node
   * whose resolved style carries `group` (`GraphLayer.isGroupNode`). A plain
   * `parentId` **tree** is *not* a group and lays out flat — `parentId` is the
   * shared hierarchy field, so nesting on it alone would box up ordinary trees.
   * A **collapsed** group is laid out as the single node the renderer draws in
   * its members' place; the members themselves keep their frozen positions.
   *
   * Default `true`. It costs nothing on a graph without groups — the compound
   * builder degenerates to exactly the flat graph — so pass `false` only to
   * force group members to be placed as ordinary free-floating nodes.
   *
   * Note that `elk.hierarchyHandling: INCLUDE_CHILDREN` (edges routed across
   * container boundaries) is applied only for algorithms that honour it —
   * `layered` today. Other algorithms still nest, but solve each container
   * separately.
   */
  includeGroups?: boolean;

  /**
   * **Pack the group frames in a block** instead of laying them out as one
   * layered problem. Each group's members are still laid out by the
   * {@link algorithm} (`layered`, along {@link direction}) inside their frame;
   * the top level — the frames and any node outside every frame — is then
   * packed by ELK's `rectpacking` into a block whose width : height is near
   * {@link packAspectRatio}, in data order (the first frame top-left).
   *
   * What changes against the default: a frame is placed by size, not by the
   * edges between frames, so an edge that crosses frames is not laid out by
   * ELK (it is drawn straight, end to end, or routed by the layer's edge type),
   * and with {@link edgeRouting} only the edges inside one frame get ELK routes.
   *
   * Applies only to `algorithm: 'layered'` (the default), with no
   * {@link partition}, on a run with **two or more** expanded group frames at
   * the top level; otherwise the run is exactly as without it. Default `false`.
   */
  packGroups?: boolean;
  /**
   * The block's target width : height when {@link packGroups} packs the
   * frames — `elk.aspectRatio`. Default `1.6`, a landscape screen's.
   */
  packAspectRatio?: number;
  /**
   * Take the block's width : height from the canvas viewport the layout runs
   * on (`GraphLayer.viewportAspectRatio`) instead of {@link packAspectRatio},
   * so the frames pack to the screen they open on; {@link packAspectRatio} is
   * the fallback before the layer mounts. Default `false`.
   */
  packToViewport?: boolean;
  /**
   * The gap between packed frames, px. Default {@link nodeSpacing}, else `40`.
   */
  packSpacing?: number;

  /** `elk.algorithm`. Default: `'layered'`. */
  algorithm?: ElkAlgorithmName;
  /** `elk.direction`. Algorithms that respect direction: `layered`, `mrtree`, ... */
  direction?: ElkDirection;

  /** `elk.spacing.nodeNode` — minimum gap between sibling nodes. */
  nodeSpacing?: number;
  /**
   * `elk.layered.spacing.nodeNodeBetweenLayers` — gap between consecutive
   * layers in the `layered` algorithm. Ignored by other algorithms.
   */
  layerSpacing?: number;
  /** `elk.spacing.edgeNode` — gap between an edge and a node. */
  edgeNodeSpacing?: number;
  /** `elk.spacing.edgeEdge` — gap between parallel edges. */
  edgeSpacing?: number;
  /**
   * `elk.edgeRouting`. When set, ELK computes node-avoiding edge geometry and
   * `ElkLayout` hands each route to the layer as **layout geometry**
   * (`GraphLayer.setLayoutGeometry`) — never onto the edge — typed by the mode:
   * `ORTHOGONAL` → `orth`, `SPLINES` → `spline` (the points are Bézier control
   * points), `POLYLINE` → `straight`. A route draws only under a layer edge
   * type of its family (Straight · Curved · Orthogonal), so the layer's edge
   * type still decides, and it is cleared when another layout runs. Unset:
   * only node positions are written. Ignored by `radial`.
   *
   * `'ORTHOGONAL'` is the intended value for `layered` graphs. Routing assumes
   * nodes whose `node.position` is their CENTRE (circle natively; the
   * `composite` shape via `GraphLayer`'s centre-fit). Top-left-origin shapes
   * (e.g. `rect`) would render offset from the computed routes.
   */
  edgeRouting?: 'ORTHOGONAL' | 'POLYLINE' | 'SPLINES';
  /**
   * The node a rooted algorithm starts from. `layered`: the node is put in the
   * first layer (`elk.layered.layering.layerConstraint: FIRST`). `radial`: the node is
   * the centre. Ignored when it isn't a top-level node of the run.
   *
   * Unset, the root follows `resolveLayoutRoot` from `@invana/graph`:
   * `layered` starts from the nodes with no incoming edge and names one only
   * when there are none (the selection, else the most-connected node);
   * `radial` centres on the selection, else the most-connected node.
   */
  rootNodeId?: string;
  /**
   * How the root is chosen when {@link rootNodeId} is unset. `'auto'` (the
   * default) follows the rule above; `'selection'` starts from the first
   * selected node, read when the run starts, and falls back to the rule when
   * nothing is selected.
   */
  root?: 'auto' | 'selection';
  /**
   * Pins every node to a numbered **column** — ELK's partitioning
   * (`elk.partitioning.activate`, per node `elk.partitioning.partition`). The
   * lookup reads the column off the record, as data, so a saved config carries
   * it: `{ bind: 'data.lane', map: { source: 0, step: 1, sink: 2 } }`.
   *
   * Columns run along {@link direction} in ascending order; an edge from a
   * higher column to a lower one is drawn backwards rather than moving a node.
   * A node the lookup matches nothing for gets {@link ValueLookup.fallback},
   * else column `0`. A column `map` names that no node fills keeps its place
   * (one {@link defaultNodeSize} wide) when a filled column lies beyond it, so
   * the columns after it do not close up. Setting it drops the `layered` root pin
   * ({@link rootNodeId}): the columns already say where each node starts.
   *
   * Honoured by `layered` only; other algorithms ignore it.
   */
  partition?: ValueLookup<number>;
  /** `elk.radial.radius` — the gap between a `radial` layout's rings. ELK's default is small (about 60). */
  ringSpacing?: number;
  /** `elk.padding` — graph-level padding. */
  padding?: ElkPadding;

  /**
   * Fallback bounding box used when {@link nodeSize} is not provided and
   * the node has no resolvable `style.shape`. Default `{ width: 40, height: 40 }`.
   */
  defaultNodeSize?: NodeSize;

  /**
   * Per-node bounding box override. Called once per node at the start of
   * `apply()` with the underlying `GraphNode`. When omitted, `ElkLayout`
   * reads `style.shape` via the layer's `resolveNodeStyle` and falls back
   * to {@link defaultNodeSize} when no shape is found.
   *
   * Return tight bounds — ELK adds spacing on top, so over-sized boxes
   * blow up the final layout.
   */
  nodeSize?: (node: GraphNode) => NodeSize;

  /**
   * Names the edges that are **returns** rather than forward flow — a retry
   * arc, a state-machine transition back to an earlier state, a BPMN loop.
   *
   * A layered algorithm cannot draw a cycle, so ELK breaks it: it reverses one
   * edge of the cycle and threads **dummy nodes** through every layer the
   * reversed edge spans. Those dummies take real vertical slots, which pushes
   * the nodes either side of them out of line — the "staggered band" a
   * feedback loop always produces. ELK is doing the right general thing; it
   * just has no way of knowing the edge *means* "go back".
   *
   * Edges this predicate accepts are **withheld from the ELK graph entirely**,
   * so ELK lays out the remaining DAG with no cycle to break and no dummies.
   * They are then routed afterwards along a reserved lane clear of every node
   * box (see `elk.layered.spacing` notes in the package CLAUDE.md), which is
   * how BPMN and yFiles draw the same picture.
   *
   * Opt-in, and deliberately a predicate rather than automatic cycle
   * detection: which edge of a cycle is "the return" is a question about what
   * the diagram means, not about its topology, and the answer belongs to the
   * author. Mirrors {@link ElkLayoutOptions.nodeSize} in shape.
   *
   * Withholding an edge changes only its **routing**; both endpoints are still
   * laid out, and an edge whose removal disconnects the graph simply leaves
   * ELK placing the two components independently.
   *
   * @example
   * ```ts
   * new ElkLayout({ feedbackEdges: (e) => e.type === 'RETRY' })
   * ```
   */
  feedbackEdges?: (edge: GraphEdge) => boolean;

  /**
   * Gap between the outermost node box and the first return lane, and between
   * consecutive lanes when several returns stack. Default `36`.
   */
  feedbackLaneGap?: number;

  /**
   * Free-form ELK property bag, merged into the root graph's
   * `layoutOptions` after the convenience fields above. Use for any
   * property the typed surface doesn't cover (`elk.layered.crossingMinimization.strategy`,
   * `elk.aspectRatio`, etc.). Later keys win.
   */
  layoutOptions?: Record<string, string>;

  /**
   * Factory for the Web Worker that runs the ELK solver off the main thread.
   *
   * `ElkLayout` runs ELK in a worker by default — the solve is CPU-heavy and
   * super-linear in graph size, so running it on the main thread freezes the
   * UI (no paint, no input) for the whole computation. That is especially
   * visible when a one-shot algorithm re-runs on every streaming update. The
   * worker keeps the main thread responsive while ELK works.
   *
   * The default factory loads `dist/elk-worker.min.js`, shipped beside the
   * bundle, with `new Worker(new URL('./elk-worker.min.js', import.meta.url))`
   * — the form bundlers (Vite, webpack 5, Rollup) emit as a worker asset. In
   * Vite dev, exclude `@invana/graph-layout-elkjs` from `optimizeDeps` so the
   * URL stays beside the bundle. Override only for a bundler that needs
   * another idiom.
   *
   * When no `Worker` global exists (Node, SSR, test runners), worker
   * construction throws, or the worker fails (its script did not load),
   * `ElkLayout` falls back to the synchronous `elkjs/lib/elk.bundled.js` build
   * — correct, but main-thread-blocking. A run never waits on a dead worker.
   */
  workerFactory?: (url?: string) => Worker;
}
