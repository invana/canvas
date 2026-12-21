# Function: bridgeEdges()

> **bridgeEdges**(`edges`, `hidden`, `shown`, `style?`): `GraphEdge`\<`unknown`\>[]

Bridge edges across `hidden`: for each edge type, from every shown node
whose path of that type runs into hidden nodes, one edge to each shown node
the path comes out at — so `A → [hidden] → C` reads `A ⇢ C`. No bridge where
a shown edge of the type already joins the two, and none from a node to
itself. Each takes the type, data and style of its first hop, marked with
[BRIDGE\_KEY](../variables/BRIDGE_KEY.md); `style` restyles it (dashed by default).

`shown(id)` is whether a node outside `hidden` is drawn — a node another
filter hid is neither crossed nor joined. Bridges in `edges` are ignored.

## Parameters

### edges

readonly `GraphEdge`\<`unknown`\>[]

### hidden

`ReadonlySet`\<`string`\>

### shown

(`id`) => `boolean`

### style?

(`firstHop`) => `unknown`

## Returns

`GraphEdge`\<`unknown`\>[]
