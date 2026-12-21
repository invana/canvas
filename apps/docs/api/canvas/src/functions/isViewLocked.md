# Function: isViewLocked()

> **isViewLocked**(`canvas`, `behaviourIds?`): `boolean`

Whether the view is locked: at least one targeted behaviour is registered
and every registered one is disabled.

## Parameters

### canvas

[`Canvas`](../classes/Canvas.md)

### behaviourIds?

readonly `string`[]

Behaviours the lock covers. Default `['pan', 'drag-node']`.

## Returns

`boolean`
