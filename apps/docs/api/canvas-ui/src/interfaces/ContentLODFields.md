# Interface: ContentLODFields

Flat form-field shape. The `@invana/forms` number field shows an unset value
as `0` and emits `0` when cleared, so the form can't say "blank": every field
is a plain number here, and the mapping turns a meaningless `0` back into
`null` (unset). `zoomGrowth` is the exception — `0` there means "fixed size" —
so the label editors carry the form-only [ContentLODFields.sizeLabels](#sizelabels)
switch instead.

## Properties

### alwaysShowTop?

> `optional` **alwaysShowTop?**: `number`

***

### maxFontPx?

> `optional` **maxFontPx?**: `number`

***

### maxZoom?

> `optional` **maxZoom?**: `number`

***

### minFontPx?

> `optional` **minFontPx?**: `number`

***

### minZoom?

> `optional` **minZoom?**: `number`

***

### sizeLabels?

> `optional` **sizeLabels?**: `boolean`

Label editors only, form-only — whether label sizing is on. Off sends
`zoomGrowth` / `minFontPx` / `maxFontPx` as `null` (no policy: labels keep
the size their host gives them); on sends them as edited.

***

### zoomGrowth?

> `optional` **zoomGrowth?**: `number`
