# Interface: ContentLODOptions

The serialisable options a content-LOD behaviour takes — a zoom band. The base
`id` / `targetLayerId` / `enabled` / `shortcuts` fields are out of scope.

## Properties

### alwaysShowTop?

> `optional` **alwaysShowTop?**: `number`

Node labels only — keep labels shown for the top fraction of nodes by degree
centrality even below the band (e.g. `0.05` = top 5%).

***

### maxFontPx?

> `optional` **maxFontPx?**: `number`

Labels only — largest on-screen font size (CSS px). `null` = no cap.

***

### maxZoom?

> `optional` **maxZoom?**: `number`

Show content at/below this camera scale. Blank / `null` = no upper bound.

***

### minFontPx?

> `optional` **minFontPx?**: `number`

Labels only — smallest on-screen font size (CSS px). `null` = no floor.

***

### minZoom?

> `optional` **minZoom?**: `number`

Show content at/above this camera scale. Blank = no lower bound.

***

### zoomGrowth?

> `optional` **zoomGrowth?**: `number`

Labels only — how on-screen size follows zoom (`1` = with the world,
`0.5` = √zoom, `0` = fixed). `null` = leave label size alone.
