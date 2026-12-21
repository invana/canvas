# Interface: ToolbarToggleControl

A two-state toggle (lock view, grid, theme, modeller tool, …). Rendered as a
ghost `Button` with the design-kit nav-item active treatment; the icon and
label flip with [ToolbarToggleControl.active](#active).

## Extends

- `ToolbarControlBase`

## Properties

### active

> **active**: `boolean`

***

### activeIcon?

> `optional` **activeIcon?**: [`ToolbarIcon`](../type-aliases/ToolbarIcon.md)

Icon shown while active. Defaults to `icon` — active styling alone signals state.

***

### activeLabel?

> `optional` **activeLabel?**: `string`

Tooltip + label in the active state. Defaults to `label`.

***

### badge?

> `optional` **badge?**: `string`

A count drawn on the icon's corner (the unsaved changes); nothing when absent.

***

### disabled?

> `optional` **disabled?**: `boolean`

Mutes the button and blocks the toggle; it stays focusable. Default `false`.

***

### disabledReason?

> `optional` **disabledReason?**: `string`

The tooltip while disabled: why, and what makes it work. A disabled button,
toggle or link stays focusable so this can be read.

#### Inherited from

`ToolbarControlBase.disabledReason`

***

### icon

> **icon**: [`ToolbarIcon`](../type-aliases/ToolbarIcon.md)

Icon shown while inactive (and while active, unless `activeIcon` is set).

***

### iconClass?

> `optional` **iconClass?**: `string`

Optional className applied to the rendered icon (sizing / colour / state tint).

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

Tooltip + label in the inactive state.

***

### onToggle

> **onToggle**: () => `void`

#### Returns

`void`

***

### shortcut?

> `optional` **shortcut?**: `string`

The keyboard shortcut shown in the tooltip (e.g. `'⇧1'`).

#### Inherited from

`ToolbarControlBase.shortcut`

***

### text?

> `optional` **text?**: `string`

Optional visible text beside the icon; the toolbar's `display` may set it.

***

### tooltipSide?

> `optional` **tooltipSide?**: [`TooltipSide`](../type-aliases/TooltipSide.md)

***

### type

> **type**: `"toggle"`
