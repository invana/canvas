# Type Alias: MiniMapColor

> **MiniMapColor** = `number` \| \{ `dark`: `number`; `light`: `number`; \} \| \{ `fallback`: `number`; `role`: `string`; \}

A minimap-chrome colour. Pass a single `0xRRGGBB` for a fixed colour, or a
`{ light, dark }` pair to swap based on the layer's `mode` — so the minimap
can track the canvas theme the same way BackgroundLayer does.

## Union Members

`number`

***

### Type Literal

\{ `dark`: `number`; `light`: `number`; \}

***

### Type Literal

\{ `fallback`: `number`; `role`: `string`; \}

A role of the active theme's palette (`divider`, `accent`), and the colour while no theme names it.
