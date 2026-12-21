# Function: compileFilter()

> **compileFilter**(`filter`): [`FilterPredicate`](../type-aliases/FilterPredicate.md)

Compile `filter` to a predicate, or `null` when it has no rule with a field —
a filter that does nothing, so a caller can skip the pass.

## Parameters

### filter

[`GraphFilter`](../interfaces/GraphFilter.md)

## Returns

[`FilterPredicate`](../type-aliases/FilterPredicate.md)
