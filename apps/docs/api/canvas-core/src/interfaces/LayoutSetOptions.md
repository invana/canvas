# Interface: LayoutSetOptions

How [Layout.setOptions](../classes/Layout.md#setoptions) applies a patch.

## Properties

### rerun?

> `optional` **rerun?**: `boolean`

Re-run a layout that has already run, so the change shows. Default `true`.
`false` when the same write is about to run the layout anyway — a canvas
passes it for the layout an `activeLayout` write names — so a switch is one
run, carrying that run's options.
