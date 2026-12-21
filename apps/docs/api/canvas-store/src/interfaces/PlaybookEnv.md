# Interface: PlaybookEnv\<S\>

What a playbook needs from its canvas — the ordinary canvas methods a step
is played with. The engine (`@invana/canvas`) supplies it; tests supply a
double. Kept here so the playbook's logic is testable without a renderer.

## Type Parameters

### S

`S` = `Record`\<`string`, `unknown`\>

The settings patch shape (`CanvasConfig` in `@invana/canvas`).

## Methods

### actor()

> **actor**(): `string`

The canvas's session actor — a step with no `actor` is attributed to it.

#### Returns

`string`

***

### apply()

> **apply**(`step`, `source`): `void`

Write the step's state **synchronously** — `data` through the source's
`applyDelta`, `settings` through `canvas.update`, `view` through the store
actions. Runs inside one log group, so everything it records becomes one
entry tagged with the step.

#### Parameters

##### step

[`StepSpec`](../../../canvas/src/interfaces/StepSpec.md)\<`S`\>

##### source

`string`

#### Returns

`void`

***

### runCommand()

> **runCommand**(`name`, `args`): `Promise`\<`boolean`\>

Run a command and wait for its work (`commands.runAsync`). Resolves `false` when it can't run.

#### Parameters

##### name

`string`

##### args

`Record`\<`string`, `unknown`\>

#### Returns

`Promise`\<`boolean`\>

***

### validate()

> **validate**(`step`, `source`): `string`[]

Check a step before anything is written. Returns the problems found (an
unknown command, a view id no source holds, settings that aren't JSON…);
empty means the step may play. `source` is the step's resolved source id.

#### Parameters

##### step

[`StepSpec`](../../../canvas/src/interfaces/StepSpec.md)\<`S`\>

##### source

`string`

#### Returns

`string`[]

***

### whenSettled()

> **whenSettled**(): `Promise`\<`void`\>

Resolve once the canvas has settled (no layout, transition or camera glide).

#### Returns

`Promise`\<`void`\>
