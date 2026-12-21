# Function: worldUnitsPerMetre()

> **worldUnitsPerMetre**(`lat`): `number`

World units covered by one metre of ground at `lat`. Web mercator stretches both
axes by `1 / cos(lat)` (it is conformal), so one factor serves any direction and
a compass course maps to the same angle on the canvas.

## Parameters

### lat

`number`

## Returns

`number`
