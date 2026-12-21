# Interface: ShapeDisplayOverride

A **display-only** adjustment to one shape, layered on top of everything
else that positions or scales it — the logical position (`spec.x/y`, kept
current by `moveShape` / `updateShape`), the LOD/hover visual scale
(`scaleShape`) and any text-LOD visibility. None of those writes clobbers an
override, and the override never reaches the spec, the store or history.

Built for focus+context distortion (a fisheye lens): nodes inside the lens
are drawn displaced and enlarged while their layout positions stay put.
Connectors, anchors and picking follow the **drawn** shape, so edges stay
glued to it and a click lands on what the user sees.

## Properties

### dx?

> `readonly` `optional` **dx?**: `number`

World-space offset added to the drawn origin. Default `0`.

***

### dy?

> `readonly` `optional` **dy?**: `number`

World-space offset added to the drawn origin. Default `0`.

***

### scale?

> `readonly` `optional` **scale?**: `number`

Multiplier on the shape's current visual scale, applied about the shape's
visual centre (so top-left-anchored rects and cards grow in place).
Default `1`.

***

### showText?

> `readonly` `optional` **showText?**: `boolean`

`true` forces the shape's text (its `'label'` decoration and any internal
text) visible while the override is set, regardless of text-LOD or
label-collision hiding. Clearing the override restores whatever those last
asked for. Omitted / `false` leaves text visibility to them.
