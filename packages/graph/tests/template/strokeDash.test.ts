import { describe, expect, it } from 'vitest';
import { categoricalPaletteKeys, compileSimple } from '../../src/template/compile';
import type { NodeStylingTemplate, SimpleStructure } from '../../src/template/types';
import { DEFAULT_THEME } from '../../src/theme/themes';
import type { GraphNode } from '../../src/store/types';

const { categorical, ...ROLES } = DEFAULT_THEME.dark;
const PALETTE = { ...ROLES, ...categoricalPaletteKeys(categorical) };
const DOT = { name: 'dot', kind: 'simple', shape: { kind: 'circle', radius: 10 } } as SimpleStructure;
const HIDDEN: NodeStylingTemplate = {
  name: 's',
  strokeRole: 'stroke',
  strokeDashLookup: { bind: 'data.hidden', map: { true: [4, 4] } },
};
const node = (hidden?: boolean): GraphNode => ({ id: 'n', type: 't', data: { hidden } }) as GraphNode;

describe('a border dashed from the record', () => {
  it('dashes a simple shape whose record matches the lookup', () => {
    expect(compileSimple(DOT, HIDDEN, {}, node(true), PALETTE).bgStrokeDashArray).toEqual([4, 4]);
  });

  it('stays solid when the record does not match', () => {
    expect(compileSimple(DOT, HIDDEN, {}, node(false), PALETTE).bgStrokeDashArray).toBeUndefined();
    expect(compileSimple(DOT, HIDDEN, {}, node(), PALETTE).bgStrokeDashArray).toBeUndefined();
  });
});

describe('an icon coloured from the record', () => {
  const HEX = { kind: 'svg', pathD: 'M0 0', color: 0x123456 } as const;
  const TINTED: NodeStylingTemplate = { name: 't', icon: HEX, iconColorLookup: { bind: 'data.hue', categorical: true, fallback: 'muted' } };
  const withHue = (hue?: number): GraphNode => ({ id: 'n', type: 't', data: { hue } }) as GraphNode;

  it('takes the colour the lookup resolves for the record', () => {
    expect(compileSimple(DOT, TINTED, {}, withHue(2), PALETTE).icon?.color).toBe(categorical[1]);
  });

  it('keeps its own colour when there is no lookup', () => {
    expect(compileSimple(DOT, { name: 't', icon: HEX }, {}, withHue(2), PALETTE).icon?.color).toBe(0x123456);
  });
});
