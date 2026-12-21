# Interface: ToolbarCommandItemSpec

A button that runs a named command on click. Disabled while the command is
missing or reports `isEnabled() === false`.

Unlike a [ToolbarToggleItemSpec](ToolbarToggleItemSpec.md) it never shows a pressed state, but it
may still **swap its face** while the command's `isActive(args)` is true — the
`active*` fields below. That's a Run button that turns into Stop while a
layout runs (`layout.toggle`), or an Erase button that reads "Selection"
while something is selected (`graph.erase`).

## Extends

- [`ToolbarItemBase`](ToolbarItemBase.md)

## Properties

### activeIcon?

> `optional` **activeIcon?**: `string`

Icon name while the command is active. Defaults to [icon](#icon).

***

### activeLabel?

> `optional` **activeLabel?**: `string`

Tooltip + label while the command is active. Defaults to [label](#label).

***

### activeText?

> `optional` **activeText?**: `string`

Visible text while the command is active. Defaults to [text](#text).

***

### after?

> `optional` **after?**: `string`

Place a new or moved item just after the item with this key. Default: the end.

#### Inherited from

[`ToolbarItemBase`](ToolbarItemBase.md).[`after`](ToolbarItemBase.md#after)

***

### args?

> `optional` **args?**: `unknown`

Arguments passed to the command's `run` / `isEnabled`. Must be JSON.

***

### before?

> `optional` **before?**: `string`

Place a new or moved item just before the item with this key. Default: the end.

#### Inherited from

[`ToolbarItemBase`](ToolbarItemBase.md).[`before`](ToolbarItemBase.md#before)

***

### command

> **command**: `string`

Command name in the canvas's `CommandRegistry`, e.g. `'camera.fit'`.

***

### density?

> `optional` **density?**: [`CanvasDensity`](../type-aliases/CanvasDensity.md)

The lowest board density the item shows in. Default `'on'`.

#### Inherited from

[`ToolbarItemBase`](ToolbarItemBase.md).[`density`](ToolbarItemBase.md#density)

***

### destructive?

> `optional` **destructive?**: `boolean`

In a menu: removes or deletes something, drawn in the destructive colour. Default `false`.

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

Icon name, resolved by the UI kit's icon registry (e.g. `'maximize'`).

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

Tooltip + accessible label.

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

### text?

> `optional` **text?**: `string`

Optional visible text beside the icon.

***

### type

> **type**: `"command"`

***

### when?

> `optional` **when?**: `string`

A command name: the item is drawn only while that command's `value` is truthy.

#### Inherited from

[`ToolbarItemBase`](ToolbarItemBase.md).[`when`](ToolbarItemBase.md#when)
