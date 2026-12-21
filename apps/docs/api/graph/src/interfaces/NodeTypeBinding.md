# Interface: NodeTypeBinding

Ties a node *type* to a structure + styling + slot→data bindings.

## Properties

### bindings

> **bindings**: `Record`\<`string`, `string`\>

Slot name → dotted data path (`'data.name'`, `'type'`).

***

### fields?

> `optional` **fields?**: `object`[]

Optional host-provided field schema for editor pickers.

#### key

> **key**: `string`

#### label

> **label**: `string`

***

### states?

> `optional` **states?**: `Record`\<`string`, \{ `label?`: `string`; \}\>

Per-**state** overrides for nodes of this type — what a layer-level state
overlay cannot do, because that one is shared by every type.

`label` is a template — `'{data.name}\n{data.description}'` — filled from
the record whenever the state is active (e.g. written by
`ZoomStateBehaviour`), so the text a zoom tier shows can differ per type and
live in config. Applied after the layer's overlay and before the node's own.

***

### structure

> **structure**: `string`

Name of the [NodeStructureTemplate](../type-aliases/NodeStructureTemplate.md) to use.

***

### styling

> **styling**: `string`

Name of the [NodeStylingTemplate](NodeStylingTemplate.md) to use.
