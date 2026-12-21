# Class: PointerCollector

## Constructors

### Constructor

> **new PointerCollector**(`kind`): `PointerCollector`

#### Parameters

##### kind

[`ShapeKind`](../type-aliases/ShapeKind.md)

#### Returns

`PointerCollector`

## Properties

### kind

> `readonly` **kind**: [`ShapeKind`](../type-aliases/ShapeKind.md)

## Accessors

### active

#### Get Signature

> **get** **active**(): `boolean`

Whether anything has been placed.

##### Returns

`boolean`

***

### cursor

#### Get Signature

> **get** **cursor**(): [`Position`](../type-aliases/Position.md)

Where the pointer is now, or `null` before it has moved.

##### Returns

[`Position`](../type-aliases/Position.md)

***

### points

#### Get Signature

> **get** **points**(): readonly [`Position`](../type-aliases/Position.md)[]

The vertices placed so far.

##### Returns

readonly [`Position`](../type-aliases/Position.md)[]

## Methods

### cancel()

> **cancel**(): `void`

Abandon the shape.

#### Returns

`void`

***

### click()

> **click**(`p`, `minSeparationKm?`): [`CollectedShape`](../interfaces/CollectedShape.md)

Place a vertex. A click within `minSeparationKm` of the last vertex is ignored
— the two clicks of a double-click land on the same spot, and must not make a
zero-length edge. For a circle the second click finishes it and is returned.

#### Parameters

##### p

[`Position`](../type-aliases/Position.md)

##### minSeparationKm?

`number` = `0`

#### Returns

[`CollectedShape`](../interfaces/CollectedShape.md)

***

### finish()

> **finish**(): [`CollectedShape`](../interfaces/CollectedShape.md)

Finish the shape if it has enough vertices; `null` (and no change) if not.

#### Returns

[`CollectedShape`](../interfaces/CollectedShape.md)

***

### move()

> **move**(`p`): `void`

The pointer moved.

#### Parameters

##### p

[`Position`](../type-aliases/Position.md)

#### Returns

`void`

***

### preview()

> **preview**(): `object`

The shape as it would be if it finished now, pointer included — for the
dashed preview. `null` until there is something to show.

#### Returns

`object`

##### geometry

> **geometry**: `"polygon"` \| `"line"` \| `"point"`

##### points

> **points**: [`Position`](../type-aliases/Position.md)[]

##### radiusKm?

> `optional` **radiusKm?**: `number`

***

### undoLast()

> **undoLast**(): `void`

Drop the last vertex.

#### Returns

`void`
