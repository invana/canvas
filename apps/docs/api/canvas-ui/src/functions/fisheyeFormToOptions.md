# Function: fisheyeFormToOptions()

> **fisheyeFormToOptions**(`f`): [`FisheyeOptions`](../interfaces/FisheyeOptions.md)

Inverse of [optionsToForm](fisheyeOptionsToForm.md): fold the flat fields back to a serialisable
[FisheyeOptions](../interfaces/FisheyeOptions.md) patch. Only fields the form set are included (no
`undefined` keys), so the result is safe to spread over the behaviour's
current options on `setOptions`.

## Parameters

### f

[`FisheyeFields`](../interfaces/FisheyeFields.md)

## Returns

[`FisheyeOptions`](../interfaces/FisheyeOptions.md)
