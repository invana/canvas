# Class: PlaybookStepError

Thrown by `next` / `goTo` when a step fails [PlaybookEnv.validate](../interfaces/PlaybookEnv.md#validate). Nothing was written.

## Extends

- `Error`

## Constructors

### Constructor

> **new PlaybookStepError**(`stepId`, `problems`): `PlaybookStepError`

#### Parameters

##### stepId

`string`

The step that failed.

##### problems

readonly `string`[]

Every problem found.

#### Returns

`PlaybookStepError`

#### Overrides

`Error.constructor`

## Properties

### problems

> `readonly` **problems**: readonly `string`[]

Every problem found.

***

### stepId

> `readonly` **stepId**: `string`

The step that failed.
