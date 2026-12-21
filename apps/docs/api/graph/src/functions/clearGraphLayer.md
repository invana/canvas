# Function: clearGraphLayer()

> **clearGraphLayer**(`canvas`, `layerId`): `void`

Clear `layerId` — one undoable `'clear'` entry in `canvas.history` (the
store records the wipe with everything it removed, so Undo restores the
graph). No-op when the layer is missing or can't be cleared.

## Parameters

### canvas

`Canvas`

The canvas holding the layer.

### layerId

`string`

The graph layer to clear.

## Returns

`void`
