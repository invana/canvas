# Function: formToPanel()

> **formToPanel**(`state`, `descriptors?`, `widgetDescriptors?`): `object`

Map form state back to a panel spec, collecting JSON errors instead of
throwing. The caller submits only when `errors` stays empty.

## Parameters

### state

[`ToolbarFormState`](../interfaces/ToolbarFormState.md)

### descriptors?

[`CommandArgDescriptors`](../type-aliases/CommandArgDescriptors.md)

### widgetDescriptors?

[`WidgetOptionDescriptors`](../type-aliases/WidgetOptionDescriptors.md)

## Returns

`object`

### errors

> **errors**: [`ToolbarFormError`](../interfaces/ToolbarFormError.md)[]

### spec

> **spec**: [`ToolbarSpec`](../../../canvas/src/interfaces/ToolbarSpec.md)
