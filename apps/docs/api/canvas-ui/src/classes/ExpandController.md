# Class: ExpandController

See the module doc.

## Constructors

### Constructor

> **new ExpandController**(`canvas`, `opts`): `ExpandController`

#### Parameters

##### canvas

`GraphCanvas`

##### opts

[`ExpandControllerOptions`](../interfaces/ExpandControllerOptions.md)

#### Returns

`ExpandController`

## Properties

### ledger

> `readonly` **ledger**: [`ExpandLedger`](ExpandLedger.md)

## Accessors

### busy

#### Get Signature

> **get** **busy**(): `boolean`

Whether an expand is fetching.

##### Returns

`boolean`

***

### status

#### Get Signature

> **get** **status**(): [`ExpandStatusState`](../interfaces/ExpandStatusState.md)

##### Returns

[`ExpandStatusState`](../interfaces/ExpandStatusState.md)

***

### store

#### Get Signature

> **get** **store**(): `GraphStore`

The graph store, or `undefined` before the layer mounts.

##### Returns

`GraphStore`

***

### version

#### Get Signature

> **get** **version**(): `number`

Bumps on every change — a `useSyncExternalStore` snapshot.

##### Returns

`number`

## Methods

### collapse()

> **collapse**(`nodeIds`): `void`

Take back what these nodes' expands added — see [ExpandLedger](ExpandLedger.md). One undoable step.

#### Parameters

##### nodeIds

readonly `string`[]

#### Returns

`void`

***

### collapsePlan()

> **collapsePlan**(`nodeIds`): [`CollapsePlan`](../interfaces/CollapsePlan.md)

What collapsing these nodes would do now.

#### Parameters

##### nodeIds

readonly `string`[]

#### Returns

[`CollapsePlan`](../interfaces/CollapsePlan.md)

***

### dismiss()

> **dismiss**(): `void`

Put the status down (and the marks on what was added).

#### Returns

`void`

***

### dispose()

> **dispose**(): `void`

Stop listening, drop the marks and any timer.

#### Returns

`void`

***

### expand()

> **expand**(`ask`, `after?`): `Promise`\<`void`\>

Fetch a page of each node's neighbours (`after` per node, default the first
page) and append what is new as one undoable step.

#### Parameters

##### ask

[`ExpandAsk`](../interfaces/ExpandAsk.md)

##### after?

`ReadonlyMap`\<`string`, `number`\>

#### Returns

`Promise`\<`void`\>

***

### label()

> **label**(`id`): `string`

A node's name for people: its readable label, else its id.

#### Parameters

##### id

`string`

#### Returns

`string`

***

### loadOptions()

> **loadOptions**(`nodeId`): `void`

Fetch the node's *Expand along* rows afresh.

#### Parameters

##### nodeId

`string`

#### Returns

`void`

***

### nameOf()

> **nameOf**(`via`): `string`

An edge type's name for people: the source's, else `via` itself.

#### Parameters

##### via

`string`

#### Returns

`string`

***

### optionsOf()

> **optionsOf**(`nodeId`): [`ExpandOptionsState`](../type-aliases/ExpandOptionsState.md)

The node's rows as last fetched, or `undefined` when never asked.

#### Parameters

##### nodeId

`string`

#### Returns

[`ExpandOptionsState`](../type-aliases/ExpandOptionsState.md)

***

### subscribe()

> **subscribe**(`listener`): () => `void`

Hear every change. Returns the unsubscribe.

#### Parameters

##### listener

() => `void`

#### Returns

() => `void`
