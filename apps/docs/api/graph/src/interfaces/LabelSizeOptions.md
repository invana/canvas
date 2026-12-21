# Interface: LabelSizeOptions

How big a label reads **on screen** as the camera zooms. All three are
optional and unset changes nothing — the label keeps the size its host gives
it today. Sizes are CSS pixels; a label's authored `labelFontSize` is its
on-screen size at camera zoom `1`.

## Extended by

- [`NodeLabelLODBehaviourOptions`](NodeLabelLODBehaviourOptions.md)
- [`EdgeLabelLODBehaviourOptions`](EdgeLabelLODBehaviourOptions.md)

## Properties

### maxFontPx?

> `optional` **maxFontPx?**: `number`

Largest on-screen font size in CSS px — stops labels ballooning when zoomed
in. Omit, `null` or `≤ 0` for no cap (a 0 px cap would collapse every label).

***

### minFontPx?

> `optional` **minFontPx?**: `number`

Smallest on-screen font size in CSS px — keeps zoomed-out labels readable.
Omit, `null` or `≤ 0` for no floor.

***

### zoomGrowth?

> `optional` **zoomGrowth?**: `number`

How on-screen size follows camera zoom: `fontSize × zoom ^ zoomGrowth`.
`1` grows with the world, `0.5` with its square root, `0` keeps each
label's own font size on screen (relative sizes between labels survive).
Clamped to `[0, 1]`. Omit (or `null`) to keep the size the node gives the
label — world-scaled, or pixel-constant under `NodeScaleLODBehaviour`.
