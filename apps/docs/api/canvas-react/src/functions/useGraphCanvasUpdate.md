# Function: useGraphCanvasUpdate()

> **useGraphCanvasUpdate**(): (`patch`, `action?`) => `void`

Returns a stable `update(patch)` bound to the canvas in context. `patch` is a
[CanvasConfig](../interfaces/CanvasConfig.md) slice keyed by instance id — deep-merged into the held
config and fanned to each instance's `setOptions` (and re-wires `activeLayout`
on a `GraphCanvas`). The serialisable counterpart to driving the engine
imperatively; use it for live edits (theme toggle, GUI controls) over a
`<Canvas config={…}>`.

Pass an `action` starting with `edit:` (e.g. `'edit:settings:layers:background'`)
to mark the write as a **user edit**, which `canvas.history` records so it can
be undone. Without one the write is programmatic config and isn't recorded.

## Returns

(`patch`, `action?`) => `void`
