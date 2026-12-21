# Function: compileSimple()

> **compileSimple**(`struct`, `styling`, `bindings`, `node`, `palette`, `icons?`): `Partial`\<[`NodeStyle`](../interfaces/NodeStyle.md)\>

Compile a simple structure into label + shape + fill/stroke style fields.

## Parameters

### struct

[`SimpleStructure`](../interfaces/SimpleStructure.md)

### styling

[`NodeStylingTemplate`](../interfaces/NodeStylingTemplate.md)

### bindings

`Record`\<`string`, `string`\>

### node

[`GraphNode`](../interfaces/GraphNode.md)

### palette

`RolePalette`

### icons?

[`IconLookup`](../type-aliases/IconLookup.md)

## Returns

`Partial`\<[`NodeStyle`](../interfaces/NodeStyle.md)\>
