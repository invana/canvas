# Function: compileBadges()

> **compileBadges**(`styling`, `node`, `palette`): [`NodeBadge`](../interfaces/NodeBadge.md)[]

Compile a styling template's [NodeBadgeTemplate](../interfaces/NodeBadgeTemplate.md) list into the concrete
[NodeBadge](../interfaces/NodeBadge.md) list for one node — bindings resolved, colours looked up
and roles substituted, and every badge whose bound field is absent dropped.

Returns `undefined` when the template declares no badges (so the node
contributes nothing), and an **empty array** when it declares some and this
record matched none.

## Parameters

### styling

[`NodeStylingTemplate`](../interfaces/NodeStylingTemplate.md)

### node

[`GraphNode`](../interfaces/GraphNode.md)

### palette

`RolePalette`

## Returns

[`NodeBadge`](../interfaces/NodeBadge.md)[]
