# Interface: FisheyeBehaviourOptions

Constructor options for [FisheyeBehaviour](../classes/FisheyeBehaviour.md). Flat and JSON-serialisable.

## Extends

- [`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md)

## Properties

### distortion?

> `optional` **distortion?**: `number`

Distortion factor `d` — `0` = none, larger spreads the focus more. Default `1.5`.

***

### distortionWheelModifier?

> `optional` **distortionWheelModifier?**: [`FisheyeWheelModifier`](../type-aliases/FisheyeWheelModifier.md)

Modifier that makes the wheel adjust the distortion; `null` disables. Default `'shift'`.

***

### enabled?

> `optional` **enabled?**: `boolean`

Default `false` — the developer explicitly enables.

#### Inherited from

[`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md).[`enabled`](../../../canvas/src/interfaces/BehaviourOptions.md#enabled)

***

### id

> **id**: `string`

#### Inherited from

[`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md).[`id`](../../../canvas/src/interfaces/BehaviourOptions.md#id)

***

### lensFillAlpha?

> `optional` **lensFillAlpha?**: `number`

Lens disc fill alpha (`0` = no fill). Default `0.08`.

***

### lensFillColor?

> `optional` **lensFillColor?**: `number`

Lens disc fill colour. Default `0x94a3b8`.

***

### lensStrokeColor?

> `optional` **lensStrokeColor?**: `number`

Lens ring colour. Default `0x64748b`.

***

### lensStrokeWidth?

> `optional` **lensStrokeWidth?**: `number`

Lens ring width in screen pixels. Default `2`.

***

### maxDistortion?

> `optional` **maxDistortion?**: `number`

Upper clamp for [distortion](#distortion). Default `5`.

***

### maxRadius?

> `optional` **maxRadius?**: `number`

Upper clamp for [radius](#radius); `null` = half the canvas's shorter side. Default `null`.

***

### minDistortion?

> `optional` **minDistortion?**: `number`

Lower clamp for [distortion](#distortion). Default `0`.

***

### minRadius?

> `optional` **minRadius?**: `number`

Lower clamp for [radius](#radius). Default `20`.

***

### modes?

> `optional` **modes?**: readonly `string`[]

Interaction modes (`view.interaction.viewMode` values) this behaviour is live
in. Omitted = every mode. An enabled behaviour outside its modes is
suspended — its `onDisable` runs, `enabled` is unchanged — and resumes when
the mode comes back. E.g. `modes: ['connect']` on an edge-drawing behaviour
makes the modeller's Connect tool switch it on and off with no host wiring.
A `'!'` entry excludes a mode: `modes: ['!hand']` is live in every mode but
`'hand'`. Positive and `'!'` entries combine — listed modes, minus the
excluded ones.

#### Inherited from

[`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md).[`modes`](../../../canvas/src/interfaces/BehaviourOptions.md#modes)

***

### nodeScale?

> `optional` **nodeScale?**: `number`

Node size multiplier at the lens centre, easing to `1` at the rim. `1` = no enlargement. Default `1.5`.

***

### radius?

> `optional` **radius?**: `number`

Lens radius in **screen pixels** (same apparent size at any zoom). Default `120`.

***

### radiusWheelModifier?

> `optional` **radiusWheelModifier?**: [`FisheyeWheelModifier`](../type-aliases/FisheyeWheelModifier.md)

Modifier that makes the wheel adjust the radius; `null` disables. Default `'alt'`.

***

### shortcuts?

> `optional` **shortcuts?**: readonly `string`[]

Gesture identifiers this behaviour claims. Used by `BehaviourRegistry`
for conflict warnings. Format is convention-free (`'shift+drag'`,
`'wheel+ctrl'`, `'rclick'`); registries match strings as-is.

#### Inherited from

[`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md).[`shortcuts`](../../../canvas/src/interfaces/BehaviourOptions.md#shortcuts)

***

### showLabels?

> `optional` **showLabels?**: `boolean`

Force labels visible for nodes inside the lens (beats text LOD and label collision). Default `true`.

***

### targetLayerId

> **targetLayerId**: `string`

Required — the `GraphLayer` id whose nodes the lens distorts.

#### Overrides

[`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md).[`targetLayerId`](../../../canvas/src/interfaces/BehaviourOptions.md#targetlayerid)

***

### trigger?

> `optional` **trigger?**: [`FisheyeTrigger`](../type-aliases/FisheyeTrigger.md)

How the lens moves. Default `'pointermove'`.
