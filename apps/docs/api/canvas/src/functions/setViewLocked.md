# Function: setViewLocked()

> **setViewLocked**(`canvas`, `locked`, `behaviourIds?`): `void`

Lock (disable) or unlock (enable) the targeted behaviours that are
registered. Goes through the registry, so `scene:behaviour:enable` /
`disable` fire and bound controls re-read. Unregistered ids are skipped.

## Parameters

### canvas

[`Canvas`](../classes/Canvas.md)

### locked

`boolean`

### behaviourIds?

readonly `string`[]

Behaviours the lock covers. Default `['pan', 'drag-node']`.

## Returns

`void`
