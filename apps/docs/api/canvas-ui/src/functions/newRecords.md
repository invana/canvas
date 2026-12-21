# Function: newRecords()

> **newRecords**(`view`, `pages`): `object`

The records among `pages` not on the canvas yet — each once, nodes first.
An edge is kept only when both its ends are on the canvas or arrive with it.

## Parameters

### view

[`GraphView`](../interfaces/GraphView.md)

### pages

readonly `GraphData`[]

## Returns

`object`

### edges

> **edges**: `GraphEdge`\<`unknown`\>[]

### nodes

> **nodes**: `GraphNode`\<`unknown`\>[]
