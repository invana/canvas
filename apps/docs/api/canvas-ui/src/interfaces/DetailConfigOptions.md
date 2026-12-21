# Interface: DetailConfigOptions

## Extended by

- [`UseDetailTemplatesOptions`](UseDetailTemplatesOptions.md)

## Properties

### layerId?

> `optional` **layerId?**: `string`

The graph layer the bindings live on. Default `'graph'`.

***

### structures?

> `optional` **structures?**: `Record`\<`string`, [`DetailStructureBuilder`](../type-aliases/DetailStructureBuilder.md)\>

Per-type structure builders, by the prefix before `:*`.

***

### wildcard?

> `optional` **wildcard?**: `string`

The node type that stands for "every other type". Default `'*'`.
