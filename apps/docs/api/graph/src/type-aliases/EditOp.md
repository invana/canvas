# Type Alias: EditOp

> **EditOp** = \{ `op`: `"add_node"`; `properties`: `Record`\<`string`, `unknown`\>; `ref`: `string`; `type`: `string`; \} \| \{ `op`: `"add_edge"`; `properties`: `Record`\<`string`, `unknown`\>; `ref`: `string`; `source`: `string`; `target`: `string`; `type`: `string`; \} \| \{ `from_type?`: `string`; `id`: `string`; `op`: `"update_node"`; `set`: `Record`\<`string`, `unknown`\>; `type`: `string`; `unset`: `string`[]; \} \| \{ `id`: `string`; `op`: `"update_edge"`; `set`: `Record`\<`string`, `unknown`\>; `type`: `string`; `unset`: `string`[]; \} \| \{ `id`: `string`; `op`: `"delete_node"`; `type`: `string`; \} \| \{ `id`: `string`; `op`: `"delete_edge"`; `type`: `string`; \}

One edit, in the order a backend applies them.
