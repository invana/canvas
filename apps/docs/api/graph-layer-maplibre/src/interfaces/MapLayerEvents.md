# Interface: MapLayerEvents

Event payloads emitted by [MapLayer](../classes/MapLayer.md).

## Extends

- [`EventMap`](../../../canvas/src/type-aliases/EventMap.md)

## Indexable

> \[`key`: `string`\]: `unknown`

## Properties

### map:click

> **map:click**: `object`

The map was clicked. `world` is the same point in canvas world units.

#### lngLat

> **lngLat**: \[`number`, `number`\]

#### world

> **world**: [`WorldPoint`](WorldPoint.md)

***

### map:hover

> **map:hover**: `object`

The pointer moved over the map — at most once per frame.

#### lngLat

> **lngLat**: \[`number`, `number`\]

#### world

> **world**: [`WorldPoint`](WorldPoint.md)

***

### map:move

> **map:move**: `object`

Fired each time the map transform changes (move / zoom / resize).

#### center

> **center**: \[`number`, `number`\]

#### zoom

> **zoom**: `number`

***

### map:pointer

> **map:pointer**: `object`

The raw pointer, for drawing tools. Sent always, but only useful while a tool
holds the map's gestures (`MapLayer.suspendGestures`). `move` is at most once
per frame; `button` is the DOM button (`down` / `up` / `dblclick`) or the
`buttons` bitmask (`move`).

#### button

> **button**: `number`

#### lngLat

> **lngLat**: \[`number`, `number`\]

#### phase

> **phase**: `"up"` \| `"down"` \| `"move"` \| `"dblclick"`

#### world

> **world**: [`WorldPoint`](WorldPoint.md)

***

### map:ready

> **map:ready**: `object`

Fired once after MapLibre's `load` event — style + initial tiles ready.

#### center

> **center**: \[`number`, `number`\]

#### zoom

> **zoom**: `number`
