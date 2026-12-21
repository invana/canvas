# Interface: Playbook\<S\>

`canvas.playbook` — a list of [StepSpec](StepSpec.md)s and a position. `addStep` only
appends; moving to a step plays it (or replays / reverts its recorded entries).

## Type Parameters

### S

`S` = `Record`\<`string`, `unknown`\>

## Properties

### current

> `readonly` **current**: [`StepSpec`](StepSpec.md)\<`S`\>

The step the canvas is at, or `undefined` before the first.

***

### index

> `readonly` **index**: `number`

Index of [current](#current) in [steps](#steps); `-1` before the first.

***

### steps

> `readonly` **steps**: readonly [`StepSpec`](StepSpec.md)\<`S`\>[]

***

### title

> `readonly` **title**: `string`

The script's title (from [load](#load), else `'Playbook'`).

## Methods

### addStep()

> **addStep**(`spec`): `string`

Append to the list; the canvas does not change. Returns the step id.
Throws on a duplicate id.

A step returned by `history.sinceLastStep` is **adopted** instead when its
entries are still the newest and the playbook is at its last step: the
work is already on the canvas, so its entries are tagged with the step's
id, the step counts as played, and the position moves to it — `previous`
reverts that work like any played step.

#### Parameters

##### spec

[`StepSpec`](StepSpec.md)\<`S`\>

#### Returns

`string`

***

### goTo()

> **goTo**(`stepId`): `Promise`\<`void`\>

Move to `stepId`, playing / reverting every step in between.

#### Parameters

##### stepId

`string`

#### Returns

`Promise`\<`void`\>

***

### load()

> **load**(`doc`): `Promise`\<`void`\>

Replace the list; the canvas does not change.

#### Parameters

##### doc

[`PlaybookSpec`](PlaybookSpec.md)\<`S`\>

#### Returns

`Promise`\<`void`\>

***

### next()

> **next**(): `Promise`\<`void`\>

Play the next step — or replay it, when it was played and then stepped
back over. Rejects (writing nothing) when the step fails validation.
Resolves once its `do` verbs finished and the canvas settled.

#### Returns

`Promise`\<`void`\>

***

### previous()

> **previous**(): `Promise`\<`void`\>

Revert the current step's recorded entries and move back one.

#### Returns

`Promise`\<`void`\>

***

### subscribe()

> **subscribe**(`listener`): () => `void`

Hear every change to the list or the position. Returns the unsubscribe.

#### Parameters

##### listener

() => `void`

#### Returns

() => `void`

***

### toJSON()

> **toJSON**(): [`PlaybookSpec`](PlaybookSpec.md)\<`S`\>

#### Returns

[`PlaybookSpec`](PlaybookSpec.md)\<`S`\>
