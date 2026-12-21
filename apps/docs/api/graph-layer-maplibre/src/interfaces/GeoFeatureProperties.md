# Interface: GeoFeatureProperties

Properties the layer reads. Anything else rides along untouched and comes back
out of `toGeoJSON()`.

**Style** follows [simplestyle-spec](https://github.com/mapbox/simplestyle-spec):
`stroke`, `stroke-width`, `stroke-opacity`, `fill`, `fill-opacity`. A colour is
`'#rrggbb'` (or a `0xRRGGBB` number). `stroke-width` is **screen pixels**.

**Provenance** (all optional): where a feature came from and how far to trust it.

## Indexable

> \[`key`: `string`\]: `unknown`

## Properties

### author?

> `optional` **author?**: `string`

Who recorded it.

***

### classification?

> `optional` **classification?**: `string`

Free text (a banner such as `'RESTRICTED'`); the app decides what it means.

***

### confidence?

> `optional` **confidence?**: `number`

0–1. Below the layer's `unconfirmed.below` the feature draws dashed and faded.

***

### confirmed?

> `optional` **confirmed?**: `boolean`

`false` forces the unconfirmed look regardless of `confidence`.

***

### fill?

> `optional` **fill?**: `string` \| `number`

***

### fill-opacity?

> `optional` **fill-opacity?**: `number`

***

### radiusKm?

> `optional` **radiusKm?**: `number`

A `Point` with this is drawn as a circle of this ground radius.

***

### reliability?

> `optional` **reliability?**: `string`

Admiralty code: source grade A–F then information grade 1–6, e.g. `'B2'`.

***

### reportedAt?

> `optional` **reportedAt?**: `string`

When it was reported, ISO 8601.

***

### source?

> `optional` **source?**: `string`

Where it came from — a sensor, a report, a person.

***

### stroke?

> `optional` **stroke?**: `string` \| `number`

***

### stroke-opacity?

> `optional` **stroke-opacity?**: `number`

***

### stroke-width?

> `optional` **stroke-width?**: `number`

***

### uncertaintyKm?

> `optional` **uncertaintyKm?**: `number`

A `Point` with this also draws a translucent ring of this radius: "somewhere within".
