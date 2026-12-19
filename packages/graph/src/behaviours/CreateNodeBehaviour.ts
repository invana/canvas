/**
 * `CreateNodeBehaviour` — click empty canvas to add a node to a `GraphLayer`.
 *
 * Layer-scoped; mutates the store directly (like `DragNodeBehaviour`) and also
 * fires an `onNodeCreate` callback. A `createNode` factory lets the consumer
 * shape the node (id, style, data) or veto by returning `null`.
 *
 * Background-click detection mirrors `ClickSelectBehaviour`: the renderer fires
 * `shape:click` / `connector:click` synchronously during the native DOM click,
 * so a flag set there tells us the click landed on an element (don't create).
 * A pointer-move threshold between `pointerdown` and `click` distinguishes a
 * click from a camera pan.
 *
 * Default `enabled: false` — register, then explicitly enable. To tie it to the
 * modeller's Add tool, enable it with `modes: ['add']`: it then runs only while
 * `view.interaction.viewMode` is `'add'` (the `tool.active` command / `useTool`),
 * with no host-side gating. The Add tool's node kind is
 * `viewModeArgs.nodeKind` — read it in `createNode`.
 *
 * **Placing inside a group.** By default a click on any shape — an expanded
 * group frame included — is an element hit and creates nothing. With
 * `throughGroups: true` a click on an *expanded* group frame passes through it
 * (a collapsed group still reads as a node and blocks); the node is placed at
 * the point and `createNode(world, { parentId })` names the innermost expanded
 * group whose drawn bounds hold the point (`null` outside every frame). The
 * built-in factory sets that `parentId` on the record it makes.
 *
 * **Placing on a named node type.** Some frames are drawn as ordinary nodes,
 * not groups — the Modeller draws a model with no types as one sized node
 * (`schema.frame.empty`), since a group with no members has nothing to size
 * it. List such node types in `throughTypes`: a click on a node of a listed
 * type passes through it like an expanded frame, and that node is a
 * placement target — `placement.parentId` names it. With both options set,
 * the smallest target whose drawn bounds hold the point wins.
 */

import { Behaviour, type BehaviourOptions, type CanvasContext } from '@invana/canvas';

import { GraphLayer } from '../layer/GraphLayer';
import { UNKNOWN_TYPE } from '../store';
import type {
  GraphNode,
} from '../store/types';

/**
 * Where a click is placing a node — the second argument of
 * {@link CreateNodeBehaviourOptions.createNode}.
 */
export interface CreateNodePlacement {
  /**
   * The placement target under the click — the innermost expanded group frame
   * (with `throughGroups`) or node of a `throughTypes` type whose drawn bounds
   * hold it — or `null` outside every target. Only ever non-null with one of
   * those options: without them a click on a frame creates nothing.
   */
  parentId: string | null;
}

/** Constructor options for `CreateNodeBehaviour`. */
export interface CreateNodeBehaviourOptions extends BehaviourOptions {
  /** Required — the `GraphLayer` id this behaviour adds nodes to. */
  targetLayerId: string;

  /**
   * Build the node to insert from the click's world position and the group
   * frame under it ({@link CreateNodePlacement}). Return `null` to veto
   * creation. Default: `{ id: <generated>, position, parentId? }`.
   */
  createNode?: (world: { x: number; y: number }, placement: CreateNodePlacement) => GraphNode | null;

  /**
   * Let a click on an **expanded group frame** place a node inside it instead
   * of counting as an element hit. The frame under the point reaches
   * `createNode` as `placement.parentId`. Collapsed groups, ordinary nodes and
   * edges still block. Default `false` — a click on any shape creates nothing.
   * Read at click time, so `setOptions({ throughGroups })` applies live.
   */
  throughGroups?: boolean;

  /**
   * Node types (`GraphNode.type`) that stand for a frame: a click on a node of
   * a listed type places a node there instead of counting as an element hit,
   * and that node reaches `createNode` as `placement.parentId`. For a frame
   * drawn as an ordinary node rather than a group (an empty model's frame).
   * Nodes of other types still block. Default `[]` — no type passes. Works
   * with or without `throughGroups`; with both, the smallest target under the
   * point wins. Read at click time, so `setOptions({ throughTypes })` applies
   * live.
   */
  throughTypes?: readonly string[];

  /** Fired after a node is added to the store. */
  onNodeCreate?: (node: GraphNode) => void;
}

let createNodeSeq = 0;

export class CreateNodeBehaviour extends Behaviour<CreateNodeBehaviourOptions> {
  override readonly kind = 'create-node';
  private layer: GraphLayer | null = null;
  private ctxRef: CanvasContext | null = null;
  private canvasEl: HTMLCanvasElement | null = null;

  // Both live-read from `_options` (consumed at click-time) so `setOptions`
  // applies. `makeNode` falls back to the built-in id/position factory.
  private get makeNode(): (world: { x: number; y: number }, placement: CreateNodePlacement) => GraphNode | null {
    return (
      this._options.createNode ??
      ((world, { parentId }) => ({
        id: `n-${Date.now().toString(36)}-${(createNodeSeq++).toString(36)}`,
        // The built-in factory knows nothing about the domain, so the record it
        // makes has no meaningful kind. Supply `createNode` to give one.
        type: UNKNOWN_TYPE,
        position: { x: world.x, y: world.y },
        ...(parentId !== null ? { parentId } : {}),
      }))
    );
  }
  private get onNodeCreate(): ((node: GraphNode) => void) | undefined {
    return this._options.onNodeCreate;
  }

  /** Subscription disposers. */
  private subs: Array<() => void> = [];
  /** The placement target the in-flight click passed through, if any. */
  private passedThrough: string | null = null;
  /** True when the in-flight click already landed on a node/edge. */
  private clickConsumedByElement = false;
  /** Pointerdown screen-position — used to distinguish a click from a drag/pan. */
  private pointerDownScreen: { x: number; y: number } | null = null;

  constructor(opts: CreateNodeBehaviourOptions) {
    super({ ...opts, shortcuts: opts.shortcuts ?? ['pointer+click'] });
  }

  // ─── Lifecycle ──────────────────────────────────────────────────────────

  protected override onRegister(ctx: CanvasContext): void {
    const layer = ctx.layers.get<GraphLayer>(this.targetLayerId!);
    if (!layer) {
      throw new Error(`CreateNodeBehaviour "${this.id}": layer "${this.targetLayerId}" not found.`);
    }
    this.layer = layer;
    this.ctxRef = ctx;
    this.canvasEl = ctx.canvasElement ?? null;

    const renderer = layer.getRenderer();
    if (!renderer) {
      throw new Error(`CreateNodeBehaviour "${this.id}": target layer is not mounted.`);
    }

    // With `throughGroups`, an expanded frame is not an element hit: the click
    // falls through to the background handler, which finds the frame by bounds.
    // With `throughTypes`, a node of a listed type passes the same way.
    const consumeShape = ({ id }: { id: string }): void => {
      if (this.isTarget(id)) {
        this.passedThrough = id;
        return;
      }
      this.clickConsumedByElement = true;
    };
    const consume = (): void => {
      this.clickConsumedByElement = true;
    };
    const DRAG_VS_CLICK_PX = 4;
    const onPointerDown = (e: PointerEvent): void => {
      this.pointerDownScreen = e.button === 0 ? { x: e.clientX, y: e.clientY } : null;
    };
    const onClick = (e: MouseEvent): void => {
      const down = this.pointerDownScreen;
      this.pointerDownScreen = null;
      const passed = this.passedThrough;
      this.passedThrough = null;
      if (this.clickConsumedByElement) {
        this.clickConsumedByElement = false;
        return;
      }
      if (!this.isEnabled || e.button !== 0 || !this.layer || !this.ctxRef) return;
      if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) > DRAG_VS_CLICK_PX) return;

      const { screenX, screenY } = this.clientToScreen(e.clientX, e.clientY);
      const world = this.ctxRef.camera.toWorld(screenX, screenY);
      // The target the click passed through stands in when it has no drawn bounds.
      const parentId = this.targetAt(world) ?? passed;
      const node = this.makeNode({ x: world.x, y: world.y }, { parentId });
      if (!node) return;
      this.layer.store.addNode(node);
      // Hand back the *stored* record: the store normalises `type`, and a
      // consumer reading `n.type` should see what is actually in the graph, not
      // what the factory happened to leave out.
      this.onNodeCreate?.(this.layer.store.getNode(node.id) ?? { ...node, type: node.type || UNKNOWN_TYPE });
    };

    renderer.events.on('shape:click', consumeShape);
    renderer.events.on('connector:click', consume);
    const el = ctx.canvasElement;
    if (el) {
      el.addEventListener('pointerdown', onPointerDown);
      el.addEventListener('click', onClick);
    }

    this.subs.push(
      () => renderer.events.off('shape:click', consumeShape),
      () => renderer.events.off('connector:click', consume),
      () => {
        if (el) {
          el.removeEventListener('pointerdown', onPointerDown);
          el.removeEventListener('click', onClick);
        }
      },
    );
  }

  protected override onDestroy(): void {
    for (const off of this.subs) off();
    this.subs.length = 0;
    this.layer = null;
    this.ctxRef = null;
    this.canvasEl = null;
  }

  /**
   * True when node `id` is a placement target under the current options: an
   * expanded group frame (`throughGroups`) or a node of a `throughTypes` type.
   */
  private isTarget(id: string): boolean {
    const layer = this.layer;
    if (!layer) return false;
    if (this._options.throughGroups && layer.getGroupRole(id) === 'expanded') return true;
    const types = this._options.throughTypes;
    if (!types?.length) return false;
    const type = layer.store.getNode(id)?.type;
    return type !== undefined && types.includes(type);
  }

  /**
   * The innermost visible placement target ({@link isTarget}) whose drawn
   * bounds hold `world` — the smallest such, since a nested frame sits inside
   * its parent — or `null` when the point is outside every target.
   */
  private targetAt(world: { x: number; y: number }): string | null {
    const layer = this.layer;
    const renderer = layer?.getRenderer();
    if (!layer || !renderer) return null;
    if (!this._options.throughGroups && !this._options.throughTypes?.length) return null;
    let best: { id: string; area: number } | null = null;
    for (const node of layer.store.nodes()) {
      if (!layer.store.isNodeVisible(node.id) || !this.isTarget(node.id)) continue;
      const b = renderer.getShapeWorldBounds(node.id);
      if (!b || world.x < b.x || world.y < b.y || world.x > b.x + b.width || world.y > b.y + b.height) continue;
      const area = b.width * b.height;
      if (!best || area < best.area) best = { id: node.id, area };
    }
    return best?.id ?? null;
  }

  private clientToScreen(clientX: number, clientY: number): { screenX: number; screenY: number } {
    if (!this.canvasEl) return { screenX: clientX, screenY: clientY };
    const rect = this.canvasEl.getBoundingClientRect();
    return { screenX: clientX - rect.left, screenY: clientY - rect.top };
  }
}
