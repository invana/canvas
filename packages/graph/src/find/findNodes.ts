/**
 * Find nodes by a word: the match behind the Find tool. One pass over the
 * layer's nodes, no copy per node; a node matches when its readable name, its
 * id or one of its property values holds the query, case ignored.
 *
 * | Rank | Matched on |
 * |---|---|
 * | 0 | the name (a `data` name key, never the type) starts with the query |
 * | 1 | the name holds it |
 * | 2 | the id holds it |
 * | 3 | a property value holds it (`matchedField` names which) |
 *
 * Results come drawn first (the matches a person can step to), then by rank,
 * then by name. A match the board does not draw — hidden by hand, by type, by
 * the filter, under a collapsed group — is still returned, with `drawn: false`.
 * Annotation cards are never matched: they are presentation, not the graph.
 */

import { isAnnotationElement } from '../annotations/annotations';
import type { GraphStore } from '../store/GraphStore';
import { READABLE_LABEL_KEYS, readableLabel } from '../store/readableLabel';
import type { GraphNode } from '../store/types';

/** One node a query matched. */
export interface FindMatch {
  id: string;
  type: string;
  /** Its readable name (`readableLabel`). */
  name: string;
  /** Drawn on the board now (`GraphStore.isNodeVisible`). */
  drawn: boolean;
  /** 0 name starts with the query · 1 name holds it · 2 id holds it · 3 a property value holds it. */
  rank: 0 | 1 | 2 | 3;
  /** The property that matched, for rank 3 — a dot path into `data`. */
  matchedField?: string;
  /** That property's value, as text. */
  matchedValue?: string;
}

export interface FindNodesOptions {
  /** The data keys a name is read from. Default {@link READABLE_LABEL_KEYS}. */
  nameKeys?: readonly string[];
}

/** Every node of `store` that `query` matches, drawn first. An empty query matches nothing. */
export function findNodes(store: GraphStore, query: string, options: FindNodesOptions = {}): FindMatch[] {
  const q = query.trim().toLowerCase();
  if (q === '') return [];
  const nameKeys = options.nameKeys ?? READABLE_LABEL_KEYS;
  const out: FindMatch[] = [];
  store.forEachNodeRecord((id, type, data) => {
    if (isAnnotationElement({ type })) return;
    const name = readableLabel({ id, type, data } as GraphNode, nameKeys);
    // Match a real name only: `readableLabel` falls back to the type, and "air"
    // must not find every airport that has no name of its own.
    const own = ownName(data, nameKeys)?.toLowerCase();
    let rank: FindMatch['rank'] | null =
      own?.startsWith(q) ? 0 : own?.includes(q) ? 1 : id.toLowerCase().includes(q) ? 2 : null;
    let field: { path: string; value: string } | undefined;
    if (rank === null) {
      field = valueMatch(data, q);
      if (field) rank = 3;
    }
    if (rank === null) return;
    out.push({
      id,
      type,
      name,
      drawn: store.isNodeVisible(id),
      rank,
      ...(field ? { matchedField: field.path, matchedValue: field.value } : {}),
    });
  });
  return out.sort((a, b) => Number(b.drawn) - Number(a.drawn) || a.rank - b.rank || a.name.localeCompare(b.name));
}

/** The first non-empty `data` value among `keys`, as text. */
function ownName(data: unknown, keys: readonly string[]): string | undefined {
  if (data === null || typeof data !== 'object') return undefined;
  for (const key of keys) {
    const v = (data as Record<string, unknown>)[key];
    if (v != null && v !== '') return String(v);
  }
  return undefined;
}

/** The first property of `data` whose value holds `q`: scalars, arrays of them, objects one level down. */
function valueMatch(data: unknown, q: string, prefix = '', depth = 0): { path: string; value: string } | undefined {
  if (data === null || typeof data !== 'object' || Array.isArray(data)) return undefined;
  for (const [key, v] of Object.entries(data as Record<string, unknown>)) {
    const path = prefix ? `${prefix}.${key}` : key;
    for (const s of Array.isArray(v) ? v : [v]) {
      if (typeof s === 'string' || typeof s === 'number' || typeof s === 'boolean') {
        const text = String(s);
        if (text.toLowerCase().includes(q)) return { path, value: text };
      }
    }
    if (depth < 1 && v !== null && typeof v === 'object' && !Array.isArray(v)) {
      const inner = valueMatch(v, q, path, depth + 1);
      if (inner) return inner;
    }
  }
  return undefined;
}
