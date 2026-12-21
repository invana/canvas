# Function: resolveLayoutRoot()

> **resolveLayoutRoot**(`layer`, `nodes`, `edges`, `rule`): `string`

Resolve the root of a rooted layout over `nodes` and `edges` (the drawn
graph, as `collectPlaceableNodes` / `collectLayoutEdges` give it).
`undefined` when `nodes` is empty, or for `'tree'` when sources exist.

## Parameters

### layer

[`GraphLayer`](../classes/GraphLayer.md)

### nodes

`Iterable`\<`string`\>

### edges

readonly [`LayoutEdge`](../interfaces/LayoutEdge.md)[]

### rule

[`LayoutRootRule`](../type-aliases/LayoutRootRule.md)

## Returns

`string`
