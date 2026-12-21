# Type Alias: ToolbarOverride

> **ToolbarOverride** = `Partial`\<`Omit`\<[`ToolbarSpec`](../interfaces/ToolbarSpec.md), `"items"`\>\> & `object`

A toolbar as an override writes it: any fields to change, and items merged by key (strings and patches allowed).

## Type Declaration

### items?

> `optional` **items?**: [`ToolbarItemEntry`](ToolbarItemEntry.md)[]
