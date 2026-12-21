# Interface: OperationLogOptions\<T\>

Options for [createOperationLog](../functions/createOperationLog.md).

## Type Parameters

### T

`T`

## Properties

### actor?

> `optional` **actor?**: () => `string`

The session actor stamped on entries that name none. Default `'user'`.

#### Returns

`string`

***

### classify?

> `optional` **classify?**: (`patch`, `change`) => [`ViewPatchMode`](../type-aliases/ViewPatchMode.md)

Classify each view patch (the forward and the inverse lists are classified
independently). Default: every patch
is `'undoable'`.

#### Parameters

##### patch

[`Patch`](Patch.md)

##### change

[`StoreChange`](../../../canvas/src/interfaces/StoreChange.md)\<`T`\>

#### Returns

[`ViewPatchMode`](../type-aliases/ViewPatchMode.md)

***

### mergeWithinMs?

> `optional` **mergeWithinMs?**: `number`

Merge an undoable view change into the newest entry when both carry the
same action and actor and arrive within this many ms — so a live editor
writing per keystroke records one step per gesture. Absent / `0` ⇒ never.

***

### now?

> `optional` **now?**: () => `number`

Clock for [LogEntry.at](../../../canvas/src/interfaces/LogEntry.md#at). Default `performance.now` (or `Date.now`).

#### Returns

`number`

***

### view?

> `optional` **view?**: [`ReactiveStore`](../../../canvas/src/interfaces/ReactiveStore.md)\<`T`\>

The view store whose change stream is recorded. Absent ⇒ data parts only.
