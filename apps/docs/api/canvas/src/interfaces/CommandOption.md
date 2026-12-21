# Interface: CommandOption

One option of a pick-one command (see [CanvasCommand.options](CanvasCommand.md#options)).

## Properties

### description?

> `optional` **description?**: `string`

One line under the label — for a disabled option, why it is off.

***

### disabled?

> `optional` **disabled?**: `boolean`

Offered but not pickable now. A control shows it dimmed, with [description](#description) as the reason.

***

### icon?

> `optional` **icon?**: `string`

Icon name, resolved by the UI kit's icon registry.

***

### label

> **label**: `string`

Human label.

***

### value

> **value**: `string`

The value passed back to `run` as `args.value` when picked.
