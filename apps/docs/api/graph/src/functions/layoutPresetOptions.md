# Function: layoutPresetOptions()

> **layoutPresetOptions**(`canvas`, `presets`): [`CommandOption`](../../../canvas/src/interfaces/CommandOption.md)[]

The preset picker's options: one per preset, disabled — with the reason as
its `description` — when its layout isn't registered, or the layout's target
layer has more nodes than the preset's `maxNodes`.

## Parameters

### canvas

`Canvas`

### presets

readonly [`LayoutPresetSpec`](../interfaces/LayoutPresetSpec.md)[]

## Returns

[`CommandOption`](../../../canvas/src/interfaces/CommandOption.md)[]
