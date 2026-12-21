# Interface: ToolbarButtonControl

A plain action button. Rendered as a design-kit ghost `Button`.

## Extends

- `ToolbarControlBase`

## Properties

### disabled?

> `optional` **disabled?**: `boolean`

Mutes the button and blocks the click; it stays focusable. Default `false`.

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

Icon component (icon-agnostic — e.g. a `lucide-react` glyph).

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

Tooltip content + accessible label.

***

### onClick

> **onClick**: () => `void`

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

Optional visible text shown next to the icon. When set, the button renders
as a labelled `'sm'` button (not icon-only) — e.g. the selection-aware
clear's "Selection" affordance.

***

### tooltipSide?

> `optional` **tooltipSide?**: [`TooltipSide`](../type-aliases/TooltipSide.md)

Tooltip-side override; otherwise the renderer's `tooltipSide` applies.

***

### type

> **type**: `"button"`
