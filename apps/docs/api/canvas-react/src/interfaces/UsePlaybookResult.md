# Interface: UsePlaybookResult

What [usePlaybook](../functions/usePlaybook.md) returns — a render-time snapshot plus the moves.

## Properties

### canNext

> **canNext**: `boolean`

Whether there is a step after [current](#current).

***

### canPrevious

> **canPrevious**: `boolean`

Whether there is a step to go back from.

***

### current

> **current**: [`StepSpec`](../../../canvas/src/interfaces/StepSpec.md)\<[`CanvasConfig`](CanvasConfig.md)\>

The step the canvas is at, or `undefined` before the first.

***

### goTo

> **goTo**: (`stepId`) => `Promise`\<`void`\>

Move to a step by id (`playbook.goTo`).

#### Parameters

##### stepId

`string`

#### Returns

`Promise`\<`void`\>

***

### index

> **index**: `number`

Index of [current](#current); `-1` before the first.

***

### next

> **next**: () => `Promise`\<`void`\>

Play the next step (`playbook.next`).

#### Returns

`Promise`\<`void`\>

***

### playbook

> **playbook**: [`Playbook`](../../../canvas/src/interfaces/Playbook.md)\<[`CanvasConfig`](CanvasConfig.md)\>

The live `canvas.playbook` (for `toJSON`, `load`, `subscribe`).

***

### previous

> **previous**: () => `Promise`\<`void`\>

Revert the current step (`playbook.previous`).

#### Returns

`Promise`\<`void`\>

***

### steps

> **steps**: readonly [`StepSpec`](../../../canvas/src/interfaces/StepSpec.md)\<[`CanvasConfig`](CanvasConfig.md)\>[]

The steps, in order.

***

### title

> **title**: `string`

The script's title.
