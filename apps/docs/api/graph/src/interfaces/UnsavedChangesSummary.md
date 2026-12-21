# Interface: UnsavedChangesSummary

What the board holds that is not saved.

## Properties

### count

> **count**: `number`

Elements new, edited or deleted since the mark — nodes and edges together.

***

### edges

> **edges**: `object`

#### deleted

> **deleted**: [`GraphEdge`](GraphEdge.md)\<`unknown`\>[]

#### edited

> **edited**: `string`[]

#### new

> **new**: `string`[]

***

### nodes

> **nodes**: `object`

#### deleted

> **deleted**: [`GraphNode`](GraphNode.md)\<`unknown`\>[]

#### edited

> **edited**: `string`[]

#### new

> **new**: `string`[]
