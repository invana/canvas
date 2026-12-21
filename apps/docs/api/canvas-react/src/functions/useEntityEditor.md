# Function: useEntityEditor()

> **useEntityEditor**(`options?`, `canvas?`): [`EntityEditorTarget`](../interfaces/EntityEditorTarget.md)

Click-driven property editing for an inspector. Returns the **single** node or
edge the user clicked to edit — its effective label + `data` and a `commit`
that writes edits back undoably — or `null` when nothing is targeted (so a
panel can render nothing). Reads the target via [useInspectTarget](useInspectTarget.md)
(needs a `ClickInspectBehaviour`, independent of selection); each commit is
one labelled entry in `canvas.history` (`'edit node'`, `'edit edge'`,
`'reverse edge'`).

The view (`<ElementEditorPanel>`) and placement are the consumer's — canvas-ui's
`ElementViewPanel` is the turnkey wiring.

## Parameters

### options?

[`UseEntityEditorOptions`](../interfaces/UseEntityEditorOptions.md) = `{}`

### canvas?

`Canvas`

## Returns

[`EntityEditorTarget`](../interfaces/EntityEditorTarget.md)
