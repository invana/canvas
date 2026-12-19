/**
 * `CreateNodeBehaviour.throughGroups` (F3 of
 * rfc:feat-2026-12-18-the-modeller-board-wears-the-old-chrome): a click on an
 * expanded group frame places a node inside it and names the innermost frame
 * under the point; without the option the frame takes the click as before.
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

/** Frame bounds in world space — the headless renderer has none of its own. */
const BOUNDS: Record<string, { x: number; y: number; width: number; height: number }> = {
  outer: { x: 0, y: 0, width: 400, height: 400 },
  inner: { x: 100, y: 100, width: 100, height: 100 },
  card: { x: 300, y: 300, width: 40, height: 40 },
};

function setup(opts: { throughGroups?: boolean; collapsed?: boolean } = {}) {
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
  layer.store.addNode({ id: 'inner', type: 'frame', parentId: 'outer', style: { group: {} } });
  layer.store.addNode({ id: 'card', type: 'card', parentId: 'outer', position: { x: 320, y: 320 } });
  if (opts.collapsed) layer.store.addNodeState('inner', 'collapsed');
  const renderer = layer.getRenderer()!;
  vi.spyOn(renderer, 'getShapeWorldBounds').mockImplementation((id: string) => BOUNDS[id] ?? null);

  const placed: Array<{ world: { x: number; y: number }; placement: CreateNodePlacement }> = [];
  const behaviour = new CreateNodeBehaviour({
    id: 'create-node',
    targetLayerId: 'graph',
    enabled: true,
    ...(opts.throughGroups !== undefined ? { throughGroups: opts.throughGroups } : {}),
    createNode: (world, placement) => {
      placed.push({ world, placement });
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
  return { canvas, layer, behaviour, placed, click };
}

describe('CreateNodeBehaviour throughGroups', () => {
  it('a click on a frame names that frame', () => {
    const { placed, click, canvas } = setup({ throughGroups: true });
    click(50, 50, 'outer');
    expect(placed).toHaveLength(1);
    expect(placed[0]!.placement).toEqual({ parentId: 'outer' });
    expect(placed[0]!.world.x).toBeCloseTo(50);
    expect(placed[0]!.world.y).toBeCloseTo(50);
    canvas.destroy();
  });

  it('nested frames name the innermost', () => {
    const { placed, click, canvas } = setup({ throughGroups: true });
    click(150, 150, 'inner');
    expect(placed[0]!.placement).toEqual({ parentId: 'inner' });
    canvas.destroy();
  });

  it('outside every frame names none', () => {
    const { placed, click, canvas } = setup({ throughGroups: true });
    click(600, 500);
    expect(placed[0]!.placement).toEqual({ parentId: null });
    canvas.destroy();
  });

  it('an ordinary node still takes the click', () => {
    const { placed, click, canvas } = setup({ throughGroups: true });
    click(320, 320, 'card');
    expect(placed).toHaveLength(0);
    canvas.destroy();
  });

  it('a collapsed frame takes the click like a node, and is not named', () => {
    const { placed, click, canvas } = setup({ throughGroups: true, collapsed: true });
    click(150, 150, 'inner');
    expect(placed).toHaveLength(0);
    click(50, 50, 'outer');
    expect(placed[0]!.placement).toEqual({ parentId: 'outer' });
    canvas.destroy();
  });

  it('without the option the frame takes the click, as before', () => {
    const { placed, click, canvas } = setup();
    click(50, 50, 'outer');
    expect(placed).toHaveLength(0);
    click(600, 500);
    expect(placed[0]!.placement).toEqual({ parentId: null });
    canvas.destroy();
  });

  it('setOptions turns it on live', () => {
    const { placed, click, behaviour, canvas } = setup();
    behaviour.setOptions({ throughGroups: true });
    click(50, 50, 'outer');
    expect(placed[0]!.placement).toEqual({ parentId: 'outer' });
    canvas.destroy();
  });

  it('the built-in factory puts the node in the frame', () => {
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
    const renderer = layer.getRenderer()!;
    vi.spyOn(renderer, 'getShapeWorldBounds').mockImplementation((id: string) => BOUNDS[id] ?? null);
    const created = vi.fn();
    canvas.behaviours.register(
      new CreateNodeBehaviour({ id: 'create-node', targetLayerId: 'graph', enabled: true, throughGroups: true, onNodeCreate: created }),
    );
    const s = canvas.camera.toScreen(50, 50);
    fire('pointerdown', s.x, s.y);
    renderer.events.emit('shape:click', { id: 'outer', worldX: 50, worldY: 50, button: 0 });
    fire('click', s.x, s.y);
    expect(created).toHaveBeenCalledTimes(1);
    expect(created.mock.calls[0]![0].parentId).toBe('outer');
    canvas.destroy();
  });
});
