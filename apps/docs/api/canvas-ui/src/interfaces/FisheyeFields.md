# Interface: FisheyeFields

Flat form-field shape the `@invana/forms` generator renders. Differs from
[FisheyeOptions](FisheyeOptions.md) where a form can't hold the value directly: modifiers
use `'none'` for `null`, `maxRadius` uses `0` for `null` (auto), and colours
are hex strings.

## Properties

### distortion?

> `optional` **distortion?**: `number`

***

### distortionWheelModifier?

> `optional` **distortionWheelModifier?**: `FisheyeWheelModifierField`

***

### lensFillAlpha?

> `optional` **lensFillAlpha?**: `number`

***

### lensFillColor?

> `optional` **lensFillColor?**: `string`

***

### lensStrokeColor?

> `optional` **lensStrokeColor?**: `string`

***

### lensStrokeWidth?

> `optional` **lensStrokeWidth?**: `number`

***

### maxDistortion?

> `optional` **maxDistortion?**: `number`

***

### maxRadius?

> `optional` **maxRadius?**: `number`

***

### minDistortion?

> `optional` **minDistortion?**: `number`

***

### minRadius?

> `optional` **minRadius?**: `number`

***

### nodeScale?

> `optional` **nodeScale?**: `number`

***

### radius?

> `optional` **radius?**: `number`

***

### radiusWheelModifier?

> `optional` **radiusWheelModifier?**: `FisheyeWheelModifierField`

***

### showLabels?

> `optional` **showLabels?**: `boolean`

***

### trigger?

> `optional` **trigger?**: `FisheyeTrigger`
