# Interface: LayoutPresetExpansion

[expandLayoutPreset](../functions/expandLayoutPreset.md)'s result: the slices one switch writes, and how its run starts.

## Properties

### edge?

> `readonly` `optional` **edge?**: [`LayoutPresetEdge`](LayoutPresetEdge.md)

***

### edgeOptionKeys

> `readonly` **edgeOptionKeys**: readonly `string`[]

The `pathStyleOpts` keys any preset sets — replaced on every switch, the unset ones removed.

***

### layout

> `readonly` **layout**: `Record`\<`string`, `unknown`\>

Every option key the layout's presets set — the unset ones as `undefined`.

***

### layoutId

> `readonly` **layoutId**: `string`

***

### overrides

> `readonly` **overrides**: `Record`\<`string`, `string`\>

The overrides that differ from the preset's defaults and name a value it offers.

***

### run

> `readonly` **run**: [`LayoutRunOptions`](../../../canvas/src/interfaces/LayoutRunOptions.md)
