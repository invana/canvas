# Interface: ToolbarDividerControl

A visual group separator. Compiles to a design-kit `Separator` on the cross axis.

## Extends

- `ToolbarControlBase`

## Properties

### disabledReason?

> `optional` **disabledReason?**: `string`

The tooltip while disabled: why, and what makes it work. A disabled button,
toggle or link stays focusable so this can be read.

#### Inherited from

`ToolbarControlBase.disabledReason`

***

### key?

> `optional` **key?**: `string`

Stable React key for the rendered control. Builder hooks set semantic keys
(e.g. `'undo'`, `'lock'`) so reorders/conditionals stay stable; the renderer
falls back to `` `${type}-${index}` `` when omitted.

#### Inherited from

`ToolbarControlBase.key`

***

### shortcut?

> `optional` **shortcut?**: `string`

The keyboard shortcut shown in the tooltip (e.g. `'⇧1'`).

#### Inherited from

`ToolbarControlBase.shortcut`

***

### type

> **type**: `"divider"`
