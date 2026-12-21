# Interface: CanvasInteractionSnapshot

JSON-safe projection of [CanvasView.interaction](CanvasView.md#interaction) — every `Set` is
flattened to an array (and rehydrated on import). Camera is a plain
`{ x, y, zoom }` already.

## Properties

### camera

> **camera**: [`CameraTransformValue`](CameraTransformValue.md)

***

### cameraIntent?

> `optional` **cameraIntent?**: `object`

The latest camera intent. Restored as state only — an import keeps the
snapshot's `camera` and does not re-frame. Absent in older snapshots.

#### intent

> **intent**: [`CameraIntent`](../type-aliases/CameraIntent.md)

#### seq

> **seq**: `number`

***

### focus

> **focus**: `object`

#### dim

> **dim**: `boolean`

#### ids

> **ids**: `string`[]

***

### hover

> **hover**: `string`

***

### inspect?

> `optional` **inspect?**: `string`

Whose properties are open. Absent in snapshots from before it existed.

***

### selection

> **selection**: `string`[]

***

### states

> **states**: `Record`\<`string`, `string`[]\>

***

### transientPins

> **transientPins**: `string`[]

***

### viewMode

> **viewMode**: `string`

***

### viewModeArgs?

> `optional` **viewModeArgs?**: `Record`\<`string`, `string`\>

Parameters of [viewMode](#viewmode). Absent in snapshots from before it existed.
