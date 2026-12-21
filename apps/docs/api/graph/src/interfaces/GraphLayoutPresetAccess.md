# Interface: GraphLayoutPresetAccess

How the preset commands reach their canvas's presets — `GraphCanvas`.

## Methods

### applyLayoutPreset()

> **applyLayoutPreset**(`id`, `overrides?`): `void`

#### Parameters

##### id

`string`

##### overrides?

`Readonly`\<`Record`\<`string`, `string`\>\>

#### Returns

`void`

***

### layoutPresets()

> **layoutPresets**(): readonly [`LayoutPresetSpec`](LayoutPresetSpec.md)[]

#### Returns

readonly [`LayoutPresetSpec`](LayoutPresetSpec.md)[]

***

### runLayoutPreset()

> **runLayoutPreset**(): `Promise`\<`void`\>

#### Returns

`Promise`\<`void`\>
