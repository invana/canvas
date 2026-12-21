# Interface: AreaQueryOptions

Types for the AreaQueryBehaviour editor. A serialisable patch applied with
`setOptions`; the layer ids and `clickSelectId` are wiring and are not edited here.

## Properties

### autoQuery?

> `optional` **autoQuery?**: `boolean`

Re-select whenever a feature is added or changed.

***

### withinKm?

> `optional` **withinKm?**: `number`

The distance, km, `autoQuery` widens "inside" by.
