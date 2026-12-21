# Interface: LayoutGeometry

The edge geometry one layout run produced — written with
`GraphLayer.setLayoutGeometry`, never stored on the edges.

## Properties

### frame?

> `readonly` `optional` **frame?**: [`LayoutFrame`](LayoutFrame.md)

***

### routes?

> `readonly` `optional` **routes?**: `ReadonlyMap`\<`string`, [`LayoutRoute`](LayoutRoute.md)\>

Routes by edge id. An edge with no entry draws as its style says.
