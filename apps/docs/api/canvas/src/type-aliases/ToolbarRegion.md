# Type Alias: ToolbarRegion

> **ToolbarRegion** = [`ToolbarAnchor`](ToolbarAnchor.md) \| `"header-left"` \| `"header-center"` \| `"header-right"` \| `"footer-left"` \| `"footer-center"` \| `"footer-right"`

Where a toolbar sits in the app shell. The nine anchors float it over the
canvas; `header-*` and `footer-*` put it in a region of the shell's header or
footer row, where it flows inline after that region's own content — always a
row, no `offset` or `stretch`, and no card unless `surface` asks for one. A
shell that doesn't draw a row ignores toolbars placed in it.
