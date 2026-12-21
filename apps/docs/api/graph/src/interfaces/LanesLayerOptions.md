# Interface: LanesLayerOptions

Constructor options for [LanesLayer](../classes/LanesLayer.md). All but `graphLayerId` change live through `setOptions`.

## Properties

### color?

> `readonly` `optional` **color?**: `number`

Wash and title colour, `0xRRGGBB`. Default `0x8a8f98`.

***

### emptyWidth?

> `readonly` `optional` **emptyWidth?**: `number`

Width of an empty lane before the first or after the last filled one. Default `160`.

***

### fillAlpha?

> `readonly` `optional` **fillAlpha?**: `number`

Wash alpha on every other band. Default `0.05`.

***

### graphLayerId

> `readonly` **graphLayerId**: `string`

The `GraphLayer` whose nodes the lanes hold.

***

### headerHeight?

> `readonly` `optional` **headerHeight?**: `number`

Height of the title strip above the nodes. Default `36`.

***

### laneBy

> `readonly` **laneBy**: `string`

Dotted path on a node to its lane's [Lane.key](Lane.md#key) — `'data.lane'`, `'type'`.

***

### lanes

> `readonly` **lanes**: readonly [`Lane`](Lane.md)[]

The lanes, left to right.

***

### padding?

> `readonly` `optional` **padding?**: `number`

Space between the outermost nodes and the bands' outer edges. Default `32`.
