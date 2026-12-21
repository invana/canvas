# Interface: ToolbarToggleItemSpec

A two-state toggle bound to a command: its active state is the command's
`isActive(args)`, and clicking runs the command (which flips it).

## Extends

- [`ToolbarItemBase`](ToolbarItemBase.md)

## Properties

### activeIcon?

> `optional` **activeIcon?**: `string`

Icon name while active.

***

### activeLabel?

> `optional` **activeLabel?**: `string`

Tooltip + label while active. Defaults to [label](#label).

***

### after?

> `optional` **after?**: `string`

Place a new or moved item just after the item with this key. Default: the end.

#### Inherited from

[`ToolbarItemBase`](ToolbarItemBase.md).[`after`](ToolbarItemBase.md#after)

***

### args?

> `optional` **args?**: `unknown`

Arguments passed to the command's `run` / `isActive` / `isEnabled`. Must be JSON.

***

### badge?

> `optional` **badge?**: `string`

A command whose `value` is drawn as a badge on the icon — a count, such as
the unsaved changes. Nothing is drawn while its value is `null` or `''`.

***

### before?

> `optional` **before?**: `string`

Place a new or moved item just before the item with this key. Default: the end.

#### Inherited from

[`ToolbarItemBase`](ToolbarItemBase.md).[`before`](ToolbarItemBase.md#before)

***

### command

> **command**: `string`

Command name in the canvas's `CommandRegistry`, e.g. `'view.lock'`.

***

### density?

> `optional` **density?**: [`CanvasDensity`](../type-aliases/CanvasDensity.md)

The lowest board density the item shows in. Default `'on'`.

#### Inherited from

[`ToolbarItemBase`](ToolbarItemBase.md).[`density`](ToolbarItemBase.md#density)

***

### disabled?

> `optional` **disabled?**: `boolean`

Muted and not clickable, but still focusable so its tooltip reads
[disabledReason](ToolbarItemBase.md#disabledreason). Default `false`.

#### Inherited from

[`ToolbarItemBase`](ToolbarItemBase.md).[`disabled`](ToolbarItemBase.md#disabled)

***

### disabledReason?

> `optional` **disabledReason?**: `string`

The tooltip while disabled: why, and what makes it work.

#### Inherited from

[`ToolbarItemBase`](ToolbarItemBase.md).[`disabledReason`](ToolbarItemBase.md#disabledreason)

***

### disabledWhen?

> `optional` **disabledWhen?**: `string`

A command name: the item is disabled while that command's `value` is
truthy. A bound command reporting `isEnabled() === false` does the same.

#### Inherited from

[`ToolbarItemBase`](ToolbarItemBase.md).[`disabledWhen`](ToolbarItemBase.md#disabledwhen)

***

### hidden?

> `optional` **hidden?**: `boolean`

Not drawn. In an override, removes the item without rewriting the list. Default `false`.

#### Inherited from

[`ToolbarItemBase`](ToolbarItemBase.md).[`hidden`](ToolbarItemBase.md#hidden)

***

### hiddenWhen?

> `optional` **hiddenWhen?**: `string`

A command name: the item is hidden while that command's `value` is truthy.

#### Inherited from

[`ToolbarItemBase`](ToolbarItemBase.md).[`hiddenWhen`](ToolbarItemBase.md#hiddenwhen)

***

### icon?

> `optional` **icon?**: `string`

Icon name while inactive (and while active, unless [activeIcon](#activeicon) is set).

***

### key?

> `optional` **key?**: `string`

Stable key within the panel, and the key items merge by: an override with
the same key changes only the fields it names. Defaults to the item's index.

#### Inherited from

[`ToolbarItemBase`](ToolbarItemBase.md).[`key`](ToolbarItemBase.md#key)

***

### label

> **label**: `string`

Tooltip + label while inactive.

***

### modes?

> `optional` **modes?**: `string`[]

The app modes the item shows in (the `app.mode` command's value). Default:
every mode. A board with no modes shows it.

#### Inherited from

[`ToolbarItemBase`](ToolbarItemBase.md).[`modes`](ToolbarItemBase.md#modes)

***

### shortcut?

> `optional` **shortcut?**: `string` \| `false`

The keyboard shortcut shown with the item (e.g. `'⇧1'`, `'mod+z'`).
`false` removes the one the catalog gives it.

#### Inherited from

[`ToolbarItemBase`](ToolbarItemBase.md).[`shortcut`](ToolbarItemBase.md#shortcut)

***

### type

> **type**: `"toggle"`

***

### when?

> `optional` **when?**: `string`

A command name: the item is drawn only while that command's `value` is truthy.

#### Inherited from

[`ToolbarItemBase`](ToolbarItemBase.md).[`when`](ToolbarItemBase.md#when)
