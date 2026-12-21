/**
 * What a board change is called in the history — the sentence a person reads
 * in the Changes panel ("Hid Dubai", "Pinned DUB and LHR", "Hid 5 elements").
 * Written with the change (an entry's `title`), because the command knows the
 * names and the recorded patches don't.
 */

import type { GraphStore } from '../store/GraphStore';
import { readableLabel } from '../store/readableLabel';
import type { FilterOp, GraphFilter } from '../filter/types';

/** Names listed in a title before it counts instead. */
const MAX_NAMES = 3;

/** A node's readable name, an edge's ends, or the id when it is gone. */
export function elementName(store: GraphStore, kind: 'node' | 'edge', id: string): string {
  if (kind === 'node') {
    const node = store.getNode(id);
    return node ? readableLabel(node) : id;
  }
  const edge = store.getEdge(id);
  return edge ? `${elementName(store, 'node', edge.source)} → ${elementName(store, 'node', edge.target)}` : id;
}

/** "Dubai" · "Dubai and Cork" · "Dubai, Cork and Shannon" · "5 elements". */
export function namesOrCount(names: readonly string[], noun: string): string {
  if (names.length === 0) return `no ${noun}s`;
  if (names.length > MAX_NAMES) return `${names.length} ${noun}s`;
  if (names.length === 1) return names[0]!;
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
}

/** `${verb} ${what}` for some nodes and edges: "Hid Dubai", "Hid 4 elements". */
export function elementsTitle(verb: string, store: GraphStore, nodeIds: readonly string[], edgeIds: readonly string[]): string {
  const names = [
    ...nodeIds.map((id) => elementName(store, 'node', id)),
    ...edgeIds.map((id) => elementName(store, 'edge', id)),
  ];
  const noun = edgeIds.length === 0 ? 'node' : nodeIds.length === 0 ? 'relationship' : 'element';
  return `${verb} ${namesOrCount(names, noun)}`;
}

const OP_TEXT: Record<FilterOp, string> = { '=': '=', '!=': '≠', '>': '>', '>=': '≥', '<': '<', '<=': '≤', contains: 'contains', in: 'in' };

/** "Filter: airport.routes > 40, country.iso = IE" — or "Cleared the filter". */
export function filterTitle(filter: GraphFilter): string {
  const rules = filter.rules.filter((r) => r.field.trim() !== '');
  if (rules.length === 0) return 'Cleared the filter';
  const text = rules.map((r) => {
    const value = Array.isArray(r.value) ? r.value.join(', ') : String(r.value);
    return `${r.type ? `${r.type}.` : ''}${r.field} ${OP_TEXT[r.op]} ${value}`;
  });
  return `Filter: ${text.join(', ')}`;
}
