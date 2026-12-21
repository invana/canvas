# Function: useHistory()

> **useHistory**(`options?`, `canvas?`): [`UseHistoryResult`](../interfaces/UseHistoryResult.md)

Undo / redo + redraw over `canvas.history` — the canvas's **one operation
log**. Graph edits (every `GraphLayer`'s store records its own writes) and
definition edits (a Studio editor's `edit:*` applies) are entries in the same
log, so `undo` takes back the newest one, whichever it is. The same calls the
`history.undo` / `history.redo` commands make, so this hook and a saved Undo
button always do the same thing.

`canUndo` / `canRedo` stay reactive via `canvas.history.subscribe`. `redraw`
goes straight to the layer.

## Parameters

### options?

[`UseHistoryOptions`](../interfaces/UseHistoryOptions.md) = `{}`

### canvas?

`Canvas`

## Returns

[`UseHistoryResult`](../interfaces/UseHistoryResult.md)
