# Class: ProductCard

**Product / catalogue item** card — an accent-tinted media band with a
centred icon, a two-line title, a price beside a star rating, an optional
stock pill, and a row of tag chips.

The media band runs edge to edge and relies on the frame's `clip` to follow
the rounded corners — a `rect` part is square geometry and can't round one on
its own. Auto-sizes to whether tags are present. Configured by
[ProductCardSpec](../interfaces/ProductCardSpec.md); override [media](#media) / [title](#title) /
[priceRow](#pricerow) / [tags](#tags) for structural changes.

## Extends

- [`CompositeCard`](CompositeCard.md)\<[`ProductCardSpec`](../interfaces/ProductCardSpec.md), [`ProductCardData`](../interfaces/ProductCardData.md)\>

## Constructors

### Constructor

> **new ProductCard**(`spec?`): `ProductCard`

#### Parameters

##### spec?

`Partial`\<[`ProductCardSpec`](../interfaces/ProductCardSpec.md)\> = `{}`

#### Returns

`ProductCard`

#### Overrides

[`CompositeCard`](CompositeCard.md).[`constructor`](CompositeCard.md#constructor)

## Properties

### spec

> `readonly` **spec**: [`ProductCardSpec`](../interfaces/ProductCardSpec.md)

The card's full, resolved configuration. Mutable — edit to re-style.

#### Inherited from

[`CompositeCard`](CompositeCard.md).[`spec`](CompositeCard.md#spec)

## Methods

### build()

> **build**(`data`, `opts?`): [`CompositeShapeOption`](../interfaces/CompositeShapeOption.md)

Build the composite spec for one node's data (+ optional per-call opts).

#### Parameters

##### data

[`ProductCardData`](../interfaces/ProductCardData.md)

##### opts?

`void`

#### Returns

[`CompositeShapeOption`](../interfaces/CompositeShapeOption.md)

#### Inherited from

[`CompositeCard`](CompositeCard.md).[`build`](CompositeCard.md#build)

***

### frame()

> `protected` **frame**(`data`): [`CardFrame`](../interfaces/CardFrame.md)

The card box + fill / stroke / clip, given the assembled parts.

#### Parameters

##### data

[`ProductCardData`](../interfaces/ProductCardData.md)

#### Returns

[`CardFrame`](../interfaces/CardFrame.md)

#### Overrides

[`CompositeCard`](CompositeCard.md).[`frame`](CompositeCard.md#frame)

***

### hasTagRow()

> `protected` **hasTagRow**(`data`): `boolean`

Whether this card renders a chip row at all.

#### Parameters

##### data

[`ProductCardData`](../interfaces/ProductCardData.md)

#### Returns

`boolean`

***

### media()

> `protected` **media**(`data`, `parts`): `void`

Accent-tinted media band with a centred icon.

#### Parameters

##### data

[`ProductCardData`](../interfaces/ProductCardData.md)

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

[`ProductCardData`](../interfaces/ProductCardData.md)

#### Returns

`CompositePart`[]

#### Overrides

[`CompositeCard`](CompositeCard.md).[`parts`](CompositeCard.md#parts)

***

### priceRow()

> `protected` **priceRow**(`data`, `parts`): `void`

Price (left) + star rating and review count (right).

#### Parameters

##### data

[`ProductCardData`](../interfaces/ProductCardData.md)

##### parts

`CompositePart`[]

#### Returns

`void`

***

### priceRowY()

> `protected` **priceRowY**(): `number`

Y of the price row — below a title laid out as two lines.

#### Returns

`number`

***

### tags()

> `protected` **tags**(`data`, `parts`): `void`

Stock pill + tag chips, left → right.

#### Parameters

##### data

[`ProductCardData`](../interfaces/ProductCardData.md)

##### parts

`CompositePart`[]

#### Returns

`void`

***

### title()

> `protected` **title**(`data`, `parts`): `void`

Two-line product title below the media band.

#### Parameters

##### data

[`ProductCardData`](../interfaces/ProductCardData.md)

##### parts

`CompositePart`[]

#### Returns

`void`
