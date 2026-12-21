# Function: useLegendTally()

> **useLegendTally**(`canvas`, `layerId`, `specs`): [`LegendTallyRow`](../interfaces/LegendTallyRow.md)[][]

Count the drawn nodes and edges of `layerId` on `canvas`, live — one list of
rows per spec, in the order given, each largest first.

`specs` are read on every rebuild through a ref, so a host may pass fresh
functions each render without resubscribing.

## Parameters

### canvas

`GraphCanvas`

### layerId

`string`

### specs

readonly [`LegendTallySpec`](../type-aliases/LegendTallySpec.md)[]

## Returns

[`LegendTallyRow`](../interfaces/LegendTallyRow.md)[][]
