# Function: filterFields()

> **filterFields**(`nodes`, `options?`): [`FilterTypeFields`](../interfaces/FilterTypeFields.md)[]

The `data` fields of every node type in `nodes`. One pass, O(nodes × keys);
arrays count by their elements' kind; objects are walked to `depth`.

## Parameters

### nodes

`Iterable`\<[`FilterSubject`](../interfaces/FilterSubject.md)\>

### options?

[`FilterFieldsOptions`](../interfaces/FilterFieldsOptions.md) = `{}`

## Returns

[`FilterTypeFields`](../interfaces/FilterTypeFields.md)[]
