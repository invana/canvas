# Interface: BoardStepsSource

What `boardSteps` reads: `canvas.history` or an operation log.

## Methods

### canTakeBack()

> **canTakeBack**(`entryId`): `boolean`

#### Parameters

##### entryId

`string`

#### Returns

`boolean`

***

### entries()

> **entries**(): readonly [`LogEntry`](../../../canvas/src/interfaces/LogEntry.md)[]

#### Returns

readonly [`LogEntry`](../../../canvas/src/interfaces/LogEntry.md)[]
