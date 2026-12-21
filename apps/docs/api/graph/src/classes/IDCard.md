# Class: IDCard

**Identity / access badge** card — an accent header band carrying the issuing
organisation, a photo chip (icon, or initials when there's no photo) beside
the holder's name + title, a divider, then the badge number and a status
pill. The header follows the rounded corners via `clip`.

Distinct from the `idCard` **structure template** in
`src/template/structures.ts`: that one is a row/slot `CardStructure` compiled
by `compileCard`, this is a [CompositeCard](CompositeCard.md) subclass that builds the
composite spec directly. Same name, two layers of the same stack.

Configured by [IDCardSpec](../interfaces/IDCardSpec.md); override [header](#header) / [photo](#photo) /
[identity](#identity) / [footer](#footer) for structural changes.

## Extends

- [`CompositeCard`](CompositeCard.md)\<[`IDCardSpec`](../interfaces/IDCardSpec.md), [`IDCardData`](../interfaces/IDCardData.md)\>

## Constructors

### Constructor

> **new IDCard**(`spec?`): `IDCard`

#### Parameters

##### spec?

`Partial`\<[`IDCardSpec`](../interfaces/IDCardSpec.md)\> = `{}`

#### Returns

`IDCard`

#### Overrides

[`CompositeCard`](CompositeCard.md).[`constructor`](CompositeCard.md#constructor)

## Properties

### spec

> `readonly` **spec**: [`IDCardSpec`](../interfaces/IDCardSpec.md)

The card's full, resolved configuration. Mutable — edit to re-style.

#### Inherited from

[`CompositeCard`](CompositeCard.md).[`spec`](CompositeCard.md#spec)

## Methods

### build()

> **build**(`data`, `opts?`): [`CompositeShapeOption`](../interfaces/CompositeShapeOption.md)

Build the composite spec for one node's data (+ optional per-call opts).

#### Parameters

##### data

[`IDCardData`](../interfaces/IDCardData.md)

##### opts?

`void`

#### Returns

[`CompositeShapeOption`](../interfaces/CompositeShapeOption.md)

#### Inherited from

[`CompositeCard`](CompositeCard.md).[`build`](CompositeCard.md#build)

***

### dividerY()

> `protected` **dividerY**(): `number`

Y of the divider, below the photo block.

#### Returns

`number`

***

### footer()

> `protected` **footer**(`data`, `parts`): `void`

Badge number (left) + status pill and validity note (right).

#### Parameters

##### data

[`IDCardData`](../interfaces/IDCardData.md)

##### parts

`CompositePart`[]

#### Returns

`void`

***

### frame()

> `protected` **frame**(): [`CardFrame`](../interfaces/CardFrame.md)

The card box + fill / stroke / clip, given the assembled parts.

#### Returns

[`CardFrame`](../interfaces/CardFrame.md)

#### Overrides

[`CompositeCard`](CompositeCard.md).[`frame`](CompositeCard.md#frame)

***

### header()

> `protected` **header**(`data`, `parts`): `void`

Accent header band + the issuing organisation.

#### Parameters

##### data

[`IDCardData`](../interfaces/IDCardData.md)

##### parts

`CompositePart`[]

#### Returns

`void`

***

### identity()

> `protected` **identity**(`data`, `parts`): `void`

Name + title, beside the photo chip.

#### Parameters

##### data

[`IDCardData`](../interfaces/IDCardData.md)

##### parts

`CompositePart`[]

#### Returns

`void`

***

### parts()

> `protected` **parts**(`data`): `CompositePart`[]

Assemble the ordered [CompositePart](../../../canvas/src/variables/SpecStore.md)s for this card.

#### Parameters

##### data

[`IDCardData`](../interfaces/IDCardData.md)

#### Returns

`CompositePart`[]

#### Overrides

[`CompositeCard`](CompositeCard.md).[`parts`](CompositeCard.md#parts)

***

### photo()

> `protected` **photo**(`data`, `parts`): `void`

Photo chip — the `photo` icon, or `initials` on an accent-tinted square.

#### Parameters

##### data

[`IDCardData`](../interfaces/IDCardData.md)

##### parts

`CompositePart`[]

#### Returns

`void`
