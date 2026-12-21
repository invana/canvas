# Function: defineToolbarItems()

> **defineToolbarItems**(`items`): readonly [`ToolbarItemSpec`](../../../canvas/src/type-aliases/ToolbarItemSpec.md)[]

Identity helper for authoring control specs in code — `defineToolbarItems([…])`
gives the `command` fields name completion (engine + graph commands) without
narrowing what's accepted. Returns the items unchanged, typed as the
persisted `ToolbarItemSpec[]`.

## Parameters

### items

readonly [`AuthoredToolbarItemSpec`](../type-aliases/AuthoredToolbarItemSpec.md)[]

## Returns

readonly [`ToolbarItemSpec`](../../../canvas/src/type-aliases/ToolbarItemSpec.md)[]
