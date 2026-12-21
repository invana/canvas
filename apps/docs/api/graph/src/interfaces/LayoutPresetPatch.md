# Interface: LayoutPresetPatch

What one option value sets.

## Properties

### edge?

> `readonly` `optional` **edge?**: [`LayoutPresetEdge`](LayoutPresetEdge.md) \| `Readonly`\<`Partial`\<`Record`\<[`LayoutPresetDirection`](../type-aliases/LayoutPresetDirection.md), [`LayoutPresetEdge`](LayoutPresetEdge.md)\>\>\>

The layer's edge shape: one value, or one per resolved layout `direction`
(a direction missing from the map falls back to `DOWN`'s).

***

### layout?

> `readonly` `optional` **layout?**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Options merged onto the preset's layout (deep, as `Canvas.update` merges them).
