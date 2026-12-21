# Interface: Fix

One position report for one object.

## Properties

### course?

> `optional` **course?**: `number`

Compass heading, degrees, 0 = up, clockwise. Absent when the feed has none.

***

### id

> **id**: `string`

Id of the node this fix moves.

***

### speed?

> `optional` **speed?**: `number`

Ground speed, world units per second. Absent when the feed has none.

***

### t

> **t**: `number`

When the object was at this position, ms. Must grow per id; older fixes are dropped.

***

### x

> **x**: `number`

World x.

***

### y

> **y**: `number`

World y (down is positive, as on the canvas).
