# Variable: INPUT\_TOOLBAR\_ITEMS

> `const` **INPUT\_TOOLBAR\_ITEMS**: readonly [`ToolbarItemSpec`](../../../canvas/src/type-aliases/ToolbarItemSpec.md)[]

Turn each camera gesture on / off through `behaviour.toggle`: drag-pan
(`pan`), wheel zoom (`zoom`) and keyboard camera (`keyboard-camera`) — the
canvas-react wrappers' default ids. A behaviour that isn't registered renders
disabled; for other ids, override the item's `args` by key.
