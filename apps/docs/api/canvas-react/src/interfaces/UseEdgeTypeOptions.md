# Interface: UseEdgeTypeOptions

## Properties

### initial?

> `optional` **initial?**: `EdgePathType`

The path type shown while the layer's edge template sets none. The layer's
own `edgeDefaults.shape.pathType` always wins; without either, the first
entry of `types`.

***

### labels?

> `optional` **labels?**: `Record`\<`string`, `string`\>

Optional key → human label map. Default [DEFAULT\_EDGE\_TYPE\_LABELS](../variables/DEFAULT_EDGE_TYPE_LABELS.md).

***

### layerId?

> `optional` **layerId?**: `string`

Target `GraphLayer` id. Default `'graph'`.

***

### types?

> `optional` **types?**: readonly `EdgePathType`[]

Path types to expose, in order. Default [DEFAULT\_EDGE\_TYPES](../variables/DEFAULT_EDGE_TYPES.md).
