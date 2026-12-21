# Interface: ToolbarSpec

A toolbar — pure JSON, stored in `CanvasView.definition.toolbars`
keyed by id. Floats over the canvas by default; its [region](#region) can put it
in the app's header or footer instead.

## Properties

### align?

> `optional` **align?**: `"center"` \| `"start"` \| `"end"`

Where the items sit along the panel's flow. Default `'start'`.

***

### collapsed?

> `optional` **collapsed?**: `boolean`

With [collapsible](#collapsible): start folded. Default `false`.

***

### collapsible?

> `optional` **collapsible?**: `object`

Let the panel fold down to a few of its items — the "tools off" row. A
trailing *Hide the tools* control folds it to the items whose `key` is in
`keep`, followed by *Show the tools*, which opens it again. Whether it is
folded is the viewer's, held by the drawing surface; [collapsed](#collapsed)
only says how it starts.

#### hideLabel?

> `optional` **hideLabel?**: `string`

Default `Hide the tools`.

#### hides?

> `optional` **hides?**: `string`[]

Ids of other panels hidden while this one is folded — "nothing else floats".

#### keep

> **keep**: `string`[]

Keys of the items that stay while folded, in their order in `items`.

#### showLabel?

> `optional` **showLabel?**: `string`

Default `Show the tools`.

***

### display?

> `optional` **display?**: `"text"` \| `"icon"` \| `"icon-text"`

How items draw their face: the icon alone, the icon and its text, or the
text alone. An item with no icon always shows its text. Default `'icon'`.

***

### fade?

> `optional` **fade?**: `"idle"`

`'idle'` fades the panel while the pointer rests over the board and brings it
back on any movement — chrome that should not compete with the drawing
(Focus, Present). Default: always shown.

***

### insets?

> `optional` **insets?**: [`ToolbarInsets`](ToolbarInsets.md)

Exact insets from the canvas edges, in place of the region's anchor — for a
custom layout. Only for a region over the canvas.

***

### items

> **items**: [`ToolbarItemSpec`](../type-aliases/ToolbarItemSpec.md)[]

The panel's items, in order.

***

### kind

> **kind**: `"toolbar"`

Stable discriminator for tooling (the Studio's editor lookup).

***

### modes?

> `optional` **modes?**: `string`[]

The app modes the panel shows in — the `app.mode` command's value, a
viewer's choice that is never saved with the board. Default: every mode. A
board with no modes shows it.

***

### offset?

> `optional` **offset?**: `number` \| \{ `x`: `number`; `y`: `number`; \}

Distance from the anchored edges for a region over the canvas, in px — one
number for both axes or `{ x, y }`. Ignored with [insets](#insets) and in the
header / footer. Default `8`.

***

### orientation?

> `optional` **orientation?**: `"horizontal"` \| `"vertical"`

Item flow. Default: `'vertical'` for the `left` / `right` anchors,
`'horizontal'` everywhere else.

***

### rail?

> `optional` **rail?**: `boolean`

A panel rail: its `panel` items open their panel beside it, one open at a
time. Default `false`.

***

### region?

> `optional` **region?**: [`ToolbarRegion`](../type-aliases/ToolbarRegion.md)

Where it sits. Default `'top-left'`. A `header-*` / `footer-*` region is
drawn by a shell that renders those rows (`GraphCanvasApp`, or
`<RegionToolbars>` in a custom shell); `<Toolbars>` draws the rest.

***

### size?

> `optional` **size?**: `"sm"` \| `"md"`

Item size: `'sm'` (28px) or `'md'` (32px). Default `'sm'`.

***

### stretch?

> `optional` **stretch?**: `boolean`

Stretch along the anchored edge — full height for `left` / `right`, full
width for `top` / `bottom`. Ignored for corners, `center` and insets.
Default `false`.

***

### surface?

> `optional` **surface?**: `boolean` \| `"hairline"`

The panel's surface. `true` draws the card (background, border, shadow);
`'hairline'` a border hairline on a translucent background, no shadow — the
light toolbar row that lets the drawing show through; `false` nothing.
Default `true` over the canvas, `false` in the header / footer.

***

### visible?

> `optional` **visible?**: `boolean`

Show the panel. Default `true`.

***

### width?

> `optional` **width?**: `number`

A fixed width in px, the items spread across it — a bar matched to what it
sits under (the minimap). Default: as wide as its items.
