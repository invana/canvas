# Interface: TrailsLayerOptions

Options for [TrailsLayer](../classes/TrailsLayer.md).

## Properties

### alpha?

> `optional` **alpha?**: `number`

Alpha of the newest band; older bands fall off linearly. Default `0.85`.

***

### color?

> `optional` **color?**: `number`

Stroke colour. Default `0x64748b`.

***

### fadeBands?

> `optional` **fadeBands?**: `number`

How many segments the recent trail fades over. Default `5`.

***

### fullTrackIds?

> `optional` **fullTrackIds?**: readonly `string`[]

Ids that also draw their whole track. Default none.

***

### fullTrackMaxPoints?

> `optional` **fullTrackMaxPoints?**: `number`

Most points kept for a full track. Default `2000`.

***

### ids?

> `optional` **ids?**: readonly `string`[] \| `"all"`

Which objects get a recent trail: the listed ids, or `'all'`. Default `'all'`.

***

### maxAgeMs?

> `optional` **maxAgeMs?**: `number`

Drop points older than this, measured from the object's newest fix. Default `600000` (10 min).

***

### maxPoints?

> `optional` **maxPoints?**: `number`

Most points in a recent trail. Default `30`.

***

### publishDebounceMs?

> `optional` **publishDebounceMs?**: `number`

Debounce for republishing after fixes / a zoom. Default `100` ms.

***

### strokeWidthPx?

> `optional` **strokeWidthPx?**: `number`

Stroke width in **screen pixels**. Default `2`.

***

### trackingBehaviourId

> **trackingBehaviourId**: `string`

Required — id of the `TrackingBehaviour` whose accepted fixes are drawn.
