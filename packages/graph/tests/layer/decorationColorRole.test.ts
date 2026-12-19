/**
 * A decoration's `colorRole` takes its colour from the layer's theme palette
 * (Q3 / F19 of rfc:feat-2026-12-18-the-modeller-board-wears-the-old-chrome):
 * the Modeller's selection ring is the theme's accent, not the canonical yellow.
 */
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { Canvas, HeadlessRenderer } from '@invana/canvas';
import { GraphLayer } from '../../src/layer/GraphLayer';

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

function mount() {
  const canvas = new Canvas();
  canvas.initWithRenderer(new HeadlessRenderer(), 800, 600);
  const layer = new GraphLayer({
    id: 'graph',
    options: {
      node: {
        state: {
          selected: { decorations: [{ kind: 'ring', id: 'canonical-select-ring', colorRole: 'accent', color: 0x123456, width: 2, gap: 2 }] },
          plain: { decorations: [{ kind: 'ring', id: 'plain-ring', color: 0x123456, width: 2 }] },
        },
      },
    },
  });
  canvas.layers.add(layer);
  canvas.layers.mountAll();
  const spy = vi.spyOn(layer.getRenderer()!, 'setDecoration');
  layer.store.addNode({ id: 'n', type: 't' });
  layer.store.flush();
  layer.flush();
  const ring = (slot: string) =>
    (spy.mock.calls.filter((c) => c[0] === 'n' && c[1] === slot).at(-1)?.[2] as { style: { color: number; colorRole?: string } } | null)?.style;
  return { canvas, layer, ring };
}

describe('decoration colorRole', () => {
  it("draws a role's colour from the palette, over the style's own", () => {
    const { canvas, layer, ring } = mount();
    layer.store.addNodeState('n', 'selected');
    layer.store.flush();
    layer.flush();
    expect(ring('canonical-select-ring')?.color).toBe(layer.roleColor('accent'));
    expect(ring('canonical-select-ring')).not.toHaveProperty('colorRole');
    canvas.destroy();
  });

  it('leaves a decoration without a role on its own colour', () => {
    const { canvas, layer, ring } = mount();
    layer.store.addNodeState('n', 'plain');
    layer.store.flush();
    layer.flush();
    expect(ring('plain-ring')?.color).toBe(0x123456);
    canvas.destroy();
  });
});

describe('the canonical selection (F30)', () => {
  it("wears the palette's selectionRing, ring and halo, on a layer with no selection overlay", () => {
    const canvas = new Canvas();
    canvas.initWithRenderer(new HeadlessRenderer(), 800, 600);
    const layer = new GraphLayer({ id: 'graph', options: {} });
    canvas.layers.add(layer);
    canvas.layers.mountAll();
    const spy = vi.spyOn(layer.getRenderer()!, 'setDecoration');
    layer.store.addNode({ id: 'n', type: 't' });
    layer.store.addNodeState('n', 'selected');
    layer.store.flush();
    layer.flush();
    const style = (slot: string) =>
      (spy.mock.calls.filter((c) => c[0] === 'n' && c[1] === slot).at(-1)?.[2] as { style: { color: number } } | null)?.style;
    const ring = layer.roleColor('selectionRing');
    expect(ring).toBeDefined();
    expect(ring).not.toBe(0xfacc15);
    expect(style('canonical-select-ring')?.color).toBe(ring);
    expect(style('canonical-select-halo')?.color).toBe(ring);
    canvas.destroy();
  });
});
