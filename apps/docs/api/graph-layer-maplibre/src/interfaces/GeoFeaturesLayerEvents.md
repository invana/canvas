# Interface: GeoFeaturesLayerEvents

Events emitted by [GeoFeaturesLayer](../classes/GeoFeaturesLayer.md).

## Extends

- [`EventMap`](../../../canvas/src/type-aliases/EventMap.md)

## Indexable

> \[`key`: `string`\]: `unknown`

## Properties

### feature:change

> **feature:change**: `object`

A feature was added, updated or removed — or all of them replaced (`'reset'`, `id` null). Fired for edits, undo and redo alike.

#### id

> **id**: `string`

#### kind

> **kind**: `"add"` \| `"remove"` \| `"update"` \| `"reset"`

***

### feature:click

> **feature:click**: `object`

A feature was clicked.

#### feature

> **feature**: [`GeoFeature`](GeoFeature.md)

#### id

> **id**: `string`

#### lngLat

> **lngLat**: \[`number`, `number`\]

#### world

> **world**: `Pt`

***

### feature:hover

> **feature:hover**: `object`

The feature under the pointer changed (`null` id when it left every feature).

#### feature

> **feature**: [`GeoFeature`](GeoFeature.md)

#### id

> **id**: `string`

#### lngLat

> **lngLat**: \[`number`, `number`\]

#### world

> **world**: `Pt`

***

### publish

> **publish**: `object`

A repaint finished — `features` repainted, `specs` published, and how long it took. For diagnostics and budgets.

#### durationMs

> **durationMs**: `number`

#### features

> **features**: `number`

#### specs

> **specs**: `number`
