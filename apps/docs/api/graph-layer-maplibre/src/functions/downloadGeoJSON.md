# Function: downloadGeoJSON()

> **downloadGeoJSON**(`collection`, `name?`): `string`

Download a feature collection as a `.geojson` file. Returns the file name used.
`name` gets `.geojson` appended when it does not end in `.geojson` or `.json`.

## Parameters

### collection

[`GeoFeatureCollection`](../interfaces/GeoFeatureCollection.md)

### name?

`string` = `'features'`

## Returns

`string`
