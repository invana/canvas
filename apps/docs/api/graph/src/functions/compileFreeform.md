# Function: compileFreeform()

> **compileFreeform**(`struct`, `node`, `palette`, `icons?`): `Partial`\<[`NodeStyle`](../interfaces/NodeStyle.md)\>

Compile a [FreeformStructure](../interfaces/FreeformStructure.md) into a `composite` shape. Element
coordinates are already absolute (the designer canvas is 1:1 with the card),
so this is a direct map: bind text to data, resolve every colour role against
the palette, and emit one [CompositePart](../../../canvas/src/variables/SpecStore.md) per element. Self-contained —
no styling/binding template needed.

An `icon` element whose id `icons` holds draws from the layer's icon set (no
network); any other id is fetched from iconify.

## Parameters

### struct

[`FreeformStructure`](../interfaces/FreeformStructure.md)

### node

[`GraphNode`](../interfaces/GraphNode.md)

### palette

`RolePalette`

### icons?

[`IconLookup`](../type-aliases/IconLookup.md)

## Returns

`Partial`\<[`NodeStyle`](../interfaces/NodeStyle.md)\>
