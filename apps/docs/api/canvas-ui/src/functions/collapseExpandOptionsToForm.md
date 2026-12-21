# Function: collapseExpandOptionsToForm()

> **collapseExpandOptionsToForm**(`o?`): [`CollapseExpandFields`](../interfaces/CollapseExpandFields.md)

Map a `CollapseExpandBehaviourOptions`-shaped patch to the flat
[CollapseExpandFields](../interfaces/CollapseExpandFields.md). The options are plain values, so this is a
straight copy — each falls back to the engine's default so an unset option
still renders in its effective state.

## Parameters

### o?

[`CollapseExpandOptions`](../interfaces/CollapseExpandOptions.md) = `{}`

## Returns

[`CollapseExpandFields`](../interfaces/CollapseExpandFields.md)
