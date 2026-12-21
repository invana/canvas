# Function: useCommandMenuItems()

> **useCommandMenuItems**(`refs`, `canvas?`, `opts?`): `MenuItem`[]

[commandMenuItems](commandMenuItems.md) kept **live**: labels, disabled and checked states
follow the commands (`useCommandStates`), so a mounted dropdown re-renders
when, say, the selection empties or the clipboard fills.

## Parameters

### refs

readonly [`CommandMenuRef`](../interfaces/CommandMenuRef.md)[]

### canvas?

`Canvas`

### opts?

[`CommandMenuItemsOptions`](../interfaces/CommandMenuItemsOptions.md) = `{}`

## Returns

`MenuItem`[]
