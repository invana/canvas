# Interface: OperationLog

The one operation log behind `canvas.history`. **Written only by the canvas**
— the view store's change stream and each data source's recorded writes; a
consumer reads it through [HistoryView](HistoryView.md).

Undo is linear across actors (D-10): it takes back the newest undoable entry,
whoever made it. Entries with no undoable part (a selection change) are kept
in the record but stepped over. A change after an undo keeps the undone
entries as a side branch rather than discarding them.

## Properties

### replaying

> `readonly` **replaying**: `boolean`

Whether the log is applying entries (undo / redo / revertTo / replayTo) right now.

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

Drop every entry and branch. Runs when a new canvas state loads.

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

The applied entries, oldest first, optionally filtered.

#### Parameters

##### filter?

[`LogEntryFilter`](LogEntryFilter.md)

#### Returns

readonly [`LogEntry`](LogEntry.md)[]

***

### group()

> **group**\<`T`\>(`meta`, `fn`): `T`

Run `fn`; everything recorded meanwhile becomes one entry. Nested groups
merge. **All or nothing:** if `fn` throws, what it recorded is reverted,
no entry is kept, and the error is rethrown.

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

Hear every new entry. Returns the unsubscribe.

#### Parameters

##### listener

(`entry`) => `void`

#### Returns

() => `void`

***

### peekRedo()

> **peekRedo**(): [`LogStepInfo`](LogStepInfo.md)

#### Returns

[`LogStepInfo`](LogStepInfo.md)

***

### peekUndo()

> **peekUndo**(): [`LogStepInfo`](LogStepInfo.md)

#### Returns

[`LogStepInfo`](LogStepInfo.md)

***

### recordData()

> **recordData**(`sourceId`, `ops`, `actor?`, `opts?`): `void`

Record already-applied data ops as one part. Outside a [group](#group) it is
its own entry; inside, it joins the open one. Dropped while the log is
replaying. With `opts.coalesce` (outside a group) the ops merge into the
actor's open streamed entry — see [DeltaOptions.coalesce](DeltaOptions.md#coalesce).

#### Parameters

##### sourceId

`string`

##### ops

readonly `unknown`[]

##### actor?

`string`

##### opts?

###### coalesce?

`boolean`

#### Returns

`void`

***

### redo()

> **redo**(): `void`

#### Returns

`void`

***

### registerSource()

> **registerSource**(`adapter`): () => `void`

Register a data source for replay. Returns the unregister.

#### Parameters

##### adapter

[`DataOpAdapter`](DataOpAdapter.md)

#### Returns

() => `void`

***

### replayTo()

> **replayTo**(`entryId`): `void`

Re-apply recorded entries up to and including `entryId`, every part included.

#### Parameters

##### entryId

`string`

#### Returns

`void`

***

### revertTo()

> **revertTo**(`entryId`): `void`

Revert every applied entry after `entryId` (`null` = back to the start), every part included.

#### Parameters

##### entryId

`string`

#### Returns

`void`

***

### source()

> **source**(`sourceId`): [`DataOpAdapter`](DataOpAdapter.md)

The registered source with this id, or `undefined`.

#### Parameters

##### sourceId

`string`

#### Returns

[`DataOpAdapter`](DataOpAdapter.md)

***

### status()

> **status**(`entryId`): [`LogEntryStatus`](../type-aliases/LogEntryStatus.md)

Where `entryId` stands: `'applied'`, `'pending'` (undone, waiting to be
redone) or `'unknown'` (never recorded, or moved to a side branch by a
change after an undo). A playbook asks before replaying a step's entries.

#### Parameters

##### entryId

`string`

#### Returns

[`LogEntryStatus`](../type-aliases/LogEntryStatus.md)

***

### subscribe()

> **subscribe**(`listener`): () => `void`

Hear every change to the log (record / merge / undo / redo / clear). Returns the unsubscribe.

#### Parameters

##### listener

() => `void`

#### Returns

() => `void`

***

### tagStep()

> **tagStep**(`entryIds`, `meta`): `void`

Mark applied entries as belonging to a playbook step — how
`Playbook.addStep` adopts a `sinceLastStep` result: its entries become the
step's, without being re-run. Ids not in the applied record are ignored.

#### Parameters

##### entryIds

readonly `string`[]

##### meta

###### stepId

`string`

###### title?

`string`

#### Returns

`void`

***

### takeBack()

> **takeBack**(`entryId`, `opts?`): `boolean`

Take back one applied entry on its own, as `git revert` does: its inverse
is written as a **new** undoable entry ([LogEntry.takesBack](LogEntry.md#takesback) names
the original; title `Took back: …`), and every other entry stays. Its
view edits are written back and its data ops applied backwards by their
source, which records what it really did (a node removed with the edges
a later step gave it). A later entry that changed the same field is
overwritten for that field. Returns `false`, doing nothing, for an entry
that is not applied, is streamed, has nothing undoable, or holds ops of a
source that cannot record a replay ([canTakeBack](#cantakeback)).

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
