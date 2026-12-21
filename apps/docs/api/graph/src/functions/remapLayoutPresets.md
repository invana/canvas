# Function: remapLayoutPresets()

> **remapLayoutPresets**(`presets`, `ids`): [`LayoutPresetSpec`](../interfaces/LayoutPresetSpec.md)[]

`presets` with each `layoutId` replaced as `ids` maps it — for a host whose
layouts are registered under other ids (`{ network: 'graph-force' }`).

## Parameters

### presets

readonly [`LayoutPresetSpec`](../interfaces/LayoutPresetSpec.md)[]

### ids

`Readonly`\<`Record`\<`string`, `string`\>\>

## Returns

[`LayoutPresetSpec`](../interfaces/LayoutPresetSpec.md)[]
