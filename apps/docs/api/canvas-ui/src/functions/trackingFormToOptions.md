# Function: trackingFormToOptions()

> **trackingFormToOptions**(`f`): [`TrackingOptions`](../interfaces/TrackingOptions.md)

Inverse of [optionsToForm](trackingOptionsToForm.md). Only fields the form set are included, so the
result is safe to spread over the behaviour's options. An empty `courseKey`
means "write no heading" (`null`); an empty follow id means "follow nothing".

## Parameters

### f

[`TrackingFields`](../interfaces/TrackingFields.md)

## Returns

[`TrackingOptions`](../interfaces/TrackingOptions.md)
