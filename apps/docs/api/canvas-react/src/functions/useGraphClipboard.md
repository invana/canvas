# Function: useGraphClipboard()

> **useGraphClipboard**(`layerId?`, `canvas?`): `GraphClipboard`

The `GraphClipboard`: a `<GraphClipboardProvider>` ancestor's, else the one
the `GraphCanvas` owns for `layerId` (default `'graph'`). `null` on a plain
`Canvas` with no provider.

## Parameters

### layerId?

`string` = `'graph'`

### canvas?

`Canvas`

## Returns

`GraphClipboard`
