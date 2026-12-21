# Function: placeBeside()

> **placeBeside**(`layer`, `anchorId`, `size`, `opts?`): [`Vec2`](../interfaces/Vec2.md)

The centre for a `size` card beside `anchorId`: tried right, left, below and
above at growing distances, the first spot clear of every drawn node (and of
`ignore`, the card's own id, and of `occupied`, cards placed earlier in the
same pass) by `gap`. Falls back to the right of the record.
`null` when the record has no position.

## Parameters

### layer

[`GraphLayer`](../classes/GraphLayer.md)

### anchorId

`string`

### size

#### height

`number`

#### width

`number`

### opts?

#### gap?

`number`

#### ignore?

`string`

#### occupied?

readonly `object`[]

Boxes already taken this pass but not yet in the store (centre, size).

## Returns

[`Vec2`](../interfaces/Vec2.md)
