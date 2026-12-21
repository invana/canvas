# Interface: FilterRule

One test on a node's `data`: `type.field op value`.

## Properties

### field

> **field**: `string`

Dot path into the node's `data` (`routes`, `address.country`).

***

### id

> **id**: `string`

Stable id — the panel's row key.

***

### op

> **op**: [`FilterOp`](../type-aliases/FilterOp.md)

***

### type?

> `optional` **type?**: `string`

The node type the rule applies to; absent = every type.

***

### value

> **value**: [`FilterValue`](../type-aliases/FilterValue.md)
