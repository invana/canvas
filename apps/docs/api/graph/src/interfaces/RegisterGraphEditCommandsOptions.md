# Interface: RegisterGraphEditCommandsOptions

Options for [registerGraphEditCommands](../functions/registerGraphEditCommands.md).

## Properties

### layerId?

> `optional` **layerId?**: `string`

The layer a command targets when `args.layerId` is absent (and its described default). Default `'graph'`.

***

### only?

> `optional` **only?**: readonly [`EditCommandName`](../type-aliases/EditCommandName.md)[]

Register only these (default: all of [EditCommandName](../type-aliases/EditCommandName.md)).
