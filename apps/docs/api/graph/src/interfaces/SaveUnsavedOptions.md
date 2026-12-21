# Interface: SaveUnsavedOptions

## Extends

- [`UnsavedToEditOpsOptions`](UnsavedToEditOpsOptions.md)

## Properties

### hidden?

> `optional` **hidden?**: (`key`) => `boolean`

Keys the host owns and the backend writes — never sent. Default none.

#### Parameters

##### key

`string`

#### Returns

`boolean`

#### Inherited from

[`UnsavedToEditOpsOptions`](UnsavedToEditOpsOptions.md).[`hidden`](UnsavedToEditOpsOptions.md#hidden)

***

### immutableEdgeType?

> `optional` **immutableEdgeType?**: `boolean`

A relationship's type is fixed in the backend (a property graph's is):
a changed type is sent as delete + add with the same ends. Default `true`.

#### Inherited from

[`UnsavedToEditOpsOptions`](UnsavedToEditOpsOptions.md).[`immutableEdgeType`](UnsavedToEditOpsOptions.md#immutableedgetype)

***

### layerId?

> `optional` **layerId?**: `string`

The GraphLayer edited. Default `'graph'`.

***

### trackerId?

> `optional` **trackerId?**: `string`

The tracker's behaviour id. Default `'unsaved-changes'`.
