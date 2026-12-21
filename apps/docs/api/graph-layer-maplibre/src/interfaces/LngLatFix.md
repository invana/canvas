# Interface: LngLatFix

A position report as a geographic feed delivers it.

## Properties

### course?

> `optional` **course?**: `number`

Compass heading in degrees, 0 = north, clockwise.

***

### id

> **id**: `string`

Id of the node this fix moves.

***

### lat

> **lat**: `number`

***

### lng

> **lng**: `number`

***

### speedKn?

> `optional` **speedKn?**: `number`

Ground speed in knots.

***

### speedMps?

> `optional` **speedMps?**: `number`

Ground speed in metres per second — used when `speedKn` is absent.

***

### t

> **t**: `number`

When the object was here, ms.
