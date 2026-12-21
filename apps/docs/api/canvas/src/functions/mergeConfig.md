# Function: mergeConfig()

> **mergeConfig**(`base`, `patch`, `resolve`): [`CanvasConfig`](../interfaces/CanvasConfig.md)

Merge an override over a base config — where an app's defaults meet a host's
overrides. Everything merges as [deepMerge](deepMerge.md) does, except each toolbar's
`items`, which merge **by key** (`mergeItems`): an override changes one item
without copying the list, `hidden: true` removes it, a string is the catalog
item of that name. `resolve` is the item catalog; the result holds full items
only, ready for `Canvas.update`. A `null` toolbar stays `null` (removes it).

## Parameters

### base

[`CanvasConfig`](../interfaces/CanvasConfig.md)

### patch

[`CanvasConfigOverride`](../type-aliases/CanvasConfigOverride.md)

### resolve

[`ToolbarItemResolver`](../type-aliases/ToolbarItemResolver.md)

## Returns

[`CanvasConfig`](../interfaces/CanvasConfig.md)
