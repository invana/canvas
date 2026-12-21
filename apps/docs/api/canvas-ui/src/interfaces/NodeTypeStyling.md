# Interface: NodeTypeStyling

Styling a host may set on one **node type**.

## Properties

### color?

> `optional` **color?**: `string`

CSS colour (`#rrggbb`) painted on every node of the type.

***

### labelKey?

> `optional` **labelKey?**: `string`

**Root-relative dot path** to the value that labels the node, instead of the
default label — `'id'`, `'type'`, `'data.name'`, `'data.meta.tier'`.

The same addressing `ColorByBehaviour.nodeValueKey` uses, and for the same
reason: a string path survives serialisation, so it can be persisted on the
canvas record and handed back. It also disambiguates a node's root `type`
from a `type` **key inside `data`** — both occur (`defaultNodeTypeOf` reads
`data.type` as a fallback), and a bare property name could not tell them
apart.

***

### size?

> `optional` **size?**: `number`

Node size (radius/diameter, host's convention) in canvas units.
