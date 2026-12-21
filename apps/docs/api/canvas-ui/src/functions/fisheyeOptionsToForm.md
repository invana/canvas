# Function: fisheyeOptionsToForm()

> **fisheyeOptionsToForm**(`o?`): [`FisheyeFields`](../interfaces/FisheyeFields.md)

Map a `FisheyeBehaviourOptions`-shaped patch to the flat [FisheyeFields](../interfaces/FisheyeFields.md)
the `@invana/forms` generator renders: modifiers `null` → `'none'`,
`maxRadius: null` (auto) → `0`, colours → hex strings.

## Parameters

### o?

[`FisheyeOptions`](../interfaces/FisheyeOptions.md) = `{}`

## Returns

[`FisheyeFields`](../interfaces/FisheyeFields.md)
