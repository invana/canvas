# Interface: UnsavedToEditOpsOptions

## Extended by

- [`SaveUnsavedOptions`](SaveUnsavedOptions.md)

## Properties

### hidden?

> `optional` **hidden?**: (`key`) => `boolean`

Keys the host owns and the backend writes — never sent. Default none.

#### Parameters

##### key

`string`

#### Returns

`boolean`

***

### immutableEdgeType?

> `optional` **immutableEdgeType?**: `boolean`

A relationship's type is fixed in the backend (a property graph's is):
a changed type is sent as delete + add with the same ends. Default `true`.
