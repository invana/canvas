# Variable: MODELLER\_MENUS

> `const` **MODELLER\_MENUS**: `Required`\<[`SpecStore`](../../../canvas/src/variables/SpecStore.md)\>

The board's right-click menus, as item-catalog keys: a type, an edge type, a
selection and the canvas. They change nothing in the schema — the board draws
what the host's `data` says — so a host adds the verbs that write (a delete from
the draft, a connect from here, an open of the type's page) by key through
`overrides.menus`, running its own commands.

| Menu | Rows |
|---|---|
| type | Inspect · Centre on it · Pin · Hide · Copy id |
| edge type | Inspect · Select its two ends · Hide |
| selection | Pin all · Hide · Clear selection |
| canvas | Node type here (with `addType`) · Layout… · Detail ▸ · Edges ▸ · Fit to screen · Collapse / Expand every model · Undo · Redo · Present · Minimap · Background grid · Highlight neighbours · Lock the view · Export… |

A row whose command is not registered is left out: *Node type here* shows
only when the host passes `addType`, *Present* only on the floating board.
