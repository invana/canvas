# Interface: GeoFeatureStyle

How one kind of feature looks by default. Every field is optional.

## Properties

### dash?

> `optional` **dash?**: readonly \[`number`, `number`\]

`[dash, gap]` in screen pixels.

***

### fill?

> `optional` **fill?**: `string` \| `number`

`'#rrggbb'` or `0xRRGGBB`. Lines have no fill.

***

### fillOpacity?

> `optional` **fillOpacity?**: `number`

***

### pointRadiusPx?

> `optional` **pointRadiusPx?**: `number`

Radius of a `Point` with no `radiusKm`, in screen pixels.

***

### stroke?

> `optional` **stroke?**: `string` \| `number`

`'#rrggbb'` or `0xRRGGBB`.

***

### strokeOpacity?

> `optional` **strokeOpacity?**: `number`

***

### strokeWidthPx?

> `optional` **strokeWidthPx?**: `number`

Stroke width in screen pixels.
