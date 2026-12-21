# Interface: SchemaTypeData

A schema type's `node.data`, as the schema card and hover card read it.

## Properties

### change?

> `optional` **change?**: `"added"` \| `"changed"`

What the host's draft does to the type, host-passed: `added` draws a green
`added` chip and a dashed green border, `changed` an amber chip and border.
Left out, the card wears its hue.

***

### description?

> `optional` **description?**: `string`

***

### frame?

> `optional` **frame?**: `string`

The frame (model, schema) the type sits in — the default subtitle.

***

### hue?

> `optional` **hue?**: `number`

A 1-based slot of the theme's categorical ramp.

***

### icon?

> `optional` **icon?**: `string`

`lucide/<name>` — an iconify id.

***

### label

> **label**: `string`

***

### properties

> **properties**: [`SchemaCardProperty`](SchemaCardProperty.md)[]
