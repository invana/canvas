/**
 * F38 (RFC feat-2026-12-18 · V22): an edge style's `colorRoles` take the
 * theme's colours, the numbers staying the fallback, and a state overlay's
 * roles merge into the base's.
 */
import { describe, expect, it } from 'vitest';
import { GraphLayer } from '../../src';

function layer(style: Record<string, unknown>) {
  const l = new GraphLayer({ id: 'g', options: { edge: { style } } });
  l.store.addData({ nodes: [{ id: 'a', type: 'T' }, { id: 'b', type: 'T' }], edges: [{ id: 'ab', source: 'a', target: 'b', type: 'E' }] });
  return l;
}

describe('EdgeStyle.colorRoles', () => {
  it('keeps the number for a role the palette does not name (control)', () => {
    const l = layer({ labelBackgroundFill: 0x123456, colorRoles: { labelBackgroundFill: 'no-such-role' } });
    expect(l.resolveEdgeStyle(l.store.getEdge('ab')!).labelBackgroundFill).toBe(0x123456);
  });

  it('takes the palette colour for a named role, and a selected edge keeps its label role while its stroke wears selectionRing', () => {
    const l = layer({ labelBackgroundFill: 0x123456, colorRoles: { labelBackgroundFill: 'surface' } });
    const plain = l.resolveEdgeStyle(l.store.getEdge('ab')!);
    expect(plain.labelBackgroundFill).not.toBe(0x123456);
    expect(plain.labelBackgroundFill).toBe(l.roleColor('surface'));
    l.store.setEdgeState('ab', 'selected');
    const selected = l.resolveEdgeStyle(l.store.getEdge('ab')!);
    expect(selected.strokeColor).toBe(l.roleColor('selectionRing'));
    expect(selected.strokeColor).not.toBe(0xfacc15);
    expect(selected.labelBackgroundFill).toBe(l.roleColor('surface'));
  });
});
