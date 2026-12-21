# Interface: ZoomBand

A zoom band. Content is shown when `minZoom ≤ camera.scale ≤ maxZoom`.

## Extended by

- [`ContentLODBehaviourOptions`](ContentLODBehaviourOptions.md)
- [`ZoomStateBehaviourOptions`](ZoomStateBehaviourOptions.md)

## Properties

### maxZoom?

> `readonly` `optional` **maxZoom?**: `number`

Show at/below this camera scale. Omit (or `null`) for "no upper bound".

***

### minZoom?

> `readonly` `optional` **minZoom?**: `number`

Show at/above this camera scale. Omit (or `null`) for "no lower bound".
