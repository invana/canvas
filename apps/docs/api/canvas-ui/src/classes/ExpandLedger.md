# Class: ExpandLedger

Per expanded node, what its expands added. See the module doc.

## Constructors

### Constructor

> **new ExpandLedger**(): `ExpandLedger`

#### Returns

`ExpandLedger`

## Methods

### clear()

> **clear**(): `void`

Forget everything.

#### Returns

`void`

***

### forget()

> **forget**(`nodeIds`): `void`

These nodes are no longer anyone's additions.

#### Parameters

##### nodeIds

`Iterable`\<`string`\>

#### Returns

`void`

***

### plan()

> **plan**(`view`, `origins`): [`CollapsePlan`](../interfaces/CollapsePlan.md)

What collapsing `origins` would remove and keep, read against `view` now.

#### Parameters

##### view

[`GraphView`](../interfaces/GraphView.md)

##### origins

readonly `string`[]

#### Returns

[`CollapsePlan`](../interfaces/CollapsePlan.md)

***

### record()

> **record**(`origin`, `nodeIds`, `edgeIds`): `void`

Note that expanding `origin` added these nodes and edges.

#### Parameters

##### origin

`string`

##### nodeIds

`Iterable`\<`string`\>

##### edgeIds

`Iterable`\<`string`\>

#### Returns

`void`
