/**
 * The filter's rule language — plain JSON, saved with the board as the
 * `GraphLayerOptions.filter` option.
 *
 * | Piece | Is |
 * |---|---|
 * | {@link FilterRule} | `type.field op value` — one test on a node's `data` |
 * | {@link GraphFilter} | the rules, how they combine (`match`) and what happens to the rest (`mode`) |
 *
 * A node **matches** when it passes the rules that apply to its type — every
 * one of them (`match: 'all'`) or at least one (`'any'`). A rule with no `type`
 * applies to every node; a type no rule applies to passes. So
 * `airport.routes > 40` and `country.iso = IE` dim the small airports and the
 * other countries, and leave every other type alone: the Legend is the tool for
 * dropping a whole type.
 */

/**
 * A rule's operator. ASCII in the JSON (`!=`, `>=`, `<=`), drawn as `≠ ≥ ≤`.
 *
 * | Op | Matches when the field's value… |
 * |---|---|
 * | `=` · `!=` | equals / differs from the value, compared as text |
 * | `>` `>=` `<` `<=` | compares so with the value, both read as numbers (a value that is not a number never matches) |
 * | `contains` | holds the value as text, case ignored |
 * | `in` | equals one of the values (an array, or comma-separated text), compared as text |
 *
 * A field the node does not have (or holds `null`) matches no operator, `!=`
 * included. A field holding an array matches `=` · `contains` · `in` when any
 * element does, and `!=` when none equals.
 */
export type FilterOp = '=' | '!=' | '>' | '>=' | '<' | '<=' | 'contains' | 'in';

/** Every {@link FilterOp}, in the order a picker offers them. */
export const FILTER_OPS: readonly FilterOp[] = ['=', '!=', '>', '>=', '<', '<=', 'contains', 'in'];

/** The operators that read both sides as numbers. */
export const NUMERIC_FILTER_OPS: readonly FilterOp[] = ['>', '>=', '<', '<='];

/** A rule's value: typed JSON. An array (or comma-separated text) is for `in`. */
export type FilterValue = string | number | boolean | readonly (string | number | boolean)[];

/** One test on a node's `data`: `type.field op value`. */
export interface FilterRule {
  /** Stable id — the panel's row key. */
  id: string;
  /** The node type the rule applies to; absent = every type. */
  type?: string;
  /** Dot path into the node's `data` (`routes`, `address.country`). */
  field: string;
  op: FilterOp;
  value: FilterValue;
}

/** What a filter does to the nodes that do not match. */
export type FilterMode = 'dim' | 'hide';

/**
 * A layer's filter. With no rules it does nothing: every node matches and
 * nothing is dimmed or hidden.
 */
export interface GraphFilter {
  /** `dim` (the canonical `dimmed` state) or `hide`. Default `'dim'`. */
  mode?: FilterMode;
  /** How a type's rules combine: all must pass, or any. Default `'all'`. */
  match?: 'all' | 'any';
  rules: readonly FilterRule[];
}

/**
 * The last pass of a layer's filter: how many nodes matched out of how many it
 * looked at — the nodes drawn apart from the filter (not hidden by hand, by
 * type, or under a collapsed group).
 */
export interface FilterResult {
  matched: number;
  total: number;
  mode: FilterMode;
}
