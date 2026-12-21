# Function: hoverActivateOptionsToForm()

> **hoverActivateOptionsToForm**(`o?`): [`HoverActivateFields`](../interfaces/HoverActivateFields.md)

Map a `HoverActivateBehaviourOptions`-shaped patch to the flat
[HoverActivateFields](../interfaces/HoverActivateFields.md) the `@invana/forms` generator renders.

The two exclusion lists are the one encoding that happens here: `string[]`
in, comma-separated text out, because the form generator has no list field.
Everything else is a straight passthrough.

## Parameters

### o?

[`HoverActivateOptions`](../interfaces/HoverActivateOptions.md) = `{}`

## Returns

[`HoverActivateFields`](../interfaces/HoverActivateFields.md)
