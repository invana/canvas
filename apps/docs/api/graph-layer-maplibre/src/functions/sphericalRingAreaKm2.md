# Function: sphericalRingAreaKm2()

> **sphericalRingAreaKm2**(`ring`): `number`

Area of a ring on the sphere, km² (Chamberlain & Duquette's formula). Edges are
straight in longitude / latitude — which is how GeoJSON defines them, and, up to
a rhumb line, how a Web-Mercator canvas draws them — so a very large ring that
touches a pole is not meaningful. The ring may repeat its first point or not;
its direction does not matter (the result is positive).

## Parameters

### ring

readonly [`Position`](../type-aliases/Position.md)[]

## Returns

`number`
