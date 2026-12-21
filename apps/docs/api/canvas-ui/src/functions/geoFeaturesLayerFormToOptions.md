# Function: geoFeaturesLayerFormToOptions()

> **geoFeaturesLayerFormToOptions**(`f`): [`GeoFeaturesLayerOptions`](../interfaces/GeoFeaturesLayerOptions.md)

Inverse of [optionsToForm](geoFeaturesLayerOptionsToForm.md): only fields the form set are included (no
`undefined` keys), and a kind's style group is rebuilt only when one of its
fields is set.

## Parameters

### f

[`GeoFeaturesLayerFields`](../interfaces/GeoFeaturesLayerFields.md)

## Returns

[`GeoFeaturesLayerOptions`](../interfaces/GeoFeaturesLayerOptions.md)
