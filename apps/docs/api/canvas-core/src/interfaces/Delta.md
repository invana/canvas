# Interface: Delta\<N, E\>

The one shape data changes take — `GraphStore.applyDelta`'s argument, and a
playbook step's `data`. Applied in this order: `removed` (edges, then nodes,
cascading), `added` (nodes, then edges; an existing id merges), `updated`
(nodes, then edges), then `hidden`, `shown` and `locked`. Unknown ids are
skipped.

Generic over the record types so the vocabulary stays domain-free; a graph
source instantiates it with its node / edge records.

## Type Parameters

### N

`N` *extends* `object` = \{ `id`: `string`; \}

### E

`E` *extends* `object` = \{ `id`: `string`; \}

## Properties

### added?

> `optional` **added?**: `object`

#### edges?

> `optional` **edges?**: readonly `E`[]

#### nodes?

> `optional` **nodes?**: readonly `N`[]

***

### hidden?

> `optional` **hidden?**: `object`

Set the explicit hidden flag on these ids.

#### edgeIds?

> `optional` **edgeIds?**: readonly `string`[]

#### nodeIds?

> `optional` **nodeIds?**: readonly `string`[]

***

### locked?

> `optional` **locked?**: readonly `object`[]

Lock (default) or unlock nodes' positions. `x` / `y`, when both are given,
also move the node there — a drag's final position. A position lock, not the
board's pinned set (`CanvasView.definition.pinned`).

***

### removed?

> `optional` **removed?**: `object`

#### edgeIds?

> `optional` **edgeIds?**: readonly `string`[]

#### nodeIds?

> `optional` **nodeIds?**: readonly `string`[]

***

### shown?

> `optional` **shown?**: `object`

Clear the explicit hidden flag on these ids.

#### edgeIds?

> `optional` **edgeIds?**: readonly `string`[]

#### nodeIds?

> `optional` **nodeIds?**: readonly `string`[]

***

### updated?

> `optional` **updated?**: `object`

#### edges?

> `optional` **edges?**: readonly `object`[]

#### nodes?

> `optional` **nodes?**: readonly `object`[]
