# Interface: BackgroundLayerFields

Flat form-field shape: [BackgroundLayerOptions](BackgroundLayerOptions.md) plus the two
form-only `*Source` selects that stand in for the `'inherit'` sentinel, which
a colour swatch cannot represent. `mapping.ts` folds them back.

## Extends

- [`BackgroundLayerOptions`](BackgroundLayerOptions.md)

## Properties

### alpha?

> `optional` **alpha?**: `number`

#### Inherited from

[`BackgroundLayerOptions`](BackgroundLayerOptions.md).[`alpha`](BackgroundLayerOptions.md#alpha)

***

### backgroundColor?

> `optional` **backgroundColor?**: `string`

Solid backdrop colour, or `'inherit'` to follow the theme's surface role.

#### Inherited from

[`BackgroundLayerOptions`](BackgroundLayerOptions.md).[`backgroundColor`](BackgroundLayerOptions.md#backgroundcolor)

***

### backgroundColorSource?

> `optional` **backgroundColorSource?**: [`BackgroundColorSource`](../type-aliases/BackgroundColorSource.md)

Whether [BackgroundLayerOptions.backgroundColor](#backgroundcolor) is themed or pinned.

***

### color?

> `optional` **color?**: `string`

Pattern foreground colour, or `'inherit'` to follow the theme's pattern role.

#### Inherited from

[`BackgroundLayerOptions`](BackgroundLayerOptions.md).[`color`](BackgroundLayerOptions.md#color)

***

### colorSource?

> `optional` **colorSource?**: [`BackgroundColorSource`](../type-aliases/BackgroundColorSource.md)

Whether [BackgroundLayerOptions.color](#color) is themed or pinned.

***

### followCamera?

> `optional` **followCamera?**: `boolean`

#### Inherited from

[`BackgroundLayerOptions`](BackgroundLayerOptions.md).[`followCamera`](BackgroundLayerOptions.md#followcamera)

***

### hidePatternBelowZoom?

> `optional` **hidePatternBelowZoom?**: `number`

Camera scale below which the pattern is hidden. `0` disables the cutoff.

#### Inherited from

[`BackgroundLayerOptions`](BackgroundLayerOptions.md).[`hidePatternBelowZoom`](BackgroundLayerOptions.md#hidepatternbelowzoom)

***

### mode?

> `optional` **mode?**: [`BackgroundMode`](../type-aliases/BackgroundMode.md)

#### Inherited from

[`BackgroundLayerOptions`](BackgroundLayerOptions.md).[`mode`](BackgroundLayerOptions.md#mode)

***

### patternRole?

> `optional` **patternRole?**: `string`

#### Inherited from

[`BackgroundLayerOptions`](BackgroundLayerOptions.md).[`patternRole`](BackgroundLayerOptions.md#patternrole)

***

### patternType?

> `optional` **patternType?**: [`BackgroundPatternType`](../type-aliases/BackgroundPatternType.md)

#### Inherited from

[`BackgroundLayerOptions`](BackgroundLayerOptions.md).[`patternType`](BackgroundLayerOptions.md#patterntype)

***

### size?

> `optional` **size?**: `number`

#### Inherited from

[`BackgroundLayerOptions`](BackgroundLayerOptions.md).[`size`](BackgroundLayerOptions.md#size)

***

### spacing?

> `optional` **spacing?**: `number`

#### Inherited from

[`BackgroundLayerOptions`](BackgroundLayerOptions.md).[`spacing`](BackgroundLayerOptions.md#spacing)

***

### surfaceRole?

> `optional` **surfaceRole?**: `string`

#### Inherited from

[`BackgroundLayerOptions`](BackgroundLayerOptions.md).[`surfaceRole`](BackgroundLayerOptions.md#surfacerole)

***

### type?

> `optional` **type?**: [`BackgroundType`](../type-aliases/BackgroundType.md)

#### Inherited from

[`BackgroundLayerOptions`](BackgroundLayerOptions.md).[`type`](BackgroundLayerOptions.md#type)
