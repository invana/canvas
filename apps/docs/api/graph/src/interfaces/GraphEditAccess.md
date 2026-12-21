# Interface: GraphEditAccess

How the graph commands reach the per-layer edit state their canvas owns —
`GraphCanvas.clipboard`.

## Methods

### clipboard()

> **clipboard**(`layerId`): [`GraphClipboard`](../classes/GraphClipboard.md)

The `GraphClipboard` over graph layer `layerId`'s store, or `null`.

#### Parameters

##### layerId

`string`

#### Returns

[`GraphClipboard`](../classes/GraphClipboard.md)
