# Function: eraseCommand()

> **eraseCommand**(`defaultLayerId?`): [`CanvasCommand`](../../../canvas/src/interfaces/CanvasCommand.md)\<`Canvas`\>

The `graph.erase` command body: delete the click-selection (one undoable
entry), or clear the layer when nothing is selected — through the
registry's `graph.clear` (aimed at the same layer), so an override applies.
Carries no palette metadata — [registerGraphEditCommands](registerGraphEditCommands.md) adds it.

## Parameters

### defaultLayerId?

`string` = `'graph'`

The layer when `args.layerId` is absent. Default `'graph'`.

## Returns

[`CanvasCommand`](../../../canvas/src/interfaces/CanvasCommand.md)\<`Canvas`\>
