# Function: entranceFormToOptions()

> **entranceFormToOptions**(`f`): [`EntranceOptions`](../interfaces/EntranceOptions.md)

Inverse of [optionsToForm](entranceOptionsToForm.md): fold the flat fields back to a serialisable
[EntranceOptions](../interfaces/EntranceOptions.md) patch. Only fields the form set are included (no
`undefined` keys), so the result is safe to spread over the behaviour's
current options on `setOptions`.

## Parameters

### f

[`EntranceFields`](../interfaces/EntranceFields.md)

## Returns

[`EntranceOptions`](../interfaces/EntranceOptions.md)
