# Function: mergeItems()

## Call Signature

> **mergeItems**(`defaults`, `overrides`, `resolve`): [`ToolbarItemSpec`](../type-aliases/ToolbarItemSpec.md)[]

Merge `overrides` into `defaults` by key. With `resolve`, every string and
typeless patch becomes a full item and one the catalog lacks is dropped;
without it they stay as written, for a later merge or the renderer to
resolve.

### Parameters

#### defaults

readonly [`ToolbarItemEntry`](../type-aliases/ToolbarItemEntry.md)[]

#### overrides

readonly [`ToolbarItemEntry`](../type-aliases/ToolbarItemEntry.md)[]

#### resolve

[`ToolbarItemResolver`](../type-aliases/ToolbarItemResolver.md)

### Returns

[`ToolbarItemSpec`](../type-aliases/ToolbarItemSpec.md)[]

## Call Signature

> **mergeItems**(`defaults`, `overrides`, `resolve?`): [`ToolbarItemEntry`](../type-aliases/ToolbarItemEntry.md)[]

Merge `overrides` into `defaults` by key. With `resolve`, every string and
typeless patch becomes a full item and one the catalog lacks is dropped;
without it they stay as written, for a later merge or the renderer to
resolve.

### Parameters

#### defaults

readonly [`ToolbarItemEntry`](../type-aliases/ToolbarItemEntry.md)[]

#### overrides

readonly [`ToolbarItemEntry`](../type-aliases/ToolbarItemEntry.md)[]

#### resolve?

[`ToolbarItemResolver`](../type-aliases/ToolbarItemResolver.md)

### Returns

[`ToolbarItemEntry`](../type-aliases/ToolbarItemEntry.md)[]
