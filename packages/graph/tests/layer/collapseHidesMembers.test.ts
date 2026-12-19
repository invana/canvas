/**
 * Collapsing a group must hide its members whichever way the flip arrives.
 *
 * The renderer split turns on this inversion: a layer resolves style +
 * templates into specs and puts them in the kernel, so a renderer can subscribe
 * and project rather than being pushed at. These tests pin the contract that
 * makes that possible — specs land, deltas report, and removals clean up.
 *
 * Headless: `Canvas.initWithRenderer` with the shipped `HeadlessRenderer`, so this runs
 * with no GPU and no DOM beyond the text-metrics stub below.
 *
 * See `docs/renderer-split-design.md` §2 and §4.2b.
 */
import { beforeAll, describe, expect, it } from 'vitest';
import { Canvas , HeadlessRenderer } from '@invana/canvas';
import { GraphLayer } from '../../src/layer/GraphLayer';
import { COLLAPSED_STATE, type NodeStyle } from '../../src/layer/types';

/**
 * Two node-environment gaps to fill: pixi measures text through a 2D context,
 * and `pixi-viewport` attaches listeners to a DOM element at construction.
 */
beforeAll(() => {
  const g = globalThis as Record<string, unknown>;
  function FakeCtx2D(): void {}
  FakeCtx2D.prototype.letterSpacing = '';
  g['CanvasRenderingContext2D'] = FakeCtx2D;
  const element = (): unknown => ({
    style: {},
    addEventListener: () => {},
    removeEventListener: () => {},
    getBoundingClientRect: () => ({ x: 0, y: 0, width: 800, height: 600, top: 0, left: 0 }),
    getContext: () => ({
      font: '',
      measureText: (t: string) => ({
        width: t.length * 7,
        actualBoundingBoxAscent: 8,
        actualBoundingBoxDescent: 2,
        fontBoundingBoxAscent: 10,
        fontBoundingBoxDescent: 3,
      }),
    }),
  });
  g['document'] ??= { createElement: element };
});

function mountGroup(groupStates?: string[]): { canvas: Canvas; layer: GraphLayer } {
  const canvas = new Canvas();
  canvas.initWithRenderer(new HeadlessRenderer(), 800, 600);
  const layer = new GraphLayer({
    id: 'graph',
    options: {
      initData: {
        nodes: [
          { type: 'node', id: 'g', position: { x: 0, y: 0 }, ...(groupStates ? { states: groupStates } : {}), style: { shape: { kind: 'rect', width: 80, height: 60 }, group: { autoFit: true, padding: 20 } } },
          { type: 'node', id: 'c1', parentId: 'g', position: { x: -50, y: 0 } },
          { type: 'node', id: 'c2', parentId: 'g', position: { x: 50, y: 0 } },
        ],
        edges: [],
      },
    },
  });
  canvas.layers.add(layer);
  canvas.layers.mountAll();
  settle(layer);
  return { canvas, layer };
}

function settle(layer: GraphLayer): void {
  layer.store.flush();
  layer.flush();
}

describe('GraphLayer — collapse hides members', () => {
  it('control: a state flip alone', () => {
    const { layer } = mountGroup();
    layer.store.setNodeState('g', COLLAPSED_STATE, true);
    settle(layer);
    expect(layer.store.isNodeVisible('c1')).toBe(false);
    expect(layer.store.isNodeVisible('c2')).toBe(false);
  });

  it('a style write and a state flip in the same tick', () => {
    const { layer } = mountGroup();
    const prior = layer.store.getNode('g')!.style as NodeStyle;
    layer.store.updateNode('g', { style: { ...prior, group: { ...prior.group, padding: 24 } } });
    layer.store.setNodeState('g', COLLAPSED_STATE, true);
    settle(layer);
    expect(layer.store.isNodeVisible('c1')).toBe(false);
    expect(layer.store.isNodeVisible('c2')).toBe(false);
  });

  it('a group authored closed (`states: [\'collapsed\']`) loads with its members hidden', () => {
    const { layer } = mountGroup([COLLAPSED_STATE]);
    expect(layer.store.isNodeVisible('c1')).toBe(false);
    expect(layer.store.isNodeVisible('c2')).toBe(false);
  });
});

/**
 * A collapsed group hides the self-loops its members carry: re-routed to the
 * frame, `airport → airport` would draw a stub and a label over the tab (F31a of
 * rfc:feat-2026-12-18-the-modeller-board-wears-the-old-chrome).
 */
describe('GraphLayer — collapse hides members’ self-loops', () => {
  function mountLoops(): GraphLayer {
    const canvas = new Canvas();
    canvas.initWithRenderer(new HeadlessRenderer(), 800, 600);
    const layer = new GraphLayer({
      id: 'graph',
      options: {
        initData: {
          nodes: [
            { type: 'node', id: 'g', position: { x: 0, y: 0 }, style: { shape: { kind: 'rect', width: 80, height: 60 }, group: { autoFit: true, padding: 20 } } },
            { type: 'node', id: 'c1', parentId: 'g', position: { x: -50, y: 0 } },
            { type: 'node', id: 'c2', parentId: 'g', position: { x: 50, y: 0 } },
            { type: 'node', id: 'out', position: { x: 300, y: 0 } },
          ],
          edges: [
            { id: 'member-loop', type: 'edge', source: 'c1', target: 'c1' },
            { id: 'inner', type: 'edge', source: 'c1', target: 'c2' },
            { id: 'outer-loop', type: 'edge', source: 'out', target: 'out' },
            { id: 'across', type: 'edge', source: 'c2', target: 'out' },
          ],
        },
      },
    });
    canvas.layers.add(layer);
    canvas.layers.mountAll();
    settle(layer);
    return layer;
  }
  const visible = (layer: GraphLayer, id: string): boolean | undefined =>
    (layer as unknown as { edgeSpec(e: unknown): { visible?: boolean } }).edgeSpec(layer.store.getEdge(id)).visible;

  it('control: expanded, every edge is drawn', () => {
    const layer = mountLoops();
    for (const id of ['member-loop', 'inner', 'outer-loop', 'across']) expect(visible(layer, id), id).not.toBe(false);
  });

  it('collapsed: the member’s self-loop and the inner edge hide; a loop outside and a crossing edge stay', () => {
    const layer = mountLoops();
    layer.store.setNodeState('g', COLLAPSED_STATE, true);
    settle(layer);
    expect(visible(layer, 'member-loop')).toBe(false);
    expect(visible(layer, 'inner')).toBe(false);
    expect(visible(layer, 'outer-loop')).not.toBe(false);
    expect(visible(layer, 'across')).not.toBe(false);
  });
});
