# Interface: ToolbarChoiceOption

One option of a [ToolbarChoiceItemSpec](ToolbarChoiceItemSpec.md).

## Properties

### description?

> `optional` **description?**: `string`

One line under the label in the open dropdown or submenu — what picking it
does (`Cards` · "A card per type (the default)"). The trigger never shows it.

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

Passed to the command as `args.value` when picked.
