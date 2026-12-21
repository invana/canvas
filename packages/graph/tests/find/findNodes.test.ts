/**
 * The Find tool's match — `findNodes` over a real `GraphStore`.
 * See `docs/rfcs/feat/2026-12-21-finding-a-node-takes-a-form-not-a-word.md` (V1).
 */
import { describe, expect, it } from 'vitest';
import { GraphStore } from '../../src/store/GraphStore';
import { findNodes } from '../../src/find/findNodes';
import { ANNOTATION_NODE_TYPE } from '../../src/annotations/annotations';

function store(): GraphStore {
  const s = new GraphStore();
  s.addData({
    nodes: [
      { id: 'DUB', type: 'airport', data: { name: 'Dublin Airport', code: 'DUB' } },
      { id: 'DBV', type: 'airport', data: { name: 'Dubrovnik', code: 'DBV' } },
      { id: 'DXB', type: 'airport', data: { name: 'Dubai', code: 'DXB' } },
      { id: 'LHR', type: 'airport', data: { name: 'Heathrow', code: 'LHR', city: 'London' } },
      { id: 'ORK', type: 'airport', data: { name: 'Cork', address: { region: 'Munster' } } },
      { id: '4:af:12', type: 'airport', data: {} },
      { id: 'note-1', type: ANNOTATION_NODE_TYPE, data: { text: 'Dublin is busy' } },
    ],
    edges: [],
  });
  s.flush();
  return s;
}

describe('findNodes', () => {
  it('matches the name, case ignored; a name that starts with the query ranks first', () => {
    const m = findNodes(store(), 'DUB');
    expect(m.map((x) => [x.id, x.rank])).toEqual([
      ['DXB', 0],
      ['DUB', 0],
      ['DBV', 0],
    ]);
    expect(findNodes(store(), 'airport').map((x) => x.id)).toEqual(['DUB']);
  });

  it('matches the id, then a property value, naming the field', () => {
    expect(findNodes(store(), 'lhr')[0]).toMatchObject({ id: 'LHR', rank: 2 });
    expect(findNodes(store(), 'london')[0]).toMatchObject({ id: 'LHR', rank: 3, matchedField: 'city', matchedValue: 'London' });
    expect(findNodes(store(), 'munster')[0]).toMatchObject({ id: 'ORK', matchedField: 'address.region' });
  });

  it('never matches through the type a nameless node falls back to', () => {
    expect(findNodes(store(), 'air').map((x) => x.id)).toEqual(['DUB']);
  });

  it('flags a match the board does not draw, and lists it after the drawn ones', () => {
    const s = store();
    s.setNodeHidden('DUB', true);
    s.flush();
    const m = findNodes(s, 'dub');
    expect(m.map((x) => [x.id, x.drawn])).toEqual([
      ['DXB', true],
      ['DBV', true],
      ['DUB', false],
    ]);
  });

  it('skips annotations, and an empty query finds nothing', () => {
    expect(findNodes(store(), 'busy')).toEqual([]);
    expect(findNodes(store(), '   ')).toEqual([]);
  });
});
