# Interface: FindMatch

One node a query matched.

## Properties

### drawn

> **drawn**: `boolean`

Drawn on the board now (`GraphStore.isNodeVisible`).

***

### id

> **id**: `string`

***

### matchedField?

> `optional` **matchedField?**: `string`

The property that matched, for rank 3 — a dot path into `data`.

***

### matchedValue?

> `optional` **matchedValue?**: `string`

That property's value, as text.

***

### name

> **name**: `string`

Its readable name (`readableLabel`).

***

### rank

> **rank**: `0` \| `1` \| `2` \| `3`

0 name starts with the query · 1 name holds it · 2 id holds it · 3 a property value holds it.

***

### type

> **type**: `string`
