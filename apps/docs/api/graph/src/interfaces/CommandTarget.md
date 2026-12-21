# Interface: CommandTarget

What a right-click menu was opened on, added as `args.target` to every
command it runs: the empty canvas, one node or edge, or a selection.

## Properties

### edgeIds?

> `optional` **edgeIds?**: readonly `string`[]

The selection's edges.

***

### id?

> `optional` **id?**: `string`

The node or edge id.

***

### kind

> **kind**: `"canvas"` \| `"node"` \| `"edge"` \| `"selection"`

***

### nodeIds?

> `optional` **nodeIds?**: readonly `string`[]

The selection's nodes.

***

### screen?

> `optional` **screen?**: `object`

Where the pointer was, in screen coordinates (relative to the canvas).

#### x

> **x**: `number`

#### y

> **y**: `number`

***

### type?

> `optional` **type?**: `string`

The node or edge type.

***

### world?

> `optional` **world?**: `object`

Where the pointer was, in world coordinates.

#### x

> **x**: `number`

#### y

> **y**: `number`
