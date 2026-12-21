# Interface: MapLayerOptions

Construction-time options for [MapLayer](../classes/MapLayer.md).

The layer is intentionally thin: it hosts a MapLibre map, projects
`[lng, lat]` to stable world coords (web-mercator pixels at zoom 0), and
syncs the canvas camera so anything drawn at those world coords lines up
pixel-accurately with the basemap as the user pans / zooms.

## Properties

### basemap?

> `optional` **basemap?**: `"light"` \| `"dark"` \| `"auto"` \| `"themed"`

A built-in basemap, so a canvas needs no tile URL of its own. Used when no
explicit `styleUrl` (or, in dark, `styleUrlDark`) applies — an explicit style
always wins.

| Value | Basemap |
|---|---|
| `'light'` | OpenFreeMap *Positron*, always |
| `'dark'` | OpenFreeMap *Dark*, always |
| `'auto'` | Positron while the canvas theme is light, Dark while dark |
| `'themed'` | `'auto'`, **plus** a tint from the published palette — water, land, roads, buildings, boundaries and labels take the design-kit family's colours (Rose, Ocean, …), and re-tint on every `theme:change` |

`'themed'` tints whatever style is loaded, built-in or explicit, by layer id
(the ids the OpenFreeMap styles share); a style lacking a layer skips it. It
does nothing under a theme with an empty palette (the `ThemeBehaviour`
`{ light, dark }` shorthand). Needs a theme publisher on the canvas — the
`ThemeBehaviour`, or `<GraphCanvasApp theme>` — or it stays on the light style.

With none set, only `styleUrl` / `styleUrlDark` apply (the blank style if
neither is). The built-ins load from `tiles.openfreemap.org`, so — like any
hosted style — they are an outside request the app opts into.

***

### center?

> `optional` **center?**: [`LngLat`](../type-aliases/LngLat.md)

Initial map centre as `[lng, lat]`. Default `[0, 20]`.

***

### maxZoom?

> `optional` **maxZoom?**: `number`

***

### minZoom?

> `optional` **minZoom?**: `number`

Minimum / maximum allowed MapLibre zoom. Defaults `0` / `22`. The canvas
camera mirrors `2^zoom` as its scale, so these implicitly clamp how far
the user can zoom the engine view too.

***

### mountTarget?

> `optional` **mountTarget?**: `HTMLElement`

Optional DOM element the map is mounted into. If omitted, the layer
inserts a new `<div>` as the first child of the Pixi canvas's parent
element (so the basemap renders *behind* the Pixi canvas).

***

### passInputToMap?

> `optional` **passInputToMap?**: `boolean`

Make the Pixi canvas pointer-event-transparent so MapLibre receives all
mouse / touch input (pan, zoom, click). Default `true`. Set `false` if
you want Pixi-layer behaviours (hover, click-select) to take input
priority — you'll then have to drive map pan/zoom by other means.

***

### styleUrl?

> `optional` **styleUrl?**: `string` \| `object`

MapLibre style URL, or a full StyleSpecification object. **Required for a
basemap**: with none, the layer loads a plain blank style and makes no outside
request (an air-gapped canvas must not call out unasked). For hosted vector
tiles, https://openfreemap.org is free and keyless, e.g.
`https://tiles.openfreemap.org/styles/liberty`. `null` clears a previously set
style (so [basemap](#basemap) applies again).

***

### styleUrlDark?

> `optional` **styleUrlDark?**: `string` \| `object`

The basemap style used while the canvas theme is **dark** — `styleUrl` stays
the light / default one. The layer follows the canvas theme signal
(`ctx.theme`, `theme:change`): it loads the matching style at mount and
`setStyle`s on every flip. With none set, `styleUrl` is used for both kinds
(the basemap ignores the theme, as before). e.g.
`https://tiles.openfreemap.org/styles/dark`.

***

### zoom?

> `optional` **zoom?**: `number`

Initial MapLibre zoom level (0..22). Default `1.5`.
