# Type Alias: LegendTallySpec

> **LegendTallySpec** = \{ `colorOf?`: (`node`, `layer`) => `string` \| `undefined`; `element`: `"node"`; `groupBy?`: (`node`) => `string` \| `undefined`; `kindOf?`: (`node`, `layer`) => `LegendSwatchKind` \| `undefined`; \} \| \{ `colorOf?`: (`edge`, `layer`) => `string` \| `undefined`; `element`: `"edge"`; `groupBy?`: (`edge`) => `string` \| `undefined`; `kindOf?`: (`edge`, `layer`) => `LegendSwatchKind` \| `undefined`; \}

How one legend section groups and colours the drawn elements of one kind.

## Union Members

### Type Literal

\{ `colorOf?`: (`node`, `layer`) => `string` \| `undefined`; `element`: `"node"`; `groupBy?`: (`node`) => `string` \| `undefined`; `kindOf?`: (`node`, `layer`) => `LegendSwatchKind` \| `undefined`; \}

#### colorOf?

> `optional` **colorOf?**: (`node`, `layer`) => `string` \| `undefined`

The colour a group's swatch wears, read from its first node.

##### Parameters

###### node

`GraphNode`

###### layer

`GraphLayer`

##### Returns

`string` \| `undefined`

#### element

> **element**: `"node"`

#### groupBy?

> `optional` **groupBy?**: (`node`) => `string` \| `undefined`

The node's group key; `undefined` leaves it out. Default its type.

##### Parameters

###### node

`GraphNode`

##### Returns

`string` \| `undefined`

#### kindOf?

> `optional` **kindOf?**: (`node`, `layer`) => `LegendSwatchKind` \| `undefined`

The swatch a group wears, read from its first node.

##### Parameters

###### node

`GraphNode`

###### layer

`GraphLayer`

##### Returns

`LegendSwatchKind` \| `undefined`

***

### Type Literal

\{ `colorOf?`: (`edge`, `layer`) => `string` \| `undefined`; `element`: `"edge"`; `groupBy?`: (`edge`) => `string` \| `undefined`; `kindOf?`: (`edge`, `layer`) => `LegendSwatchKind` \| `undefined`; \}

#### colorOf?

> `optional` **colorOf?**: (`edge`, `layer`) => `string` \| `undefined`

The colour a group's swatch wears, read from its first edge.

##### Parameters

###### edge

`GraphEdge`

###### layer

`GraphLayer`

##### Returns

`string` \| `undefined`

#### element

> **element**: `"edge"`

#### groupBy?

> `optional` **groupBy?**: (`edge`) => `string` \| `undefined`

The edge's group key; `undefined` leaves it out. Default its type.

##### Parameters

###### edge

`GraphEdge`

##### Returns

`string` \| `undefined`

#### kindOf?

> `optional` **kindOf?**: (`edge`, `layer`) => `LegendSwatchKind` \| `undefined`

The swatch a group wears, read from its first edge.

##### Parameters

###### edge

`GraphEdge`

###### layer

`GraphLayer`

##### Returns

`LegendSwatchKind` \| `undefined`
