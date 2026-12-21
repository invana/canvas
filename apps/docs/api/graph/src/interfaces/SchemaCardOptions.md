# Interface: SchemaCardOptions

Options for [schemaCardStructure](../functions/schemaCardStructure.md).

## Properties

### maxRows?

> `optional` **maxRows?**: `number`

The most property rows drawn. Past it the card ends with a muted
`+ n more properties` row; at or under it, with `n properties`. Left out,
every property has a row and there is no count row; set to `undefined`
explicitly to lift a default cap a host merges under its own options (the
Modeller's Schema level caps at 5).

***

### subtitle?

> `optional` **subtitle?**: `string`

The line under the name; `{data.x}` is interpolated from the record.
Left out, the card has no subtitle.
