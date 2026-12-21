# Interface: StepSpec\<S\>

One playbook step — what should happen, as plain JSON. Ids and values only;
no functions, no rules. The Invana engine answers prompts in this format.

## Type Parameters

### S

`S` = `Record`\<`string`, `unknown`\>

The settings patch shape — `CanvasConfig` in `@invana/canvas`.

## Properties

### actor?

> `optional` **actor?**: `string`

Who the resulting history entry is attributed to.

***

### data?

> `optional` **data?**: [`Delta`](Delta.md)\<[`DeltaRecord`](../type-aliases/DeltaRecord.md), [`DeltaRecord`](../type-aliases/DeltaRecord.md)\>

Exactly `applyDelta`'s argument, with the source's records as plain JSON.

***

### do?

> `optional` **do?**: `object`[]

Rare verbs that leave no state (export, redraw), run after the rest.

#### args?

> `optional` **args?**: `Record`\<`string`, `unknown`\>

#### command

> **command**: `string`

***

### id

> **id**: `string`

***

### meta?

> `optional` **meta?**: `unknown`

The engine's own data; never read by the canvas.

***

### narration?

> `optional` **narration?**: `string`

Presenter text.

***

### settings?

> `optional` **settings?**: `S`

Exactly `canvas.update`'s argument.

***

### source?

> `optional` **source?**: `string`

Data source id; defaults to the playbook's.

***

### title

> **title**: `string`

***

### view?

> `optional` **view?**: `object`

#### camera?

> `optional` **camera?**: [`CameraIntent`](../type-aliases/CameraIntent.md)

#### focus?

> `optional` **focus?**: `object`

Highlighted ids, the rest optionally dimmed; `null` clears.

##### focus.dim?

> `optional` **dim?**: `boolean`

##### focus.ids

> **ids**: `string`[]

#### inspect?

> `optional` **inspect?**: `string`

The node whose properties are open; `null` closes.

#### select?

> `optional` **select?**: `string`[]

Selected ids; `[]` clears.
