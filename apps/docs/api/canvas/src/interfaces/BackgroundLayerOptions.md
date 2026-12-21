# Interface: BackgroundLayerOptions

Construction-time options for `BackgroundLayer`.

## Properties

### alpha?

> `optional` **alpha?**: `number`

Pattern alpha 0–1. Default `0.6`.

***

### backgroundColor?

> `optional` **backgroundColor?**: [`BackgroundColor`](../type-aliases/BackgroundColor.md)

Solid-fill colour painted behind the pattern. Same accepted forms as
[color](#color). Default `'inherit'` — follows [surfaceRole](#surfacerole).

***

### color?

> `optional` **color?**: [`BackgroundColor`](../type-aliases/BackgroundColor.md)

Pattern foreground colour (dot / line / grid colour). Accepts `0xRRGGBB`,
a CSS string, `'inherit'`, or a `{ light, dark }` pair resolved against
`mode`. Default `'inherit'` — follows [patternRole](#patternrole).

***

### followCamera?

> `optional` **followCamera?**: `boolean`

`true` (default): pattern shifts + scales with the camera. `false`: pattern
stays fixed to the screen regardless of camera state.

***

### hidePatternBelowZoom?

> `optional` **hidePatternBelowZoom?**: `number`

Hide the tiled pattern once the camera scale drops below this value — zoomed
far out the tiles collapse into visual noise, so the backdrop reads better
on its own. Set `0` to disable the cutoff and always show the pattern.

Only affects `type: 'pattern'`; the solid backdrop always paints. Applies to
*any* camera change (wheel / pinch / keyboard / programmatic), since it's
evaluated from the cached camera scale rather than in a zoom behaviour.

Default `0.5` (hidden below 50% zoom).

***

### mode?

> `optional` **mode?**: [`BackgroundMode`](../type-aliases/BackgroundMode.md)

Which half of a `{ light, dark }` colour pair is used, and which built-in
fallback paints before any theme is published. `'auto'` (default) follows
the active theme on `ctx.theme`; `'light'` / `'dark'` pin explicitly.

It does **not** select a palette variant: the published `ResolvedTheme`
carries one kind's palette, so an `'inherit'` colour always resolves to the
theme's own kind regardless of this setting. Has no effect on plain
scalars.

***

### patternRole?

> `optional` **patternRole?**: `string`

Palette role the pattern (dots / grid / lines) reads when [color](#color) is
`'inherit'` (the default), falling back to `'stroke'` when the role is
absent from the palette. Default `'divider'`.

***

### patternType?

> `optional` **patternType?**: [`BackgroundPatternType`](../type-aliases/BackgroundPatternType.md)

Tile texture kind when `type === 'pattern'`. Default `'dots'`.

***

### size?

> `optional` **size?**: `number`

Dot radius / line thickness, in *texture pixels*. Default `1`.

***

### spacing?

> `optional` **spacing?**: `number`

Tile cell spacing, in *texture pixels*. Default `12`.

***

### surfaceRole?

> `optional` **surfaceRole?**: `string`

Palette role the solid backdrop reads when [backgroundColor](#backgroundcolor) is
`'inherit'` (the default). Default `'surface'`.

The role is only consulted for an `'inherit'` value — a pinned colour is
never overridden, and no role name can reach past it.

***

### type?

> `optional` **type?**: [`BackgroundType`](../type-aliases/BackgroundType.md)

`'solid'` paints a flat fill; `'pattern'` overlays a tiled texture. Default `'solid'`.
