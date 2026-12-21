# Function: fitTransform()

> **fitTransform**(`rect`, `screen`, `padding`, `__namedParameters?`): `object`

The camera transform that fits `rect` into a `screen` of that size, inside
`padding` plus [FitViewOptions.insets](../interfaces/FitViewOptions.md#insets) on each side: the zoom that
fits, capped at `maxZoom` and floored at `minZoom`, centred in the inset
area. Below the floor the content no longer fits: on each axis it overflows,
`align: 'start'` puts its near edge at the inset edge instead of centring it.
With no insets it is exactly the centred fit a plain padding gives. Not
clamped to a camera's own limits.

## Parameters

### rect

[`Rect`](../../../renderer-pixijs/src/interfaces/Rect.md)

### screen

#### height

`number`

#### width

`number`

### padding

`number`

### \_\_namedParameters?

[`FitViewOptions`](../interfaces/FitViewOptions.md)

## Returns

`object`

### x

> **x**: `number`

### y

> **y**: `number`

### zoom

> **zoom**: `number`
