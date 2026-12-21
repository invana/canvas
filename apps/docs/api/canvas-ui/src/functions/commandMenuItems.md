# Function: commandMenuItems()

> **commandMenuItems**(`canvas`, `refs`, `opts?`): `MenuItem`[]

`MenuItem`s for `refs`, read from `canvas`'s commands **now** — for menus
built when they open (the `Graph*ContextMenu` `items` builders). Mix them with
closure items freely. For a menu that stays mounted, use [useCommandMenuItems](useCommandMenuItems.md).

## Parameters

### canvas

`Canvas`

### refs

readonly [`CommandMenuRef`](../interfaces/CommandMenuRef.md)[]

### opts?

[`CommandMenuItemsOptions`](../interfaces/CommandMenuItemsOptions.md) = `{}`

## Returns

`MenuItem`[]

## Example

```tsx
<GraphNodeContextMenu items={({ canvas }) => [
  ...commandMenuItems(canvas, [{ command: 'clipboard.cut', icon: 'scissors' }, { command: 'clipboard.copy', icon: 'copy' }]),
  { id: 'inspect', label: 'Inspect', onClick: … },
]} />
```
