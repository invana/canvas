# Interface: HoverActivateOptions

The serialisable subset of `HoverActivateBehaviourOptions` this editor
produces. Function options (`enable`, `onHover`, `onHoverEnd`) and the base
`id` / `targetLayerId` / `enabled` / `shortcuts` fields are out of scope —
only the user-tunable scalars / enums round-trip.

## Properties

### degree?

> `optional` **degree?**: `number`

***

### direction?

> `optional` **direction?**: `HoverDirection`

***

### excludeEdgeTypes?

> `optional` **excludeEdgeTypes?**: `string`[]

***

### excludeGroups?

> `optional` **excludeGroups?**: `GroupExclusion`

***

### excludeNodeTypes?

> `optional` **excludeNodeTypes?**: `string`[]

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
