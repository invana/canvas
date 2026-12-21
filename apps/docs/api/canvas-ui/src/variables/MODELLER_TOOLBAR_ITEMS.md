# Variable: MODELLER\_TOOLBAR\_ITEMS

> `const` **MODELLER\_TOOLBAR\_ITEMS**: readonly [`ToolbarItemSpec`](../../../canvas/src/type-aliases/ToolbarItemSpec.md)[]

Graph modelling: tool (select / add / connect / delete) · node shape (while
adding) · undo / redo · delete selection · clear · fit. The tool works on any
`GraphCanvas`; draw behaviours follow it through their `modes`. Undo and
delete are built into `GraphCanvas`. Give the shape picker its kinds by key:
`{ key: 'node-kind', args: { kinds: { circle: 'Circle', … } } }`.
