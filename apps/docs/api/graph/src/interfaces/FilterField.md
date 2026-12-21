# Interface: FilterField

One field of one node type.

## Properties

### count

> **count**: `number`

How many nodes of the type carry it.

***

### kind

> **kind**: [`FilterFieldKind`](../type-aliases/FilterFieldKind.md)

***

### more

> **more**: `boolean`

More distinct values exist than `values` lists.

***

### path

> **path**: `string`

Dot path into `data` — a rule's `field`.

***

### values

> **values**: readonly (`string` \| `number` \| `boolean`)[]

Up to [FilterFieldsOptions.maxValues](FilterFieldsOptions.md#maxvalues) distinct values, sorted.
