# Interface: TrackingOptions

The subset of `TrackingBehaviourOptions` this editor produces.

## Properties

### courseEpsilonDeg?

> `optional` **courseEpsilonDeg?**: `number`

Write the heading only when it moved by this many degrees. Default `1`.

***

### courseKey?

> `optional` **courseKey?**: `string`

The `data` key the heading is written to, or `null` for none. Default `'course'`.

***

### follow?

> `optional` **follow?**: `object`

Keep the camera on one object.

#### targetId

> **targetId**: `string`

***

### lostAfterMs?

> `optional` **lostAfterMs?**: `number`

No fix for longer than this → `lost`. Default `180000`.

***

### maxExtrapolateMs?

> `optional` **maxExtrapolateMs?**: `number`

Dead-reckon past the newest fix for at most this long. Default `30000`.

***

### renderDelayMs?

> `optional` **renderDelayMs?**: `number`

Draw objects this far in the past. Default `1500`.

***

### staleAfterMs?

> `optional` **staleAfterMs?**: `number`

No fix for longer than this → `stale`. Default `60000`.

***

### stoppedAfterMs?

> `optional` **stoppedAfterMs?**: `number`

How long the speed stays below the threshold before `stopped`. Default `30000`.

***

### stoppedBelowSpeed?

> `optional` **stoppedBelowSpeed?**: `number`

Speed (world units/s) below which an object is stopped. Unset = no `stopped` state.
