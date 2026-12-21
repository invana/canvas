# Interface: ExpandSource

The host's side of expanding — see the module doc.

## Methods

### name()?

> `optional` **name**(`via`): `string`

How an edge type (`via`) reads to people in the edge menu and the status line; `via` itself when absent.

#### Parameters

##### via

`string`

#### Returns

`string`

***

### neighbours()

> **neighbours**(`req`): `Promise`\<[`ExpandPage`](ExpandPage.md)\>

#### Parameters

##### req

[`ExpandRequest`](ExpandRequest.md)

#### Returns

`Promise`\<[`ExpandPage`](ExpandPage.md)\>

***

### options()

> **options**(`canvasId`, `nodeId`): `Promise`\<[`ExpandOption`](ExpandOption.md)[]\>

#### Parameters

##### canvasId

`string`

##### nodeId

`string`

#### Returns

`Promise`\<[`ExpandOption`](ExpandOption.md)[]\>
