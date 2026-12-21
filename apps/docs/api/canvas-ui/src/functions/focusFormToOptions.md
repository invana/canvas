# Function: focusFormToOptions()

> **focusFormToOptions**(`f`): [`FocusOptions`](../interfaces/FocusOptions.md)

Inverse of [optionsToForm](focusOptionsToForm.md): fold the flat fields back to a serialisable
[FocusOptions](../interfaces/FocusOptions.md) patch. Only fields the form set are included, so the
result is safe to spread over the behaviour's current options on `setOptions`.
A blank `dimState` is kept (it means "never dim"); a blank `focusState` is
dropped (a focus always needs a state).

## Parameters

### f

[`FocusOptions`](../interfaces/FocusOptions.md)

## Returns

[`FocusOptions`](../interfaces/FocusOptions.md)
