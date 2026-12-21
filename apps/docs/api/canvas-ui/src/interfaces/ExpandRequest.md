# Interface: ExpandRequest

One page of neighbours, asked of [ExpandSource.neighbours](ExpandSource.md#neighbours).

## Properties

### after

> **after**: `number`

How many neighbours earlier pages already returned — `0` for the first page.

***

### canvasId

> **canvasId**: `string`

The board canvas the node is on (`AppCanvasPanel`'s `canvasId`).

***

### direction

> **direction**: [`ExpandDirection`](../type-aliases/ExpandDirection.md)

***

### limit

> **limit**: `number`

Page size: at most this many neighbours.

***

### nodeId

> **nodeId**: `string`

The node expanded.

***

### via?

> `optional` **via?**: `string`

Only along this edge type; every type when absent.
