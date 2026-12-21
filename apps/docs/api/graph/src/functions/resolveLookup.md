# Function: resolveLookup()

> **resolveLookup**\<`T`\>(`lookup`, `node`, `fallbackBind?`): `T`

Resolve a [ValueLookup](../interfaces/ValueLookup.md) against a record: the categorical `map` first,
then the numeric `bands`, then `fallback`. `undefined` when nothing matched,
so the caller keeps whatever it already had.

`fallbackBind` lets a lookup inherit the bind of the thing it sits on (a
badge's own `bind`), so the common case names the field once.

## Type Parameters

### T

`T`

## Parameters

### lookup

[`ValueLookup`](../interfaces/ValueLookup.md)\<`T`\>

### node

[`GraphNode`](../interfaces/GraphNode.md)

### fallbackBind?

`string`

## Returns

`T`
