/**
 * `CreateNodeBehaviour.throughTypes` (F29 of
 * rfc:feat-2026-12-18-the-modeller-board-wears-the-old-chrome): a click on a
 * node of a listed type (an empty model's frame, drawn as a node, not a group)
 * places a node there and names it; unlisted nodes still block; it composes
 * with `throughGroups`.
 *
 * Headless: `Canvas.initWithRenderer` with a `HeadlessRenderer` that carries a
 * fake canvas element (so the behaviour's DOM listeners attach) and stubbed
 * shape bounds (the headless renderer draws nothing, so it has none).
 */
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { HeadlessRenderer } from '@invana/canvas';
import { GraphCanvas } from '../../src/canvas/GraphCanvas';
import { GraphLayer } from '../../src/layer/GraphLayer';
import { CreateNodeBehaviour } from '../../src/behaviours/CreateNodeBehaviour';
import type { CreateNodePlacement } from '../../src/behaviours/CreateNodeBehaviour';

beforeAll(() => {
  const g = globalThis as Record<string, unknown>;
  function FakeCtx2D(): void {}
  FakeCtx2D.prototype.letterSpacing = '';
  g['CanvasRenderingContext2D'] = FakeCtx2D;
  const element = (): unknown => ({
    style: {}, addEventListener: () => {}, removeEventListener: () => {},
    getBoundingClientRect: () => ({ x: 0, y: 0, width: 800, height: 600, top: 0, left: 0 }),
    getContext: () => ({ font: '', measureText: (t: string) => ({ width: t.length * 7, actualBoundingBoxAscent: 8, actualBoundingBoxDescent: 2, fontBoundingBoxAscent: 10, fontBoundingBoxDescent: 3 }) }),
  });
  g['document'] ??= { createElement: element };
});

type Listener = (e: { clientX: number; clientY: number; button: number }) => void;

/** A canvas element stand-in that records its DOM listeners so a test can fire them. */
function fakeCanvasElement() {
  const listeners = new Map<string, Listener[]>();
  const el = {
    addEventListener: (type: string, fn: Listener) => listeners.set(type, [...(listeners.get(type) ?? []), fn]),
    removeEventListener: (type: string, fn: Listener) =>
      listeners.set(type, (listeners.get(type) ?? []).filter((f) => f !== fn)),
    getBoundingClientRect: () => ({ x: 0, y: 0, left: 0, top: 0, width: 800, height: 600 }),
  };
  const fire = (type: string, x: number, y: number) => {
    for (const fn of listeners.get(type) ?? []) fn({ clientX: x, clientY: y, button: 0 });
  };
  return { el, fire };
}

/** Bounds in world space — the headless renderer has none of its own. */
const BOUNDS: Record<string, { x: number; y: number; width: number; height: number }> = {
  outer: { x: 0, y: 0, width: 400, height: 400 },
  card: { x: 300, y: 300, width: 40, height: 40 },
  empty: { x: 500, y: 0, width: 200, height: 100 },
  // An empty-model frame drawn inside a group frame.
  nested: { x: 20, y: 20, width: 120, height: 80 },
};

function setup(opts: { throughGroups?: boolean; throughTypes?: string[] } = {}) {
  const { el, fire } = fakeCanvasElement();
  class ElementRenderer extends HeadlessRenderer {
    override readonly canvasElement = el as unknown as HTMLCanvasElement;
  }
  const canvas = new GraphCanvas();
  canvas.initWithRenderer(new ElementRenderer(), 800, 600);
  const layer = new GraphLayer({ id: 'graph', options: {} });
  canvas.layers.add(layer);
  canvas.layers.mountAll();
  layer.store.addNode({ id: 'outer', type: 'frame', style: { group: {} } });
  layer.store.addNode({ id: 'card', type: 'card', parentId: 'outer', position: { x: 320, y: 320 } });
  layer.store.addNode({ id: 'empty', type: 'frame.empty', position: { x: 600, y: 50 } });
  layer.store.addNode({ id: 'nested', type: 'frame.empty', parentId: 'outer', position: { x: 80, y: 60 } });
  const renderer = layer.getRenderer()!;
  vi.spyOn(renderer, 'getShapeWorldBounds').mockImplementation((id: string) => BOUNDS[id] ?? null);

  const placed: CreateNodePlacement[] = [];
  const behaviour = new CreateNodeBehaviour({
    id: 'create-node',
    targetLayerId: 'graph',
    enabled: true,
    ...(opts.throughGroups !== undefined ? { throughGroups: opts.throughGroups } : {}),
    ...(opts.throughTypes !== undefined ? { throughTypes: opts.throughTypes } : {}),
    createNode: (_world, placement) => {
      placed.push(placement);
      return null;
    },
  });
  canvas.behaviours.register(behaviour);

  /** A click at world point (x, y) on shape `hit`, or on the background. */
  const click = (x: number, y: number, hit?: string) => {
    const s = canvas.camera.toScreen(x, y);
    fire('pointerdown', s.x, s.y);
    if (hit) renderer.events.emit('shape:click', { id: hit, worldX: x, worldY: y, button: 0 });
    fire('click', s.x, s.y);
  };
  return { canvas, behaviour, placed, click, renderer };
}

describe('CreateNodeBehaviour throughTypes', () => {
  it('a click on a node of a listed type names that node', () => {
    const { placed, click, canvas } = setup({ throughTypes: ['frame.empty'] });
    click(600, 50, 'empty');
    expect(placed).toEqual([{ parentId: 'empty' }]);
    canvas.destroy();
  });

  it('a node of an unlisted type still takes the click', () => {
    const { placed, click, canvas } = setup({ throughTypes: ['frame.empty'] });
    click(320, 320, 'card');
    expect(placed).toHaveLength(0);
    canvas.destroy();
  });

  it('a group frame still takes the click without throughGroups', () => {
    const { placed, click, canvas } = setup({ throughTypes: ['frame.empty'] });
    click(200, 200, 'outer');
    expect(placed).toHaveLength(0);
    canvas.destroy();
  });

  it('unset or empty, the listed node takes the click, as before', () => {
    for (const throughTypes of [undefined, []]) {
      const { placed, click, canvas } = setup(throughTypes ? { throughTypes } : {});
      click(600, 50, 'empty');
      expect(placed).toHaveLength(0);
      click(750, 500);
      expect(placed).toEqual([{ parentId: null }]);
      canvas.destroy();
    }
  });

  it('with throughGroups, both pass and the smallest target wins', () => {
    const { placed, click, canvas } = setup({ throughGroups: true, throughTypes: ['frame.empty'] });
    click(50, 50, 'nested');
    click(200, 200, 'outer');
    click(600, 50, 'empty');
    click(320, 320, 'card');
    expect(placed).toEqual([{ parentId: 'nested' }, { parentId: 'outer' }, { parentId: 'empty' }]);
    canvas.destroy();
  });

  it('a passed-through node with no drawn bounds is still named', () => {
    const { placed, click, canvas, renderer } = setup({ throughTypes: ['frame.empty'] });
    vi.mocked(renderer.getShapeWorldBounds).mockReturnValue(null);
    click(600, 50, 'empty');
    expect(placed).toEqual([{ parentId: 'empty' }]);
    canvas.destroy();
  });

  it('setOptions turns it on live', () => {
    const { placed, click, behaviour, canvas } = setup();
    behaviour.setOptions({ throughTypes: ['frame.empty'] });
    click(600, 50, 'empty');
    expect(placed).toEqual([{ parentId: 'empty' }]);
    canvas.destroy();
  });
});
