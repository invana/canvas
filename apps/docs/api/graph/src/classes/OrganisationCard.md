# Class: OrganisationCard

**Organisation** card — a logo chip (icon, or a monogram when there's no
logo) beside the organisation name and an entity-type tag, a divider, then
one meta row per present detail: location, headcount, founding note.

Auto-sizes to the number of meta rows, so a bare `{ name, accent }` card is
short and a fully-populated one is tall — absent fields leave no gap.
Configured by [OrganisationCardSpec](../interfaces/OrganisationCardSpec.md); override [logo](#logo) /
[identity](#identity) / [metaRows](#metarows) for structural changes.

## Extends

- [`CompositeCard`](CompositeCard.md)\<[`OrganisationCardSpec`](../interfaces/OrganisationCardSpec.md), [`OrganisationCardData`](../interfaces/OrganisationCardData.md)\>

## Constructors

### Constructor

> **new OrganisationCard**(`spec?`): `OrganisationCard`

#### Parameters

##### spec?

`Partial`\<[`OrganisationCardSpec`](../interfaces/OrganisationCardSpec.md)\> = `{}`

#### Returns

`OrganisationCard`

#### Overrides

[`CompositeCard`](CompositeCard.md).[`constructor`](CompositeCard.md#constructor)

## Properties

### spec

> `readonly` **spec**: [`OrganisationCardSpec`](../interfaces/OrganisationCardSpec.md)

The card's full, resolved configuration. Mutable — edit to re-style.

#### Inherited from

[`CompositeCard`](CompositeCard.md).[`spec`](CompositeCard.md#spec)

## Methods

### build()

> **build**(`data`, `opts?`): [`CompositeShapeOption`](../interfaces/CompositeShapeOption.md)

Build the composite spec for one node's data (+ optional per-call opts).

#### Parameters

##### data

[`OrganisationCardData`](../interfaces/OrganisationCardData.md)

##### opts?

`void`

#### Returns

[`CompositeShapeOption`](../interfaces/CompositeShapeOption.md)

#### Inherited from

[`CompositeCard`](CompositeCard.md).[`build`](CompositeCard.md#build)

***

### dividerY()

> `protected` **dividerY**(): `number`

Y of the divider, below the logo block.

#### Returns

`number`

***

### frame()

> `protected` **frame**(`data`): [`CardFrame`](../interfaces/CardFrame.md)

The card box + fill / stroke / clip, given the assembled parts.

#### Parameters

##### data

[`OrganisationCardData`](../interfaces/OrganisationCardData.md)

#### Returns

[`CardFrame`](../interfaces/CardFrame.md)

#### Overrides

[`CompositeCard`](CompositeCard.md).[`frame`](CompositeCard.md#frame)

***

### identity()

> `protected` **identity**(`data`, `parts`): `void`

Name + entity-type tag, beside the logo chip.

#### Parameters

##### data

[`OrganisationCardData`](../interfaces/OrganisationCardData.md)

##### parts

`CompositePart`[]

#### Returns

`void`

***

### logo()

> `protected` **logo**(`data`, `parts`): `void`

Logo chip — the `logo` icon, or `monogram` on an accent-tinted square.

#### Parameters

##### data

[`OrganisationCardData`](../interfaces/OrganisationCardData.md)

##### parts

`CompositePart`[]

#### Returns

`void`

***

### metaRows()

> `protected` **metaRows**(`data`): `object`[]

The meta rows this card renders, in order — only the present ones.

#### Parameters

##### data

[`OrganisationCardData`](../interfaces/OrganisationCardData.md)

#### Returns

`object`[]

***

### parts()

> `protected` **parts**(`data`): `CompositePart`[]

Assemble the ordered [CompositePart](../../../canvas/src/variables/SpecStore.md)s for this card.

#### Parameters

##### data

[`OrganisationCardData`](../interfaces/OrganisationCardData.md)

#### Returns

`CompositePart`[]

#### Overrides

[`CompositeCard`](CompositeCard.md).[`parts`](CompositeCard.md#parts)
