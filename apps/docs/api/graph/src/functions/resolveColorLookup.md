# Function: resolveColorLookup()

> **resolveColorLookup**(`lookup`, `node`, `palette`, `fallbackBind?`): `number`

A colour [ValueLookup](../interfaces/ValueLookup.md) against a record and the palette: the `map`
first, then the categorical slot, then `bands`, then `fallback`.

## Parameters

### lookup

[`ValueLookup`](../interfaces/ValueLookup.md)\<[`TemplateColor`](../type-aliases/TemplateColor.md)\>

### node

[`GraphNode`](../interfaces/GraphNode.md)

### palette

`RolePalette`

### fallbackBind?

`string`

## Returns

`number`
