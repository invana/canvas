# Function: useElementScreenRect()

> **useElementScreenRect**(`id`, `options`, `canvas?`): `any`

The box an element (a node's shape) is drawn in, **on screen** — CSS pixels
relative to the canvas host's top-left — kept live as the camera pans and
zooms, a layout moves the element and the data changes. `null` while the
element is not drawn (not yet placed, removed, or `id` is `null`) and while
it lies wholly outside the viewport.

Headless: it returns a rect and draws nothing. A host positions its own UI
over the element with it — an inline name field over a just-placed node,
a badge, a callout.

Reads the layer renderer's world bounds (`getShapeWorldBounds`) through the
camera once per rendered frame (`render:loop:tick`, after the layers drew)
and re-renders only when the rect changed, so a still board costs one bounds
read per frame and no React work.

## Parameters

### id

`string`

The element (shape) id; `null` reads nothing.

### options

[`UseElementScreenRectOptions`](../interfaces/UseElementScreenRectOptions.md)

`layerId` — the layer that draws it.

### canvas?

`Canvas`

Explicit engine; defaults to the enclosing `<Canvas>`. Unlike
  most hooks it does not throw with neither: a host beside the root (an
  overlay sibling) passes its engine once the root's ref has it, and reads
  `null` until then.

## Returns

`any`
