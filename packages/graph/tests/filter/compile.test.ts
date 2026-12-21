/**
 * The filter's rule language — `compileFilter` over plain node subjects.
 * See `docs/rfcs/feat/2026-12-21-a-board-cannot-narrow-its-nodes-by-their-fields.md` (V2).
 */
import { describe, expect, it } from 'vitest';
import { compileFilter, compileRule, readFieldPath } from '../../src/filter/compile';
import type { FilterRule, GraphFilter } from '../../src/filter/types';

const rule = (r: Omit<FilterRule, 'id'>): FilterRule => ({ id: 'r', ...r });
const test = (r: Omit<FilterRule, 'id'>, data: unknown): boolean => compileRule(rule(r))(data);

describe('readFieldPath', () => {
  it('reads a dot path and gives undefined for a missing step', () => {
    expect(readFieldPath({ a: { b: 3 } }, 'a.b')).toBe(3);
    expect(readFieldPath({ a: 1 }, 'a.b')).toBeUndefined();
    expect(readFieldPath(undefined, 'a')).toBeUndefined();
  });
});

describe('compileRule — operators', () => {
  it.each([
    ['=', 'IE', { iso: 'IE' }, true],
    ['=', 'IE', { iso: 'GB' }, false],
    ['=', 40, { iso: '40' }, true],
    ['!=', 'IE', { iso: 'GB' }, true],
    ['!=', 'IE', { iso: 'IE' }, false],
    ['contains', 'dub', { iso: 'Dublin' }, true],
    ['contains', 'xyz', { iso: 'Dublin' }, false],
    ['in', ['IE', 'GB'], { iso: 'GB' }, true],
    ['in', 'IE, GB', { iso: 'GB' }, true],
    ['in', ['IE'], { iso: 'FR' }, false],
  ] as const)('%s %j on %j → %s', (op, value, data, want) => {
    expect(test({ field: 'iso', op, value: value as FilterRule['value'] }, data)).toBe(want);
  });

  it.each([
    ['>', 41, true],
    ['>', 40, false],
    ['>=', 40, true],
    ['<', 39, true],
    ['<', 40, false],
    ['<=', 40, true],
  ] as const)('routes %s 40 with routes = %d → %s', (op, routes, want) => {
    expect(test({ field: 'routes', op, value: 40 }, { routes })).toBe(want);
  });

  it('reads numeric text as a number, and never matches what is not a number', () => {
    expect(test({ field: 'routes', op: '>', value: 40 }, { routes: '41' })).toBe(true);
    expect(test({ field: 'routes', op: '>', value: 40 }, { routes: 'many' })).toBe(false);
    expect(test({ field: 'routes', op: '>', value: 'x' }, { routes: 99 })).toBe(false);
  });

  it('a missing or null field matches no operator, != included', () => {
    for (const op of ['=', '!=', '>', 'contains', 'in'] as const) {
      expect(test({ field: 'iso', op, value: 'IE' }, {})).toBe(false);
      expect(test({ field: 'iso', op, value: 'IE' }, { iso: null })).toBe(false);
    }
  });

  it('an array field matches when any element does, and != when none equals', () => {
    expect(test({ field: 'tags', op: '=', value: 'hub' }, { tags: ['hub', 'eu'] })).toBe(true);
    expect(test({ field: 'tags', op: '!=', value: 'hub' }, { tags: ['hub', 'eu'] })).toBe(false);
    expect(test({ field: 'tags', op: '!=', value: 'us' }, { tags: ['hub', 'eu'] })).toBe(true);
  });
});

describe('compileFilter — combining', () => {
  const board: GraphFilter = {
    rules: [
      { id: '1', type: 'airport', field: 'routes', op: '>', value: 40 },
      { id: '2', type: 'country', field: 'iso', op: '=', value: 'IE' },
    ],
  };

  it('is null with no rule that names a field', () => {
    expect(compileFilter(undefined)).toBeNull();
    expect(compileFilter({ rules: [] })).toBeNull();
    expect(compileFilter({ rules: [{ id: 'x', field: ' ', op: '=', value: 1 }] })).toBeNull();
  });

  it('applies each rule to its own type; a type no rule names passes', () => {
    const p = compileFilter(board)!;
    expect(p({ type: 'airport', data: { routes: 50 } })).toBe(true);
    expect(p({ type: 'airport', data: { routes: 10 } })).toBe(false);
    expect(p({ type: 'country', data: { iso: 'IE' } })).toBe(true);
    expect(p({ type: 'country', data: { iso: 'GB' } })).toBe(false);
    expect(p({ type: 'city', data: {} })).toBe(true);
  });

  it('a rule without a type applies to every node', () => {
    const p = compileFilter({ rules: [{ id: '1', field: 'active', op: '=', value: true }] })!;
    expect(p({ type: 'airport', data: { active: true } })).toBe(true);
    expect(p({ type: 'city', data: { active: false } })).toBe(false);
  });

  it('match all vs any within a type', () => {
    const rules: FilterRule[] = [
      { id: '1', type: 'airport', field: 'routes', op: '>', value: 40 },
      { id: '2', type: 'airport', field: 'country', op: '=', value: 'IE' },
    ];
    const node = { type: 'airport', data: { routes: 99, country: 'GB' } };
    expect(compileFilter({ rules })!(node)).toBe(false);
    expect(compileFilter({ rules, match: 'any' })!(node)).toBe(true);
  });
});
