/**
 * `DrawEdgeBehaviour` drag feedback and the pending line (F21 / F22 of
 * rfc:feat-2026-12-18-the-modeller-board-wears-the-old-chrome): source and
 * target states, refused targets dimmed and refused, the pill and tooltip on
 * the draft line, and `setPending` keeping a line after the drop.
 *
 * Headless: `HeadlessRenderer` with a fake canvas element; `hitTest` is
 * stubbed to the shape under the cursor and `window` is a listener map.
 */
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { HeadlessRenderer } from '@invana/canvas';
import { GraphCanvas } from '../../src/canvas/GraphCanvas';
import { GraphLayer } from '../../src/layer/GraphLayer';
import { DrawEdgeBehaviour, type DrawEdgeBehaviourOptions } from '../../src/behaviours/DrawEdgeBehaviour';

type Listener = (e: { clientX: number; clientY: number }) => void;
const windowListeners = new Map<string, Listener[]>();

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
  g['window'] ??= {
    addEventListener: (t: string, fn: Listener) => windowListeners.set(t, [...(windowListeners.get(t) ?? []), fn]),
    removeEventListener: (t: string, fn: Listener) => windowListeners.set(t, (windowListeners.get(t) ?? []).filter((f) => f !== fn)),
  };
});
afterEach(() => windowListeners.clear());

const fireWindow = (type: string, x = 0, y = 0) => {
  for (const fn of windowListeners.get(type) ?? []) fn({ clientX: x, clientY: y });
};

function setup(opts: Partial<DrawEdgeBehaviourOptions> = {}) {
  const el = {
    addEventListener: () => {},
    removeEventListener: () => {},
    setPointerCapture: () => {},
    releasePointerCapture: () => {},
    getBoundingClientRect: () => ({ x: 0, y: 0, left: 0, top: 0, width: 800, height: 600 }),
  };
  class ElementRenderer extends HeadlessRenderer {
    override readonly canvasElement = el as unknown as HTMLCanvasElement;
  }
  const canvas = new GraphCanvas();
  canvas.initWithRenderer(new ElementRenderer(), 800, 600);
  const layer = new GraphLayer({ id: 'graph', options: {} });
  canvas.layers.add(layer);
  canvas.layers.mountAll();
  layer.store.addNode({ id: 'frame', type: 'frame', style: { group: {} } });
  for (const id of ['a', 'b', 'c']) layer.store.addNode({ id, type: 't', parentId: 'frame' });
  layer.store.addNode({ id: 'other', type: 't' });
  layer.store.flush();
  layer.flush();
  const renderer = layer.getRenderer()!;
  let under: string | null = null;
  vi.spyOn(renderer, 'hitTest').mockImplementation(() => (under ? { kind: 'shape', id: under } : null) as never);
  const decorations = vi.spyOn(renderer, 'setDecoration');
  const shapes = vi.spyOn(renderer, 'addShape');
  const tip = () =>
    renderer.hasShape('__draw_edge_tip__')
      ? (shapes.mock.calls.filter((c) => c[0] === '__draw_edge_tip__').at(-1)?.[1] as unknown as { parts: { text: string }[] }).parts.map((p) => p.text)
      : null;
  const created: string[] = [];
  const behaviour = new DrawEdgeBehaviour({
    id: 'draw-edge',
    targetLayerId: 'graph',
    enabled: true,
    createEdge: (s, t) => {
      created.push(`${s}->${t}`);
      return null;
    },
    ...opts,
  });
  canvas.behaviours.register(behaviour);

  const press = (id: string) => renderer.events.emit('shape:pointerdown', { id, worldX: 0, worldY: 0, button: 0, pointerId: 1 } as never);
  const moveOver = (id: string | null) => {
    under = id;
    fireWindow('pointermove', 10, 10);
  };
  const release = () => fireWindow('pointerup');
  const states = (id: string) => layer.store.nodeStatesOf(id);
  const decoration = (id: string, slot: string) =>
    decorations.mock.calls.filter((c) => c[0] === id && c[1] === slot).at(-1)?.[2] as
      | { style: { content: { text: string } } }
      | null
      | undefined;
  return { canvas, layer, renderer, behaviour, press, moveOver, release, states, decoration, tip, created };
}

describe('DrawEdgeBehaviour drag feedback', () => {
  it('puts the source and target states on and takes them off after the drop', () => {
    const t = setup({ sourceState: 'src', targetState: 'tgt' });
    t.press('a');
    expect(t.states('a')).toContain('src');
    t.moveOver('b');
    expect(t.states('b')).toContain('tgt');
    t.moveOver('other');
    expect(t.states('b')).not.toContain('tgt');
    expect(t.states('other')).toContain('tgt');
    t.release();
    expect(t.created).toEqual(['a->other']);
    expect(t.states('a')).not.toContain('src');
    expect(t.states('other')).not.toContain('tgt');
    t.canvas.destroy();
  });

  it('dims and refuses what canDrop refuses — never a frame with members', () => {
    const t = setup({ canDrop: (_s, target) => target === 'other' });
    t.press('a');
    expect(t.states('b')).toContain('dimmed');
    expect(t.states('c')).toContain('dimmed');
    expect(t.states('other')).not.toContain('dimmed');
    expect(t.states('frame')).not.toContain('dimmed');
    t.moveOver('b');
    t.release();
    expect(t.created).toEqual([]);
    expect(t.states('b')).not.toContain('dimmed');
    t.canvas.destroy();
  });

  it('draws the pill and the tooltip over a valid target only', () => {
    const t = setup({
      draftLabel: (s, target) => `${s} = ${target}`,
      describeDrop: (_s, target) => ({ title: target, text: 'Release to link.' }),
    });
    t.press('a');
    t.moveOver('b');
    expect(t.decoration('__draw_edge__', 'label')?.style.content.text).toBe('a = b');
    expect(t.tip()).toEqual(['b', 'Release to link.']);
    t.moveOver(null);
    expect(t.decoration('__draw_edge__', 'label')).toBeNull();
    expect(t.tip()).toBeNull();
    t.moveOver('c');
    t.release();
    expect(t.tip()).toBeNull();
    t.canvas.destroy();
  });

  it('is silent with no feedback options, as before', () => {
    const t = setup();
    t.press('a');
    t.moveOver('b');
    expect(t.states('a')).toEqual([]);
    expect(t.states('b')).toEqual([]);
    expect(t.decoration('__draw_edge__', 'label')).toBeUndefined();
    t.release();
    expect(t.created).toEqual(['a->b']);
    t.canvas.destroy();
  });
});

describe('DrawEdgeBehaviour.setPending', () => {
  it('keeps a labelled line with both ends marked, and clears it', () => {
    const t = setup({ sourceState: 'src', targetState: 'tgt', draftLabel: () => '≡ tag = code' });
    t.behaviour.setPending({ source: 'a', target: 'other' });
    expect(t.renderer.hasConnector('__draw_edge_pending__')).toBe(true);
    expect(t.decoration('__draw_edge_pending__', 'label')?.style.content.text).toBe('≡ tag = code');
    expect(t.states('a')).toContain('src');
    expect(t.states('other')).toContain('tgt');
    t.behaviour.setPending(null);
    expect(t.renderer.hasConnector('__draw_edge_pending__')).toBe(false);
    expect(t.states('a')).not.toContain('src');
    expect(t.states('other')).not.toContain('tgt');
    t.canvas.destroy();
  });

  it('a drop onto the pending ends leaves their states to the pending line', () => {
    const t = setup({ sourceState: 'src', targetState: 'tgt' });
    t.press('a');
    t.moveOver('other');
    t.behaviour.setPending({ source: 'a', target: 'other', label: null });
    t.release();
    expect(t.states('a')).toContain('src');
    expect(t.states('other')).toContain('tgt');
    t.behaviour.setPending(null);
    expect(t.states('a')).toEqual([]);
    t.canvas.destroy();
  });

  it('a missing end draws nothing', () => {
    const t = setup();
    t.behaviour.setPending({ source: 'a', target: 'gone' });
    expect(t.renderer.hasConnector('__draw_edge_pending__')).toBe(false);
    expect(t.behaviour.getPending()).toBeNull();
    t.canvas.destroy();
  });
});
