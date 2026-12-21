# Interface: FitViewOptions

How a fit frames content — `Canvas.fitView(padding, opts)` and a layout run's
`fitCamera`. Plain data; the engine solves the transform.

| Field | Effect |
|---|---|
| `maxZoom` | the fit never zooms in past it — a small graph keeps its drawn size |
| `minZoom` | the fit never zooms out past it — a wide board stays readable and is cropped instead |
| `align` | where clamped content sits on an axis it overflows: `'center'` (default) or `'start'` (its top / left edge at the padding) |

An axis the content still fits on stays centred whatever `align` says, so a
wide, short board opens with its left edge in view and centred top to bottom.

## Properties

### align?

> `optional` **align?**: `"center"` \| `"start"`

Where content clamped by [minZoom](#minzoom) sits on an axis it overflows. Default `'center'`.

***

### insets?

> `optional` **insets?**: [`FitInsets`](FitInsets.md)

Screen px held back on each side on top of the padding — the chrome that
floats over the canvas (a tool pill, a rail, a minimap dock, a host's
bar), so the fit never lands content under it. Default: none.

***

### maxZoom?

> `optional` **maxZoom?**: `number`

The fit never zooms in past this scale. Default: no cap.

***

### minZoom?

> `optional` **minZoom?**: `number`

The fit never zooms out past this scale: content that would need less is
shown at this zoom and cropped, placed by [align](#align). Default: no floor.
