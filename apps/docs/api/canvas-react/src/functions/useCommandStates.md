# Function: useCommandStates()

> **useCommandStates**(`refs`, `canvas?`): `object`

Live [CommandState](../interfaces/CommandState.md) for each ref, plus a `run` dispatcher — what a
toolbar renderer needs to draw command buttons and toggles.

Re-evaluates on view-store changes and on `commands.subscribe` — command
(un)registration and `invalidate()`, which the engine fires for everything
else a command reads (registries, layer visibility, the undo stacks, edge
defaults on a `GraphCanvas`). **Re-renders only when a
state actually changes**: the snapshot is the states serialised to a string,
so pointer-rate view writes (hover, camera) that change nothing here cost one
comparison.

## Parameters

### refs

readonly [`CommandRef`](../interfaces/CommandRef.md)[]

### canvas?

`Canvas`

## Returns

`object`

### run

> **run**: (`command`, `args?`) => `boolean`

#### Parameters

##### command

`string`

##### args?

`unknown`

#### Returns

`boolean`

### states

> **states**: [`CommandState`](../interfaces/CommandState.md)[]
