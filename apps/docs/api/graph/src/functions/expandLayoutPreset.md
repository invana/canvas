# Function: expandLayoutPreset()

> **expandLayoutPreset**(`presets`, `id`, `overrides?`): [`LayoutPresetExpansion`](../interfaces/LayoutPresetExpansion.md)

Expand preset `id` with `overrides` into the slices one switch writes. An
override for an option the preset doesn't have, or a value it doesn't offer,
is dropped. `null` when `presets` has no such id.

## Parameters

### presets

readonly [`LayoutPresetSpec`](../interfaces/LayoutPresetSpec.md)[]

### id

`string`

### overrides?

`Readonly`\<`Record`\<`string`, `string`\>\> = `{}`

## Returns

[`LayoutPresetExpansion`](../interfaces/LayoutPresetExpansion.md)
