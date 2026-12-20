import { describe, expect, it } from 'vitest';
import { categoricalPaletteKeys, compileFreeform, compileSimple, type IconLookup } from '../../src/template/compile';
import type { FreeformStructure, NodeStylingTemplate, SimpleStructure } from '../../src/template/types';
import { DEFAULT_THEME } from '../../src/theme/themes';
import type { GraphNode } from '../../src/store/types';

const { categorical, ...ROLES } = DEFAULT_THEME.dark;
const PALETTE = { ...ROLES, ...categoricalPaletteKeys(categorical) };
/** A layer's icon set holding two icons. */
const SET: Record<string, string> = { 'lucide/plane': 'data:plane', 'lucide/hexagon': 'data:hexagon' };
const icons: IconLookup = (name) => SET[name];
const node = (icon?: string): GraphNode => ({ id: 'n', type: 't', data: { icon } }) as GraphNode;

describe("a freeform icon drawn from the layer's icon set", () => {
  const CARD = {
    name: 'c',
    kind: 'freeform',
    width: 40,
    height: 40,
    elements: [{ id: 'i', type: 'icon', x: 0, y: 0, size: 20, bind: 'data.icon', icon: 'lucide/hexagon' }],
  } as FreeformStructure;
  const urlOf = (n: GraphNode, lookup?: IconLookup) => {
    const shape = compileFreeform(CARD, n, PALETTE, lookup).shape as unknown as { parts: { part: string; icon?: { url: string } }[] };
    return shape.parts.find((p) => p.part === 'icon')?.icon?.url;
  };

  it('draws an id the set holds from the set', () => {
    expect(urlOf(node('lucide/plane'), icons)).toBe('data:plane');
    expect(urlOf(node(), icons)).toBe('data:hexagon'); // none bound: the fallback, from the set too
  });

  it('fetches an id the set does not hold, or any id when there is no set, from iconify', () => {
    expect(urlOf(node('lucide/rocket'), icons)).toBe('https://api.iconify.design/lucide/rocket.svg');
    expect(urlOf(node('lucide/plane'))).toBe('https://api.iconify.design/lucide/plane.svg');
  });
});

describe('a named icon whose name is read off the record', () => {
  const DOT = { name: 'dot', kind: 'simple', shape: { kind: 'circle', radius: 10 } } as SimpleStructure;
  const NAMED: NodeStylingTemplate = { name: 's', icon: { kind: 'named', name: 'lucide/hexagon', nameBind: 'data.icon' } };
  const nameOf = (n: GraphNode) => (compileSimple(DOT, NAMED, {}, n, PALETTE, icons).icon as { name: string }).name;

  it("takes the record's name when the set holds it", () => {
    expect(nameOf(node('lucide/plane'))).toBe('lucide/plane');
  });

  it('keeps its own name when the record has none or the set lacks it', () => {
    expect(nameOf(node())).toBe('lucide/hexagon');
    expect(nameOf(node('lucide/rocket'))).toBe('lucide/hexagon');
  });
});
