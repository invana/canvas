/**
 * Field discovery for the rule picker — `filterFields`, including a cut of the
 * shipped air-routes airports.
 * See `docs/rfcs/feat/2026-12-21-a-board-cannot-narrow-its-nodes-by-their-fields.md` (V5).
 */
import { describe, expect, it } from 'vitest';
import { filterFields } from '../../src/filter/fields';

describe('filterFields', () => {
  it('lists keys per type with their kind, count and a few values', () => {
    const out = filterFields([
      { type: 'airport', data: { code: 'DUB', routes: 180, hub: true, address: { country: 'IE' } } },
      { type: 'airport', data: { code: 'SNN', routes: 30, hub: false, address: { country: 'IE' } } },
      { type: 'airport', data: { code: 'ORK', routes: '12' } },
      { type: 'country', data: { iso: 'IE', tags: ['eu', 'island'] } },
    ]);
    expect(out.map((t) => [t.type, t.count])).toEqual([
      ['airport', 3],
      ['country', 1],
    ]);
    const airport = Object.fromEntries(out[0]!.fields.map((f) => [f.path, f]));
    expect(airport['code']).toMatchObject({ kind: 'string', count: 3, values: ['DUB', 'ORK', 'SNN'], more: false });
    expect(airport['routes']).toMatchObject({ kind: 'mixed', count: 3 });
    expect(airport['hub']).toMatchObject({ kind: 'boolean', count: 2 });
    expect(airport['address.country']).toMatchObject({ kind: 'string', count: 2, values: ['IE'] });
    const country = Object.fromEntries(out[1]!.fields.map((f) => [f.path, f]));
    expect(country['tags']).toMatchObject({ kind: 'string', values: ['eu', 'island'] });
  });

  it('keeps at most maxValues distinct values and flags the rest', () => {
    const nodes = Array.from({ length: 30 }, (_, i) => ({ type: 't', data: { n: i } }));
    const [t] = filterFields(nodes, { maxValues: 5 });
    expect(t!.fields[0]).toMatchObject({ path: 'n', kind: 'number', values: [0, 1, 2, 3, 4], more: true });
  });

  it('reads rows cut from the shipped air-routes airports (`dataset:airports`)', () => {
    const rows = [
      { name: 'Aleknagik / New Airport', lng: -158.617996, lat: 59.2826 },
      { name: 'Honiara International Airport', lng: 160.054993, lat: -9.428 },
      { name: 'Munda Airport', lng: 157.263, lat: -8.32797 },
    ];
    const [t] = filterFields(rows.map((data) => ({ type: 'airport', data })));
    expect(t!.fields.map((f) => [f.path, f.kind, f.count])).toEqual([
      ['lat', 'number', 3],
      ['lng', 'number', 3],
      ['name', 'string', 3],
    ]);
  });
});
