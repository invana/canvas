# Function: hiddenNodeIds()

> **hiddenNodeIds**(`groups`, `unticked`): `Set`\<`string`\>

The canvas nodes the unticked leaves hide.

A node is hidden when some group names it and, in that group, none of the
leaves naming it is ticked. So with a product tree and a journey list, a story
goes when its own leaf is unticked, or when every journey it is on is; a node
no group names is never touched.

## Parameters

### groups

readonly [`TreeFilterGroup`](../interfaces/TreeFilterGroup.md)[]

### unticked

`ReadonlySet`\<`string`\>

## Returns

`Set`\<`string`\>
