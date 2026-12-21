# Interface: ToolbarItemBase

Fields shared by every [ToolbarItemSpec](../type-aliases/ToolbarItemSpec.md).

## Extended by

- [`ToolbarCommandItemSpec`](ToolbarCommandItemSpec.md)
- [`ToolbarToggleItemSpec`](ToolbarToggleItemSpec.md)
- [`ToolbarChoiceItemSpec`](ToolbarChoiceItemSpec.md)
- [`ToolbarLinkItemSpec`](ToolbarLinkItemSpec.md)
- [`ToolbarPanelItemSpec`](ToolbarPanelItemSpec.md)
- [`ToolbarWidgetItemSpec`](ToolbarWidgetItemSpec.md)
- [`ToolbarDividerItemSpec`](ToolbarDividerItemSpec.md)
- [`ToolbarTextItemSpec`](ToolbarTextItemSpec.md)
- [`ToolbarSlotItemSpec`](ToolbarSlotItemSpec.md)

## Properties

### after?

> `optional` **after?**: `string`

Place a new or moved item just after the item with this key. Default: the end.

***

### before?

> `optional` **before?**: `string`

Place a new or moved item just before the item with this key. Default: the end.

***

### density?

> `optional` **density?**: [`CanvasDensity`](../type-aliases/CanvasDensity.md)

The lowest board density the item shows in. Default `'on'`.

***

### disabled?

> `optional` **disabled?**: `boolean`

Muted and not clickable, but still focusable so its tooltip reads
[disabledReason](#disabledreason). Default `false`.

***

### disabledReason?

> `optional` **disabledReason?**: `string`

The tooltip while disabled: why, and what makes it work.

***

### disabledWhen?

> `optional` **disabledWhen?**: `string`

A command name: the item is disabled while that command's `value` is
truthy. A bound command reporting `isEnabled() === false` does the same.

***

### hidden?

> `optional` **hidden?**: `boolean`

Not drawn. In an override, removes the item without rewriting the list. Default `false`.

***

### hiddenWhen?

> `optional` **hiddenWhen?**: `string`

A command name: the item is hidden while that command's `value` is truthy.

***

### key?

> `optional` **key?**: `string`

Stable key within the panel, and the key items merge by: an override with
the same key changes only the fields it names. Defaults to the item's index.

***

### modes?

> `optional` **modes?**: `string`[]

The app modes the item shows in (the `app.mode` command's value). Default:
every mode. A board with no modes shows it.

***

### shortcut?

> `optional` **shortcut?**: `string` \| `false`

The keyboard shortcut shown with the item (e.g. `'⇧1'`, `'mod+z'`).
`false` removes the one the catalog gives it.

***

### when?

> `optional` **when?**: `string`

A command name: the item is drawn only while that command's `value` is truthy.
