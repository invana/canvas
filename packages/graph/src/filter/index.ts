// The filter: rules on node fields that dim or hide the rest. See `types.ts`.

export { activeRules, compileFilter, compileRule, readFieldPath } from './compile';
export type { FilterPredicate, FilterSubject } from './compile';
export { filterFields } from './fields';
export type { FilterField, FilterFieldKind, FilterFieldsOptions, FilterTypeFields } from './fields';
export { FILTER_OPS, NUMERIC_FILTER_OPS } from './types';
export type { FilterMode, FilterOp, FilterResult, FilterRule, FilterValue, GraphFilter } from './types';
