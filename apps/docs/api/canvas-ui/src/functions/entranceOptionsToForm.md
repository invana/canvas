# Function: entranceOptionsToForm()

> **entranceOptionsToForm**(`o?`): [`EntranceFields`](../interfaces/EntranceFields.md)

Map an `EntranceBehaviourOptions`-shaped patch to the flat
[EntranceFields](../interfaces/EntranceFields.md) the `@invana/forms` generator renders. The engine's
options are already flat, so this is a straight projection of the editable
subset — the base fields (`id` / `targetLayerId` / `enabled`) are dropped.

## Parameters

### o?

[`EntranceOptions`](../interfaces/EntranceOptions.md) = `{}`

## Returns

[`EntranceFields`](../interfaces/EntranceFields.md)
