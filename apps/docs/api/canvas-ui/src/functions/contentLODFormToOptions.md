# Function: contentLODFormToOptions()

> **contentLODFormToOptions**(`f`): [`ContentLODOptions`](../interfaces/ContentLODOptions.md)

Inverse of [optionsToForm](contentLODOptionsToForm.md): fold the flat fields back to a serialisable
[ContentLODOptions](../interfaces/ContentLODOptions.md) patch. Fields the form never set are omitted, so the
result is safe to spread over the behaviour's current options on `setOptions`.
A cleared `maxZoom` arrives as `0` and is sent as `null` (no upper bound) —
`0` would hide the content at every zoom.

## Parameters

### f

[`ContentLODFields`](../interfaces/ContentLODFields.md)

## Returns

[`ContentLODOptions`](../interfaces/ContentLODOptions.md)
