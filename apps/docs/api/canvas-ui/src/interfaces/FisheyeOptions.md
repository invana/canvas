# Interface: FisheyeOptions

The subset of `FisheyeBehaviourOptions` this editor produces — a serialisable
patch. The base `id` / `targetLayerId` / `enabled` / `shortcuts` fields are
out of scope.

## Properties

### distortion?

> `optional` **distortion?**: `number`

Distortion factor; `0` = none. Default `1.5`.

***

### distortionWheelModifier?

> `optional` **distortionWheelModifier?**: `FisheyeWheelModifier`

`null` disables wheel-adjusting the distortion. Default `'shift'`.

***

### lensFillAlpha?

> `optional` **lensFillAlpha?**: `number`

***

### lensFillColor?

> `optional` **lensFillColor?**: `number`

***

### lensStrokeColor?

> `optional` **lensStrokeColor?**: `number`

***

### lensStrokeWidth?

> `optional` **lensStrokeWidth?**: `number`

***

### maxDistortion?

> `optional` **maxDistortion?**: `number`

***

### maxRadius?

> `optional` **maxRadius?**: `number`

`null` = half the canvas's shorter side.

***

### minDistortion?

> `optional` **minDistortion?**: `number`

***

### minRadius?

> `optional` **minRadius?**: `number`

***

### nodeScale?

> `optional` **nodeScale?**: `number`

Size multiplier at the lens centre. Default `1.5`.

***

### radius?

> `optional` **radius?**: `number`

Lens radius in screen pixels. Default `120`.

***

### radiusWheelModifier?

> `optional` **radiusWheelModifier?**: `FisheyeWheelModifier`

`null` disables wheel-adjusting the radius. Default `'alt'`.

***

### showLabels?

> `optional` **showLabels?**: `boolean`

Force labels visible inside the lens. Default `true`.

***

### trigger?

> `optional` **trigger?**: `FisheyeTrigger`
