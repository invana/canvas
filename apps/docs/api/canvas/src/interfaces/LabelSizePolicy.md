# Interface: LabelSizePolicy

How big a label is drawn **on screen** as the camera zooms — the input to
[IElementRenderer.setLabelSizePolicy](IElementRenderer.md#setlabelsizepolicy). Sizes are CSS pixels; a label's
authored `fontSize` is its size at camera zoom `1`.

Every field is optional and an empty policy changes nothing: without
`zoomGrowth` a label keeps whatever size its host gives it today (it grows
with the world, or stays pixel-constant under a node-size LOD); the clamps
then bound that.

## Example

```ts
// Grow with √zoom, never above 24px on screen.
renderer.setLabelSizePolicy('shape', { zoomGrowth: 0.5, maxFontPx: 24 });
```

## Properties

### maxFontPx?

> `readonly` `optional` **maxFontPx?**: `number`

Largest on-screen font size in CSS px. Omit for no cap.

***

### minFontPx?

> `readonly` `optional` **minFontPx?**: `number`

Smallest on-screen font size in CSS px. Omit for no floor.

***

### zoomGrowth?

> `readonly` `optional` **zoomGrowth?**: `number`

How on-screen size follows camera zoom: `fontSize × zoom ^ zoomGrowth`.
`1` grows with the world, `0.5` with its square root, `0` keeps each
label's own `fontSize` on screen. Clamped to `[0, 1]`. Omit to keep the
size the host gives the label (see the interface doc).
