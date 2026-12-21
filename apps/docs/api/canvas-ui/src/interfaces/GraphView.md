# Interface: GraphView

The read-only slice of a graph store the ledger needs. `GraphStore` is one.

## Methods

### edgesOf()

> **edgesOf**(`nodeId`): `Iterable`\<`Pick`\<`GraphEdge`\<`unknown`\>, `"id"` \| `"source"` \| `"target"`\>\>

Every edge touching the node, either way.

#### Parameters

##### nodeId

`string`

#### Returns

`Iterable`\<`Pick`\<`GraphEdge`\<`unknown`\>, `"id"` \| `"source"` \| `"target"`\>\>

***

### hasEdge()

> **hasEdge**(`id`): `boolean`

#### Parameters

##### id

`string`

#### Returns

`boolean`

***

### hasNode()

> **hasNode**(`id`): `boolean`

#### Parameters

##### id

`string`

#### Returns

`boolean`
