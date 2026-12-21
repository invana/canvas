# Function: useClipboard()

> **useClipboard**(`options?`, `canvas?`): [`UseClipboardResult`](../interfaces/UseClipboardResult.md)

Cut / copy / paste / delete for the current selection, over the
`GraphClipboard` ([useGraphClipboard](useGraphClipboard.md): a `<GraphClipboardProvider>`
ancestor's, else the one the `GraphCanvas` owns for `layerId`). Each edit is
one entry in `canvas.history` (the layer's store records it), so it's
undoable. Reads the selection (and re-selects pasted items) via a
`ClickSelectBehaviour`.

`canPaste` tracks the buffer (recomputed after each op); `hasSelection` is
reactive via [useSelection](useSelection.md).

The actions are `@invana/graph`'s `cutSelection` / `copySelection` /
`deleteSelection` / `pasteAndSelect` — the same functions the `clipboard.*`
commands run — and read the click-selection at call time, so they never act
on a selection captured in a stale closure.

## Parameters

### options?

[`UseClipboardOptions`](../interfaces/UseClipboardOptions.md) = `{}`

### canvas?

`Canvas`

## Returns

[`UseClipboardResult`](../interfaces/UseClipboardResult.md)
