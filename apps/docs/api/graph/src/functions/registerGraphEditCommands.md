# Function: registerGraphEditCommands()

> **registerGraphEditCommands**(`registry`, `access`, `opts?`): () => `void`

Register the clipboard commands (`clipboard.*`, `graph.clear`,
`graph.erase`) over `access`, with the same args, bodies and palette
metadata `GraphCanvas` registers — so an override (canvas-react's
`GraphClipboardProvider`) can't drift from the built-ins. Each honours `args.layerId`, falling back to `opts.layerId`; an
override covering one layer delegates the others through `access`.

Registrations stack over same-named ones. Returns a disposer that removes
exactly these, restoring whatever was underneath.

## Parameters

### registry

[`CommandRegistry`](../../../canvas/src/classes/CommandRegistry.md)\<`Canvas`\>

### access

[`GraphEditAccess`](../interfaces/GraphEditAccess.md)

### opts?

[`RegisterGraphEditCommandsOptions`](../interfaces/RegisterGraphEditCommandsOptions.md) = `{}`

## Returns

() => `void`
