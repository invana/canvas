# Function: setEdgePathType()

> **setEdgePathType**(`layer`, `type`): `void`

Switch every edge in the layer (and edges added later) to path type `type`
via `GraphLayer.setEdgeDefaults`. The prior `shape` is spread first, since
`setEdgeDefaults` replaces it wholesale — anchors / waypoints survive. The
layer emits `style:changed` (scope `edge`), which `GraphCanvas` bridges to
bound controls.

## Parameters

### layer

[`GraphLayer`](../classes/GraphLayer.md)

### type

`string`

## Returns

`void`
