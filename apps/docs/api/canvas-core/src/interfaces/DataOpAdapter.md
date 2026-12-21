# Interface: DataOpAdapter

A data source the log can replay: it applies its own recorded ops forward or
backward. Registered with [OperationLog.registerSource](OperationLog.md#registersource); replay runs
with recording suspended, so the source's writes during it are not recorded
again.

## Properties

### recordsReplay?

> `readonly` `optional` **recordsReplay?**: `boolean`

The source can apply ops with `record: true`, recording real ops of its
own. Absent ⇒ [OperationLog.takeBack](OperationLog.md#takeback) refuses an entry that holds
this source's ops: the change would happen with nothing recorded.

***

### sourceId

> `readonly` **sourceId**: `string`

Matches [DataLogPart.sourceId](DataLogPart.md#sourceid).

## Methods

### applyDelta()?

> `optional` **applyDelta**(`delta`, `opts?`): `void`

The source's one recorded data door (a graph store's `applyDelta`). A
playbook step's `data` goes through it. Absent ⇒ the source takes no
steps.

#### Parameters

##### delta

[`Delta`](Delta.md)

##### opts?

[`DeltaOptions`](DeltaOptions.md)

#### Returns

`void`

***

### applyOps()

> **applyOps**(`ops`, `direction`, `opts?`): `void`

Re-apply `ops` in order (`'forward'`) or their inverses in reverse
(`'back'`). Unrecorded, unless `opts.record`: then the source records what
it writes, as any write of its own — how [OperationLog.takeBack](OperationLog.md#takeback)
turns an old entry's inverse into a new entry. Only a source that sets
[recordsReplay](#recordsreplay) is asked to.

#### Parameters

##### ops

readonly `unknown`[]

##### direction

`"forward"` \| `"back"`

##### opts?

###### record?

`boolean`

#### Returns

`void`

***

### compact()?

> `optional` **compact**(`ops`): `unknown`[]

Compact an op list that will be replayed as one unit — used when streamed
writes merge ([DeltaOptions.coalesce](DeltaOptions.md#coalesce)): an element added and removed
within `ops` drops out, with every op on it in between. Must replay
(forward and back) to the same states as `ops`. Absent ⇒ ops are kept
as recorded.

#### Parameters

##### ops

readonly `unknown`[]

#### Returns

`unknown`[]

***

### hasElement()?

> `optional` **hasElement**(`id`): `boolean`

Whether the source holds an element with this id — a step's view ids are checked against it.

#### Parameters

##### id

`string`

#### Returns

`boolean`

***

### toDelta()?

> `optional` **toDelta**(`ops`): [`Delta`](Delta.md)\<[`DeltaRecord`](../type-aliases/DeltaRecord.md), [`DeltaRecord`](../type-aliases/DeltaRecord.md)\>

The **net** change `ops` make, as a [Delta](Delta.md): an add and a later
remove of the same id cancel, updates fold into one patch per id, the last
hide / show wins. `HistoryView.sinceLastStep` builds a step's `data` with
it. Absent ⇒ the source's entries contribute no `data`.

#### Parameters

##### ops

readonly `unknown`[]

#### Returns

[`Delta`](Delta.md)\<[`DeltaRecord`](../type-aliases/DeltaRecord.md), [`DeltaRecord`](../type-aliases/DeltaRecord.md)\>
