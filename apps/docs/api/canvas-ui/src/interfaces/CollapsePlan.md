# Interface: CollapsePlan

What a collapse of some nodes would do.

## Properties

### added

> **added**: `string`[]

Nodes their expands added that are still on the canvas — the "of M".

***

### kept

> **kept**: `object`[]

Added nodes that stay, each with one node that keeps it.

#### id

> **id**: `string`

#### linkedTo

> **linkedTo**: `string`

***

### removeEdges

> **removeEdges**: `string`[]

Edges it removes: those the expands added, and every edge of a removed node.

***

### removeNodes

> **removeNodes**: `string`[]

Nodes it removes — the "N".
