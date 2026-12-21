# Class: EventCard

**Event** card — a solid accent date chip (day over short month) beside a
two-line title, then one meta row per present detail: time, venue,
attendance.

Auto-sizes to the number of meta rows. `day` / `month` are pre-formatted
strings, not a `Date` — the card does no locale or timezone work, so the
caller decides how a date reads. Configured by [EventCardSpec](../interfaces/EventCardSpec.md);
override [dateChip](#datechip) / [title](#title) / [metaRows](#metarows) for structural
changes.

## Extends

- [`CompositeCard`](CompositeCard.md)\<[`EventCardSpec`](../interfaces/EventCardSpec.md), [`EventCardData`](../interfaces/EventCardData.md)\>

## Constructors

### Constructor

> **new EventCard**(`spec?`): `EventCard`

#### Parameters

##### spec?

`Partial`\<[`EventCardSpec`](../interfaces/EventCardSpec.md)\> = `{}`

#### Returns

`EventCard`

#### Overrides

[`CompositeCard`](CompositeCard.md).[`constructor`](CompositeCard.md#constructor)

## Properties

### spec

> `readonly` **spec**: [`EventCardSpec`](../interfaces/EventCardSpec.md)

The card's full, resolved configuration. Mutable — edit to re-style.

#### Inherited from

[`CompositeCard`](CompositeCard.md).[`spec`](CompositeCard.md#spec)

## Methods

### build()

> **build**(`data`, `opts?`): [`CompositeShapeOption`](../interfaces/CompositeShapeOption.md)

Build the composite spec for one node's data (+ optional per-call opts).

#### Parameters

##### data

[`EventCardData`](../interfaces/EventCardData.md)

##### opts?

`void`

#### Returns

[`CompositeShapeOption`](../interfaces/CompositeShapeOption.md)

#### Inherited from

[`CompositeCard`](CompositeCard.md).[`build`](CompositeCard.md#build)

***

### dateChip()

> `protected` **dateChip**(`data`, `parts`): `void`

Solid accent date chip — day over short month.

#### Parameters

##### data

[`EventCardData`](../interfaces/EventCardData.md)

##### parts

`CompositePart`[]

#### Returns

`void`

***

### dividerY()

> `protected` **dividerY**(): `number`

Y of the divider, below the date-chip block.

#### Returns

`number`

***

### frame()

> `protected` **frame**(`data`): [`CardFrame`](../interfaces/CardFrame.md)

The card box + fill / stroke / clip, given the assembled parts.

#### Parameters

##### data

[`EventCardData`](../interfaces/EventCardData.md)

#### Returns

[`CardFrame`](../interfaces/CardFrame.md)

#### Overrides

[`CompositeCard`](CompositeCard.md).[`frame`](CompositeCard.md#frame)

***

### metaRows()

> `protected` **metaRows**(`data`): `object`[]

The meta rows this card renders, in order — only the present ones.

#### Parameters

##### data

[`EventCardData`](../interfaces/EventCardData.md)

#### Returns

`object`[]

***

### parts()

> `protected` **parts**(`data`): `CompositePart`[]

Assemble the ordered [CompositePart](../../../canvas/src/variables/SpecStore.md)s for this card.

#### Parameters

##### data

[`EventCardData`](../interfaces/EventCardData.md)

#### Returns

`CompositePart`[]

#### Overrides

[`CompositeCard`](CompositeCard.md).[`parts`](CompositeCard.md#parts)

***

### title()

> `protected` **title**(`data`, `parts`): `void`

Two-line event title, beside the date chip.

#### Parameters

##### data

[`EventCardData`](../interfaces/EventCardData.md)

##### parts

`CompositePart`[]

#### Returns

`void`
