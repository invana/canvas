/**
 * Field discovery for the rule picker: per node type, the `data` keys its
 * nodes carry, what kind of value each holds, and a few of the values — so the
 * picker offers the fields that are there and the operators that fit them.
 */

import type { FilterSubject } from './compile';

/** What a field holds across the nodes seen. `mixed` when they disagree. */
export type FilterFieldKind = 'number' | 'string' | 'boolean' | 'mixed';

/** One field of one node type. */
export interface FilterField {
  /** Dot path into `data` — a rule's `field`. */
  path: string;
  kind: FilterFieldKind;
  /** How many nodes of the type carry it. */
  count: number;
  /** Up to {@link FilterFieldsOptions.maxValues} distinct values, sorted. */
  values: readonly (string | number | boolean)[];
  /** More distinct values exist than `values` lists. */
  more: boolean;
}

/** The fields of one node type. */
export interface FilterTypeFields {
  type: string;
  /** Nodes of the type seen. */
  count: number;
  /** Most-carried first, then by path. */
  fields: readonly FilterField[];
}

export interface FilterFieldsOptions {
  /** Distinct values kept per field. Default `20`. */
  maxValues?: number;
  /** How deep nested objects are walked (`1` = top-level keys only). Default `2`. */
  depth?: number;
}

interface FieldTally {
  count: number;
  kinds: Set<'number' | 'string' | 'boolean'>;
  values: Set<string | number | boolean>;
  more: boolean;
}

/**
 * The `data` fields of every node type in `nodes`. One pass, O(nodes × keys);
 * arrays count by their elements' kind; objects are walked to `depth`.
 */
export function filterFields(nodes: Iterable<FilterSubject>, options: FilterFieldsOptions = {}): FilterTypeFields[] {
  const maxValues = options.maxValues ?? 20;
  const depth = options.depth ?? 2;
  const types = new Map<string, { count: number; fields: Map<string, FieldTally> }>();

  const note = (fields: Map<string, FieldTally>, path: string, v: unknown): void => {
    const scalars = Array.isArray(v) ? v : [v];
    let tally: FieldTally | undefined;
    for (const s of scalars) {
      if (typeof s !== 'string' && typeof s !== 'number' && typeof s !== 'boolean') continue;
      if (typeof s === 'number' && !Number.isFinite(s)) continue;
      if (!tally) {
        tally = fields.get(path);
        if (!tally) fields.set(path, (tally = { count: 0, kinds: new Set(), values: new Set(), more: false }));
        tally.count += 1;
      }
      tally.kinds.add(typeof s as 'number' | 'string' | 'boolean');
      if (tally.values.has(s)) continue;
      if (tally.values.size < maxValues) tally.values.add(s);
      else tally.more = true;
    }
  };
  const walk = (fields: Map<string, FieldTally>, obj: Record<string, unknown>, prefix: string, level: number): void => {
    for (const [key, v] of Object.entries(obj)) {
      const path = prefix ? `${prefix}.${key}` : key;
      if (v !== null && typeof v === 'object' && !Array.isArray(v)) {
        if (level < depth) walk(fields, v as Record<string, unknown>, path, level + 1);
        continue;
      }
      note(fields, path, v);
    }
  };

  for (const node of nodes) {
    const type = node.type ?? '';
    let entry = types.get(type);
    if (!entry) types.set(type, (entry = { count: 0, fields: new Map() }));
    entry.count += 1;
    if (node.data !== null && typeof node.data === 'object' && !Array.isArray(node.data)) {
      walk(entry.fields, node.data as Record<string, unknown>, '', 1);
    }
  }

  return [...types.entries()]
    .map(([type, { count, fields }]) => ({
      type,
      count,
      fields: [...fields.entries()]
        .map(([path, t]) => ({
          path,
          kind: t.kinds.size === 1 ? [...t.kinds][0]! : ('mixed' as const),
          count: t.count,
          values: [...t.values].sort(byValue),
          more: t.more,
        }))
        .sort((a, b) => b.count - a.count || a.path.localeCompare(b.path)),
    }))
    .sort((a, b) => b.count - a.count || a.type.localeCompare(b.type));
}

function byValue(a: string | number | boolean, b: string | number | boolean): number {
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  return String(a).localeCompare(String(b));
}
