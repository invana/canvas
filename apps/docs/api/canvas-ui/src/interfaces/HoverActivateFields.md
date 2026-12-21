# Interface: HoverActivateFields

Flat form-field shape the `@invana/forms` generator renders. There are no
nested groups or unions in `HoverActivateBehaviourOptions`, so the fields map
1:1 to [HoverActivateOptions](HoverActivateOptions.md).

## Properties

### degree?

> `optional` **degree?**: `number`

***

### direction?

> `optional` **direction?**: `HoverDirection`

***

### excludeEdgeTypes?

> `optional` **excludeEdgeTypes?**: `string`

Comma-separated `GraphEdge.type` list — encoded, see `mapping.ts`.

***

### excludeGroups?

> `optional` **excludeGroups?**: `GroupExclusion`

Structural group veto — a plain enum, no encoding.

***

### excludeNodeTypes?

> `optional` **excludeNodeTypes?**: `string`

Comma-separated `GraphNode.type` list — encoded, see `mapping.ts`.

***

### hoverEdges?

> `optional` **hoverEdges?**: `boolean`

***

### inactiveState?

> `optional` **inactiveState?**: `string`

***

### raiseActive?

> `optional` **raiseActive?**: `boolean`

***

### state?

> `optional` **state?**: `string`

***

### zoomedOutEdgeState?

> `optional` **zoomedOutEdgeState?**: `string`

***

### zoomedOutScale?

> `optional` **zoomedOutScale?**: `number`

***

### zoomedOutState?

> `optional` **zoomedOutState?**: `string`

***

### zoomThreshold?

> `optional` **zoomThreshold?**: `number`
