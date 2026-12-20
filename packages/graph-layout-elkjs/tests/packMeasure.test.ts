/**
 * F37 measurement (RFC feat-2026-12-18 · V21): does a board shaped like
 * Studio's airways Global model (5 models, 19 types, Modeller card sizes and
 * spacing) pack into the board region at the 0.75 fit floor, and at what
 * aspect ratio? Logs the block per ratio; asserts only that packing ran.
 */
import { describe, expect, it } from 'vitest';
import { GraphLayer } from '@invana/graph';
import { ElkLayout } from '../src';

const FRAME = { group: { autoFit: true, padding: 30, headerHeight: 28 } };
const SIZE = { width: 264, height: 116 };
/** Studio's board region at 1920×1080 (left columns, header, status bar out), in world units at 0.75. */
const BOARD = { w: 1400 / 0.75, h: 1000 / 0.75 };

const MODELS: Record<string, string[]> = {
  AirRoutes: ['Terminal', 'airport', 'country', 'continent'],
  NewsArticles: ['City', 'Country', 'Article', 'Publisher', 'Airline', 'Route', 'Organization'],
  Fleet: ['Aircraft', 'Operator', 'Engine'],
  Twitter: ['Account', 'Tweet', 'Hashtag'],
  Deals: ['Deal', 'Sponsor'],
};
const EDGES: [string, string][] = [
  ['Terminal', 'airport'], ['airport', 'country'], ['continent', 'airport'],
  ['City', 'Country'], ['Article', 'City'], ['Article', 'Publisher'], ['Article', 'Airline'],
  ['Route', 'Airline'], ['Publisher', 'Organization'], ['Airline', 'Organization'],
  ['Aircraft', 'Operator'], ['Aircraft', 'Engine'],
  ['Account', 'Tweet'], ['Tweet', 'Hashtag'],
  ['Deal', 'Sponsor'],
  // Stitches across models.
  ['City', 'airport'], ['Route', 'airport'], ['Airline', 'airport'], ['Tweet', 'airport'],
  ['Deal', 'Airline'], ['country', 'Country'],
];

function board(): GraphLayer {
  const layer = new GraphLayer({ id: 'graph', options: {} });
  const nodes = Object.entries(MODELS).flatMap(([m, types]) => [
    { id: m, style: FRAME },
    ...types.map((t) => ({ id: t, parentId: m })),
  ]);
  layer.store.addData({ nodes, edges: EDGES.map(([s, t]) => ({ id: `${s}-${t}`, source: s, target: t })) });
  return layer;
}

const TYPES = Object.values(MODELS).flat();
const opts = { direction: 'RIGHT', defaultNodeSize: SIZE, nodeSpacing: 90, layerSpacing: 80, transition: false, packGroups: true, packSpacing: 80 } as const;

describe('F37 measurement: the airways-shaped board at the 0.75 floor', () => {
  it('reports the packed block per aspect ratio against the board region', async () => {
    const rows: string[] = [];
    for (const ratio of [1.0, 1.2, 1.4, 1.6, 2.0]) {
      const layer = board();
      await new ElkLayout({ ...opts, packAspectRatio: ratio }).apply(layer);
      const ps = TYPES.map((id) => layer.store.getPosition(id)!);
      // Positions are centres; a frame adds its padding and header round its members.
      const w = Math.max(...ps.map((p) => p.x)) - Math.min(...ps.map((p) => p.x)) + SIZE.width + 2 * 30;
      const h = Math.max(...ps.map((p) => p.y)) - Math.min(...ps.map((p) => p.y)) + SIZE.height + 2 * 30 + 28;
      const fits = w <= BOARD.w && h <= BOARD.h;
      rows.push(`ratio ${ratio}: block ${Math.round(w)} × ${Math.round(h)} (area ${Math.round((w * h) / 1000)}k) vs board ${Math.round(BOARD.w)} × ${Math.round(BOARD.h)} (${Math.round((BOARD.w * BOARD.h) / 1000)}k) → ${fits ? 'fits' : 'does not fit'}; zoom to fit ${Math.min(1400 / w, 1000 / h).toFixed(2)}`);
      expect(w).toBeGreaterThan(0);
    }
    console.log(`\n${rows.join('\n')}`);
  });
});

describe('packToViewport', () => {
  it('packs to the viewport ratio when the layer reports one, else to packAspectRatio (control)', async () => {
    const tall = board();
    (tall as unknown as { viewportAspectRatio: () => number }).viewportAspectRatio = () => 0.7;
    await new ElkLayout({ ...opts, packAspectRatio: 2.0, packToViewport: true }).apply(tall);
    const wide = board();
    await new ElkLayout({ ...opts, packAspectRatio: 2.0, packToViewport: true }).apply(wide); // unmounted: no viewport → 2.0
    const width = (l: GraphLayer) => {
      const xs = TYPES.map((id) => l.store.getPosition(id)!.x);
      return Math.max(...xs) - Math.min(...xs);
    };
    expect(width(tall)).toBeLessThan(width(wide));
  });
});

describe('D18 measurement: tighter frames inside the chrome (1344 × 782 px)', () => {
  const INSET = { w: 1344, h: 782 };
  it('reports the block per spacing and frame padding, and the zoom that fits it', async () => {
    const rows: string[] = [];
    for (const [nodeSpacing, layerSpacing, padding] of [[90, 80, 30], [60, 60, 20], [50, 50, 16], [40, 40, 12]] as const) {
      const frame = { group: { autoFit: true, padding, headerHeight: 28 } };
      const layer = new GraphLayer({ id: 'graph', options: {} });
      layer.store.addData({
        nodes: Object.entries(MODELS).flatMap(([m, types]) => [{ id: m, style: frame }, ...types.map((t) => ({ id: t, parentId: m }))]),
        edges: EDGES.map(([s, t]) => ({ id: `${s}-${t}`, source: s, target: t })),
      });
      await new ElkLayout({ ...opts, nodeSpacing, layerSpacing, packSpacing: nodeSpacing, packAspectRatio: INSET.w / INSET.h }).apply(layer);
      const ps = TYPES.map((id) => layer.store.getPosition(id)!);
      const w = Math.max(...ps.map((p) => p.x)) - Math.min(...ps.map((p) => p.x)) + SIZE.width + 2 * padding;
      const h = Math.max(...ps.map((p) => p.y)) - Math.min(...ps.map((p) => p.y)) + SIZE.height + 2 * padding + 28;
      rows.push(`spacing ${nodeSpacing}/${layerSpacing}, padding ${padding}: block ${Math.round(w)} × ${Math.round(h)} → fits at ${Math.min(INSET.w / w, INSET.h / h).toFixed(2)}`);
      expect(w).toBeGreaterThan(0);
    }
    console.log(`\n${rows.join('\n')}`);
  });
});
