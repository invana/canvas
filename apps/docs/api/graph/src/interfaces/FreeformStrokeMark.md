# Interface: FreeformStrokeMark

A record-driven mark on a [FreeformStructure](FreeformStructure.md)'s silhouette — a staged
type's `added` / `changed` border. While [lookup](#lookup) resolves, its colour
wins over the structure's own stroke, drawn [width](#width) wide and dashed by
whatever [dash](#dash) resolves to on the same record (solid when it resolves
to nothing). A record the lookup does not match keeps the structure's stroke.

## Properties

### dash?

> `optional` **dash?**: [`ValueLookup`](ValueLookup.md)\<readonly \[`number`, `number`\]\>

`[dash, gap]` while marked, read off the record — `{ bind: 'data.change', map: { added: [5, 4] } }`.

***

### lookup

> **lookup**: [`ValueLookup`](ValueLookup.md)\<[`TemplateColor`](../type-aliases/TemplateColor.md)\>

The mark's colour, read off the record — `{ bind: 'data.change', map: { added: 0x22c55e } }`.

***

### width?

> `optional` **width?**: `number`

Stroke width while marked. Default the structure's `strokeWidth`.
