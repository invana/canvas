# Type Alias: DeltaRecord

> **DeltaRecord** = `object` & `Record`\<`string`, `unknown`\>

A record in a playbook step's [Delta](../interfaces/Delta.md): an id plus whatever fields the
source's records carry (`type`, `data`, `source` / `target` …). Open, because
the vocabulary is domain-free; the source checks the shape when it applies.

## Type Declaration

### id

> **id**: `string`
