# Interface: ValueLookup\<T\>

**A second data field, mapped to a presentation value.** The one construct a
template uses to say "this depends on the record" — shared by badge fills,
node size, card element colours and a card's border, so there is exactly one
thing to learn and one thing to edit.

A node's *look* is otherwise selected by `node.type` alone (via
[NodeTypeBinding](NodeTypeBinding.md)), and colour by a dotted path (via
`ColorByBehaviour.nodeValueKey`). This is the same addressing — a
root-relative dot path — made available wherever a template needs it, which
is what turns a resolver into data.

Resolution order: [map](#map) (categorical, keyed by the value stringified),
then [bands](#bands) (numeric), then [fallback](#fallback). Nothing matching yields
`undefined`, and the caller keeps whatever it had.

## Examples

```ts
// "size by complexity" — categorical
{ bind: 'data.complexity', map: { simple: 4, moderate: 5.5, complex: 8 } }
```

```ts
// "colour by coverage" — numeric, first match wins
{ bind: 'data.coverage', bands: [{ from: 80, value: 0x16a34a }, { value: 0xdc2626 }] }
```

## Type Parameters

### T

`T`

## Properties

### bands?

> `readonly` `optional` **bands?**: readonly [`ValueBand`](ValueBand.md)\<`T`\>[]

Numeric bands; first match wins. See [ValueBand](ValueBand.md).

***

### bind?

> `readonly` `optional` **bind?**: `string`

Dotted path to the driving field, rooted at the node (`'data.complexity'`,
`'type'`). Inside a [NodeBadgeTemplate](NodeBadgeTemplate.md) it may be omitted to reuse
that badge's own [NodeBadgeTemplate.bind](NodeBadgeTemplate.md#bind).

***

### categorical?

> `readonly` `optional` **categorical?**: `boolean`

Colour lookups only: the bound value is a **1-based slot** into the active
theme's categorical ramp, wrapping past its end — so a record carries
`hue: 3` and its colour follows every theme. Consulted after [map](#map).

***

### fallback?

> `readonly` `optional` **fallback?**: `T`

Used when neither [map](#map) nor [bands](#bands) matched.

***

### map?

> `readonly` `optional` **map?**: `Readonly`\<`Record`\<`string`, `T`\>\>

Categorical map, keyed by the bound value stringified. Consulted first.
