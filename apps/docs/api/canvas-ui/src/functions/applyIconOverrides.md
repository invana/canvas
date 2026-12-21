# Function: applyIconOverrides()

> **applyIconOverrides**(`items`, `icons?`): [`ToolbarControl`](../type-aliases/ToolbarControl.md)[]

Swap the `icon` of `button` / `toggle` items whose [ToolbarControlBase.key](../interfaces/ToolbarButtonControl.md#key)
matches a key in `icons`. Partial — unlisted items keep their baked icon. This
is how the turnkey `*Toolbar` components honour their optional `icons` prop
without the item producers ever taking icons: build items (with baked defaults),
then `applyIconOverrides(items, props.icons)` before rendering.

Note: only the primary `icon` is overridden (not a toggle's `activeIcon`, nor a
`select`'s per-option `icons`).

## Parameters

### items

[`ToolbarControl`](../type-aliases/ToolbarControl.md)[]

### icons?

`Partial`\<`Record`\<`string`, [`ToolbarIcon`](../type-aliases/ToolbarIcon.md)\>\>

## Returns

[`ToolbarControl`](../type-aliases/ToolbarControl.md)[]
