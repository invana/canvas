# Interface: HistoryView

`canvas.history` — the record. Undo / redo as before, plus who-did-what reads.
Nobody writes to it: entries come from the canvas's own writes.

## Methods

### atLatest()

> **atLatest**(): `boolean`

True when no recorded entry is waiting to be redone.

#### Returns

`boolean`

***

### canRedo()

> **canRedo**(): `boolean`

#### Returns

`boolean`

***

### canTakeBack()

> **canTakeBack**(`entryId`): `boolean`

Whether [takeBack](#takeback) would take this entry back.

#### Parameters

##### entryId

`string`

#### Returns

`boolean`

***

### canUndo()

> **canUndo**(): `boolean`

#### Returns

`boolean`

***

### clear()

> **clear**(): `void`

Drop every entry.

#### Returns

`void`

***

### dispose()

> **dispose**(): `void`

Stop recording and release subscriptions.

#### Returns

`void`

***

### entries()

> **entries**(`filter?`): readonly [`LogEntry`](LogEntry.md)[]

The applied entries, oldest first, optionally filtered by actor / step.

#### Parameters

##### filter?

[`LogEntryFilter`](LogEntryFilter.md)

#### Returns

readonly [`LogEntry`](LogEntry.md)[]

***

### entryData()

> **entryData**(`entry`): readonly `object`[]

What one entry did to the data, **per source**: each data part's ops as
that source's net [Delta](Delta.md) (its [DataOpAdapter.toDelta](DataOpAdapter.md#todelta)). A
source without `toDelta`, or whose ops net to nothing, is left out; an
entry holding only view parts returns `[]`. For display (a history
panel's "+3 nodes · −1 edge"); reading it changes nothing.

#### Parameters

##### entry

[`LogEntry`](LogEntry.md)

#### Returns

readonly `object`[]

***

### group()

> **group**\<`T`\>(`meta`, `fn`): `T`

Run `fn`; everything it records becomes one entry, titled — how a command
names what a person did ("Hid Dubai") when its writes carry no title of
their own. See [OperationLog.group](OperationLog.md#group).

#### Type Parameters

##### T

`T`

#### Parameters

##### meta

[`LogGroupMeta`](LogGroupMeta.md)

##### fn

() => `T`

#### Returns

`T`

***

### onEntry()

> **onEntry**(`listener`): () => `void`

Hear every new entry (e.g. to send a user's changes back to the engine).

#### Parameters

##### listener

(`entry`) => `void`

#### Returns

() => `void`

***

### peekRedo()

> **peekRedo**(): [`LogStepInfo`](LogStepInfo.md)

The entry [redo](#redo) would re-apply, or `undefined`.

#### Returns

[`LogStepInfo`](LogStepInfo.md)

***

### peekUndo()

> **peekUndo**(): [`LogStepInfo`](LogStepInfo.md)

The entry [undo](#undo) would revert, or `undefined`.

#### Returns

[`LogStepInfo`](LogStepInfo.md)

***

### redo()

> **redo**(): `void`

#### Returns

`void`

***

### sinceLastStep()

> **sinceLastStep**\<`S`\>(`title`): [`StepSpec`](StepSpec.md)\<`S`\>

The work done since the last playbook step, **as a step** (RFC F14, D-13):
every applied entry after the newest one carrying a `stepId` (or from the
start), summarised —

- `data`: the net delta per source (an add then a remove cancels);
- `settings`: the definition values those entries changed, as a
  `canvas.update` patch holding their current values;
- `view`: the current selection / focus / inspect / camera intent, for
  the slices those entries changed.

Pass the returned object to `playbook.addStep` to make the work a step:
it **adopts** the recorded entries rather than playing them again (only
while they are still the newest; otherwise, or for a copy of the object,
it is added as an ordinary step). Returns a step with no fields besides
`id` / `title` when nothing was done. Reading it changes nothing.

#### Type Parameters

##### S

`S` = `Record`\<`string`, `unknown`\>

The settings patch shape — `CanvasConfig` on a `Canvas`.

#### Parameters

##### title

`string`

#### Returns

[`StepSpec`](StepSpec.md)\<`S`\>

***

### subscribe()

> **subscribe**(`listener`): () => `void`

Hear every change (record / undo / redo / clear). Returns the unsubscribe.

#### Parameters

##### listener

() => `void`

#### Returns

() => `void`

***

### takeBack()

> **takeBack**(`entryId`, `opts?`): `boolean`

Take back one applied entry on its own, as a new entry — see [OperationLog.takeBack](OperationLog.md#takeback).

#### Parameters

##### entryId

`string`

##### opts?

###### actor?

`string`

#### Returns

`boolean`

***

### undo()

> **undo**(): `void`

#### Returns

`void`
