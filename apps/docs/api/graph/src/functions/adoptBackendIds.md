# Function: adoptBackendIds()

> **adoptBackendIds**(`store`, `ids`): `void`

Give each saved new element the id the backend gave it — a node keeps its
place, a relationship its ends — as the engine, so the swap is not unsaved.
`ids` maps a board id (an op's `ref`) to the backend's.

## Parameters

### store

[`GraphStore`](../classes/GraphStore.md)

### ids

`Record`\<`string`, `string`\>

## Returns

`void`
