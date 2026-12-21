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

> **entries**(): readonly [`LogEntry`](LogEntry.md)[]

#### Returns

readonly [`LogEntry`](LogEntry.md)[]
