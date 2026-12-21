# Function: annotationTemplates()

> **annotationTemplates**(`colors`): `object`

The templates a layer takes to draw annotation elements, in `colors` — merge
them with `layer.setOptions(annotationTemplates(colors))`.

## Parameters

### colors

`Readonly`\<`Record`\<[`AnnotationColorName`](../type-aliases/AnnotationColorName.md), `number`\>\>

## Returns

`object`

### nodeStructureTemplates

> **nodeStructureTemplates**: [`NodeStructureRegistry`](../type-aliases/NodeStructureRegistry.md)

### nodeStylingTemplates

> **nodeStylingTemplates**: [`NodeStylingRegistry`](../type-aliases/NodeStylingRegistry.md)

### nodeTypes

> **nodeTypes**: [`NodeTypeRegistry`](../type-aliases/NodeTypeRegistry.md)
