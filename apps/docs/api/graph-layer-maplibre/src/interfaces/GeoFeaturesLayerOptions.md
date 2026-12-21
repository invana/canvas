# Interface: GeoFeaturesLayerOptions

Options for [GeoFeaturesLayer](../classes/GeoFeaturesLayer.md). Everything but `mapLayerId` is a setting (`config.layers.<id>`).

## Properties

### defaults?

> `optional` **defaults?**: `object`

How each kind of feature looks when its `properties` do not say.

#### line?

> `optional` **line?**: [`GeoFeatureStyle`](GeoFeatureStyle.md)

#### point?

> `optional` **point?**: [`GeoFeatureStyle`](GeoFeatureStyle.md)

#### polygon?

> `optional` **polygon?**: [`GeoFeatureStyle`](GeoFeatureStyle.md)

***

### features?

> `optional` **features?**: readonly [`GeoFeature`](GeoFeature.md)[]

The features to draw. Setting it again replaces them all.

***

### hitTolerancePx?

> `optional` **hitTolerancePx?**: `number`

A click or hover within this many screen pixels of a line or point hits it. Default `6`.

***

### labelBackground?

> `optional` **labelBackground?**: `boolean`

A white pill behind the label. Default `true`.

***

### labelColor?

> `optional` **labelColor?**: `string` \| `number`

Label colour, `'#rrggbb'` or `0xRRGGBB`. Default near-black.

***

### labelFontPx?

> `optional` **labelFontPx?**: `number`

Label size in screen pixels. Default `12`.

***

### labelKey?

> `optional` **labelKey?**: `string`

The property a label reads. Default `'name'`.

***

### labelMaxZoom?

> `optional` **labelMaxZoom?**: `number`

Labels hide above this camera scale. Default: never.

***

### labelMinZoom?

> `optional` **labelMinZoom?**: `number`

Labels show from this camera scale (`2 ** mapZoom`). Default: always.

***

### mapLayerId?

> `optional` **mapLayerId?**: `string`

Wiring: id of the `MapLayer` whose forwarded clicks / hovers pick features. Omit on a plain canvas.

***

### republishDebounceMs?

> `optional` **republishDebounceMs?**: `number`

Wait this long after a zoom or an edit before republishing. Default `100` ms.

***

### uncertaintyFillOpacity?

> `optional` **uncertaintyFillOpacity?**: `number`

Opacity of the `uncertaintyKm` ring's fill. Default `0.12`.

***

### unconfirmed?

> `optional` **unconfirmed?**: [`UnconfirmedRule`](UnconfirmedRule.md)

The unconfirmed look.
