import { describe, expect, it } from 'vitest';
import { categoricalPaletteKeys, compileFreeform } from '../../src/template/compile';
import { schemaCardStructure } from '../../src/template/schemaCard';
import type { FreeformStructure } from '../../src/template/types';
import { DEFAULT_THEME } from '../../src/theme/themes';
import type { GraphNode } from '../../src/store/types';

const { categorical, ...ROLES } = DEFAULT_THEME.dark;
const PALETTE = { ...ROLES, ...categoricalPaletteKeys(categorical) };
const node = (data: Record<string, unknown>): GraphNode => ({ id: 'n', type: 't', data }) as GraphNode;
type Stroke = { color: number; width?: number; dashArray?: readonly [number, number] };
const strokeOf = (s: FreeformStructure, data: Record<string, unknown>) =>
  (compileFreeform(s, node(data), PALETTE).shape as { stroke?: Stroke }).stroke;
const partsOf = (s: FreeformStructure, data: Record<string, unknown>) =>
  (compileFreeform(s, node(data), PALETTE).shape as unknown as { parts: { part: string; text?: string; maxWidth?: number }[] }).parts;

const CARD: FreeformStructure = {
  name: 'card',
  kind: 'freeform',
  width: 100,
  height: 50,
  strokeRole: 'stroke',
  strokeWidth: 1,
  strokeMark: {
    lookup: { bind: 'data.change', map: { added: 0x22c55e, changed: 0xf59e0b } },
    width: 1.5,
    dash: { bind: 'data.change', map: { added: [5, 4] } },
  },
  elements: [
    { id: 'wide', type: 'text', x: 0, y: 0, bind: 'data.label', unless: 'data.change', maxWidth: 90 },
    { id: 'narrow', type: 'text', x: 0, y: 0, bind: 'data.label', requires: 'data.change', maxWidth: 40 },
    { id: 'chip', type: 'rect', x: 0, y: 0, width: 10, height: 10, strokeLookup: { bind: 'data.change', map: { added: 0x22c55e } }, strokeRole: 'stroke' },
  ],
};

describe('a freeform stroke mark', () => {
  it('keeps the structure stroke on an unmarked record', () => {
    expect(strokeOf(CARD, { label: 'a' })).toEqual({ color: ROLES.stroke, width: 1 });
  });

  it('draws an added record dashed in its colour, at the mark width', () => {
    expect(strokeOf(CARD, { label: 'a', change: 'added' })).toEqual({ color: 0x22c55e, width: 1.5, dashArray: [5, 4] });
  });

  it('draws a changed record solid: the dash lookup has no entry for it', () => {
    expect(strokeOf(CARD, { label: 'a', change: 'changed' })).toEqual({ color: 0xf59e0b, width: 1.5 });
  });
});

describe('unless and a rect stroke lookup', () => {
  it('draws the `unless` element only when the path is absent, the `requires` one only when present', () => {
    expect(partsOf(CARD, { label: 'a' }).filter((p) => p.part === 'label').map((p) => p.maxWidth)).toEqual([90]);
    expect(partsOf(CARD, { label: 'a', change: 'added' }).filter((p) => p.part === 'label').map((p) => p.maxWidth)).toEqual([40]);
  });

  it('outlines a rect from the record, else its role', () => {
    const rect = (d: Record<string, unknown>) =>
      (partsOf(CARD, d).find((p) => p.part === 'rect') as unknown as { stroke?: { color: number } }).stroke?.color;
    expect(rect({ change: 'added' })).toBe(0x22c55e);
    expect(rect({})).toBe(ROLES.stroke);
  });
});

describe('schemaCardStructure maxRows', () => {
  const props = Array.from({ length: 10 }, (_, i) => ({ name: `p${i}`, type: 'string' }));

  it('draws the first maxRows rows and a `+ n more properties` row', () => {
    const s = schemaCardStructure('schema:T', { properties: props }, { maxRows: 5 });
    const ids = s.elements.map((e) => e.id);
    expect(ids).toContain('row4-name');
    expect(ids).not.toContain('row5-name');
    expect(s.elements.find((e) => e.id === 'more')).toMatchObject({ text: '+ 5 more properties' });
    expect(s.height).toBe(90 + 16 + 6 * 22);
  });

  it('counts the properties when they fit', () => {
    const s = schemaCardStructure('schema:T', { properties: props.slice(0, 3) }, { maxRows: 5 });
    expect(s.elements.find((e) => e.id === 'more')).toMatchObject({ text: '3 properties' });
  });

  it('draws every row and no count without maxRows', () => {
    const s = schemaCardStructure('schema:T', { properties: props });
    expect(s.elements.map((e) => e.id)).toContain('row9-name');
    expect(s.elements.map((e) => e.id)).not.toContain('more');
  });

  it('marks an added type: chip and dashed border', () => {
    const s = schemaCardStructure('schema:T', { properties: props.slice(0, 2) }, { maxRows: 5 });
    const out = compileFreeform(s, node({ label: 'T', change: 'added', hue: 1, properties: props.slice(0, 2) }), PALETTE);
    const shape = out.shape as unknown as { stroke?: Stroke; parts: { part: string; text?: string }[] };
    expect(shape.stroke?.dashArray).toEqual([5, 4]);
    expect(shape.parts.some((p) => p.part === 'label' && p.text === 'added')).toBe(true);
  });
});
