# Type Alias: GeoFeatureOp

> **GeoFeatureOp** = \{ `feature`: [`GeoFeature`](../interfaces/GeoFeature.md); `index`: `number`; `kind`: `"add"`; \} \| \{ `feature`: [`GeoFeature`](../interfaces/GeoFeature.md); `index`: `number`; `kind`: `"remove"`; \} \| \{ `after`: [`GeoFeature`](../interfaces/GeoFeature.md); `before`: [`GeoFeature`](../interfaces/GeoFeature.md); `id`: `string`; `kind`: `"update"`; \}

One recorded edit — what the operation log replays forward and back.
