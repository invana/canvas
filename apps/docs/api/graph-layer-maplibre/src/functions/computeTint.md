# Function: computeTint()

> **computeTint**(`layers`, `theme`): [`TintOp`](../interfaces/TintOp.md)[]

The paint overrides that dress `layers` in `theme`'s palette.

Needs at least `surface` and `foreground`; with a sparse palette — the
`{ light, dark }` shorthand publishes an **empty** one on purpose — returns
`[]` and the style is left as authored. `muted` and `accent` fall back to
`foreground` when absent.

## Parameters

### layers

readonly [`TintLayer`](../interfaces/TintLayer.md)[]

The style's layers (`map.getStyle().layers`).

### theme

[`TintTheme`](../type-aliases/TintTheme.md)

The published theme (`ctx.theme.current()`).

## Returns

[`TintOp`](../interfaces/TintOp.md)[]
