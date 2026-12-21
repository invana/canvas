# Interface: AppSpec

The app's JSON: its defaults, or a host's overrides of them.

## Properties

### defaultPanel?

> `optional` **defaultPanel?**: `string`

The panel open when the app opens. Default none.

***

### layout?

> `optional` **layout?**: [`AppLayout`](../type-aliases/AppLayout.md)

Default `'framed'`.

***

### left?

> `optional` **left?**: [`AppLeft`](AppLeft.md)

The left section, e.g. a designer's template list. Off by default; `null` in an override removes it.

***

### menus?

> `optional` **menus?**: `AppMenus`

The right-click menus — the canvas, a node, an edge, a selection — each merged by key.

***

### panels?

> `optional` **panels?**: [`PanelEntry`](../type-aliases/PanelEntry.md)[]

The panels the app can open, in rail order. Merged by `id`.

***

### regions?

> `optional` **regions?**: `Partial`\<`Record`\<[`ToolbarRegion`](../../../canvas/src/type-aliases/ToolbarRegion.md), [`RegionToolbar`](../type-aliases/RegionToolbar.md) \| `null`\>\>

A toolbar per region, by region name. Its items merge by key over the
defaults'; `null` removes the region's toolbar. A region with `rail: true`
and no items lists the app's panels.
