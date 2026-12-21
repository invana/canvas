# Interface: ExpandOption

One row of *Expand along*: an edge type (or stitch) and direction around a node, counted by the host.

## Properties

### count

> **count**: `number`

How many neighbours lie that way.

***

### direction

> **direction**: `"in"` \| `"out"`

Out of the node, or into it.

***

### name?

> `optional` **name?**: `string`

How the edge type reads to people in the menu and the status line; `via` when absent.

***

### stitch?

> `optional` **stitch?**: `boolean`

A stitch — a link the model draws between types rather than a stored edge.

***

### to

> **to**: `string`

The type of the nodes at the far end.

***

### via

> **via**: `string`

The edge type walked — an edge's `type` as the canvas has it.
