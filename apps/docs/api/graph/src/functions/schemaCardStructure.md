# Function: schemaCardStructure()

> **schemaCardStructure**(`name`, `data`, `opts?`): [`FreeformStructure`](../interfaces/FreeformStructure.md)

One type's schema card, named `name`, with a row per property of `data`.
The height grows with the row count.

## Parameters

### name

`string`

### data

`Pick`\<[`SchemaTypeData`](../interfaces/SchemaTypeData.md), `"properties"`\>

### opts?

[`SchemaCardOptions`](../interfaces/SchemaCardOptions.md) = `{}`

## Returns

[`FreeformStructure`](../interfaces/FreeformStructure.md)
