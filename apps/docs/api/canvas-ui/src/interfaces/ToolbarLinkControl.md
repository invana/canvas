# Interface: ToolbarLinkControl

A link drawn as a toolbar button. `target: '_blank'` marks it external: a
small arrow beside its face, and "opens in a new tab" in its name.

## Extends

- `ToolbarControlBase`

## Properties

### disabled?

> `optional` **disabled?**: `boolean`

Mutes the link and drops its `href`; it stays focusable. Default `false`.

***

### disabledReason?

> `optional` **disabledReason?**: `string`

The tooltip while disabled: why, and what makes it work. A disabled button,
toggle or link stays focusable so this can be read.

#### Inherited from

`ToolbarControlBase.disabledReason`

***

### href

> **href**: `string`

The URL it opens.

***

### icon

> **icon**: [`ToolbarIcon`](../type-aliases/ToolbarIcon.md)

***

### key?

> `optional` **key?**: `string`

Stable React key for the rendered control. Builder hooks set semantic keys
(e.g. `'undo'`, `'lock'`) so reorders/conditionals stay stable; the renderer
falls back to `` `${type}-${index}` `` when omitted.

#### Inherited from

`ToolbarControlBase.key`

***

### label

> **label**: `string`

Tooltip + accessible label.

***

### shortcut?

> `optional` **shortcut?**: `string`

The keyboard shortcut shown in the tooltip (e.g. `'⇧1'`).

#### Inherited from

`ToolbarControlBase.shortcut`

***

### target?

> `optional` **target?**: `"_self"` \| `"_blank"`

Where it opens. Default `'_self'`.

***

### text?

> `optional` **text?**: `string`

Optional visible text beside the icon.

***

### tooltipSide?

> `optional` **tooltipSide?**: [`TooltipSide`](../type-aliases/TooltipSide.md)

***

### type

> **type**: `"link"`
