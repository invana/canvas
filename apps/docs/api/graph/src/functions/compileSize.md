# Function: compileSize()

> **compileSize**(`size`, `node`): `number`

Resolve a template's `size` — a flat number, or a [ValueLookup](../interfaces/ValueLookup.md) over a
second field. See [NodeStylingTemplate.size](../interfaces/NodeStylingTemplate.md#size) for why this composes with
a type binding's structure instead of fighting it.

## Parameters

### size

`number` \| [`ValueLookup`](../interfaces/ValueLookup.md)\<`number`\>

### node

[`GraphNode`](../interfaces/GraphNode.md)

## Returns

`number`
