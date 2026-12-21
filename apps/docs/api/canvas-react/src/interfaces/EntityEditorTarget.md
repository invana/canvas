# Interface: EntityEditorTarget

The single selected node/edge, its current label + data, and a commit action.

## Properties

### commit

> **commit**: (`values`) => `void`

Write the editor's values back to the store, undoable as one entry when
there is a graph history (a direct mutation otherwise). Replaces
`data` wholesale and writes `type` when the values carry one. A **node**
also overwrites `style.labelText` (spreading the prior style); edges have
no label.

#### Parameters

##### values

`ElementEditorValues`

#### Returns

`void`

***

### data

> **data**: `Record`\<`string`, `string`\>

Current `data` as a flat string map (non-string values are stringified).

***

### id

> **id**: `string`

***

### kind

> **kind**: `"node"` \| `"edge"`

***

### label

> **label**: `string`

Effective (resolved) label text. Empty for edges (they have no label field).

***

### reverse?

> `optional` **reverse?**: () => `void`

Swap an edge's `source`/`target` (reverse its direction). Present only for
edges; undoable as one entry when there is a graph history.

#### Returns

`void`

***

### type?

> `optional` **type?**: `string`

The element's free-form `type` tag (`''` when unset).
