/**
 * Rules → one predicate over a node, compiled once per filter change so a pass
 * over the graph is O(nodes × rules applying to each) with no parsing inside.
 */

import type { FilterOp, FilterRule, FilterValue, GraphFilter } from './types';

/** What a compiled filter reads from a node. */
export interface FilterSubject {
  type?: string;
  data?: unknown;
}

/** A compiled filter: `true` when the node matches. */
export type FilterPredicate = (node: FilterSubject) => boolean;

/** Read a dot path out of `data`; `undefined` when any step is missing. */
export function readFieldPath(data: unknown, path: string): unknown {
  let at: unknown = data;
  for (const key of path.split('.')) {
    if (at === null || typeof at !== 'object') return undefined;
    at = (at as Record<string, unknown>)[key];
  }
  return at;
}

/** The rules that do something: a field is named. */
export function activeRules(filter: GraphFilter | null | undefined): readonly FilterRule[] {
  return (filter?.rules ?? []).filter((r) => r.field.trim() !== '');
}

/**
 * Compile `filter` to a predicate, or `null` when it has no rule with a field —
 * a filter that does nothing, so a caller can skip the pass.
 */
export function compileFilter(filter: GraphFilter | null | undefined): FilterPredicate | null {
  const rules = activeRules(filter);
  if (rules.length === 0) return null;
  const any = filter?.match === 'any';
  // Rules by the type they apply to; '' holds the ones for every type.
  const byType = new Map<string, Array<(data: unknown) => boolean>>();
  for (const rule of rules) {
    const key = rule.type ?? '';
    const test = compileRule(rule);
    const list = byType.get(key);
    if (list) list.push(test);
    else byType.set(key, [test]);
  }
  const everyType = byType.get('') ?? [];
  // Each type's full list (its own rules after the every-type ones), built once.
  if (everyType.length > 0) for (const [type, own] of byType) if (type !== '') byType.set(type, [...everyType, ...own]);
  return (node) => {
    const own = node.type !== undefined && node.type !== '' ? byType.get(node.type) : undefined;
    const tests = own ?? everyType;
    if (tests.length === 0) return true;
    return any ? tests.some((t) => t(node.data)) : tests.every((t) => t(node.data));
  };
}

/** One rule as a test over a node's `data`. */
export function compileRule(rule: FilterRule): (data: unknown) => boolean {
  const field = rule.field.trim();
  const test = compareTo(rule.op, rule.value);
  return (data) => {
    const v = readFieldPath(data, field);
    if (v === undefined || v === null) return false;
    if (Array.isArray(v)) {
      const items = v.filter((x) => x !== undefined && x !== null);
      // `!=` holds when no element equals; the rest when any element passes.
      return rule.op === '!=' ? items.every(test) : items.some(test);
    }
    return test(v);
  };
}

/** The test one operator makes against one value. */
function compareTo(op: FilterOp, value: FilterValue): (v: unknown) => boolean {
  switch (op) {
    case '=': {
      const want = text(value);
      return (v) => text(v) === want;
    }
    case '!=': {
      const want = text(value);
      return (v) => text(v) !== want;
    }
    case '>':
    case '>=':
    case '<':
    case '<=': {
      const want = Number(value);
      if (!Number.isFinite(want)) return () => false;
      return (v) => {
        const n = typeof v === 'number' ? v : typeof v === 'string' && v.trim() !== '' ? Number(v) : NaN;
        if (!Number.isFinite(n)) return false;
        return op === '>' ? n > want : op === '>=' ? n >= want : op === '<' ? n < want : n <= want;
      };
    }
    case 'contains': {
      const want = text(value).toLowerCase();
      return (v) => text(v).toLowerCase().includes(want);
    }
    case 'in': {
      const list = Array.isArray(value)
        ? value.map(text)
        : String(value)
            .split(',')
            .map((s) => s.trim())
            .filter((s) => s !== '');
      const set = new Set(list);
      return (v) => set.has(text(v));
    }
  }
}

/** A value as the text `=` / `in` compare. */
function text(v: unknown): string {
  return typeof v === 'string' ? v : String(v);
}
