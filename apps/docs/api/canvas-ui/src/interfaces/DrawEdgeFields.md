# Interface: DrawEdgeFields

Flat form-field shape the `@invana/forms` generator renders. The nested
`draftStyle` group is flattened to `draft`-prefixed scalars, and its
`dash: [number, number]` tuple is split into two number fields
(`draftDashLength` + `draftDashGap`) — `FieldType` has no tuple/array kind.

## Properties

### allowSelfLoop?

> `optional` **allowSelfLoop?**: `boolean`

***

### dimState?

> `optional` **dimState?**: `string`

The dim state; `''` dims none (`dimState: null`).

***

### draftAlpha?

> `optional` **draftAlpha?**: `number`

***

### draftColor?

> `optional` **draftColor?**: `string`

Preview stroke colour as a `#rrggbb` hex string (the swatch's format).

***

### draftColorRole?

> `optional` **draftColorRole?**: `string`

Theme role of the preview (`draftStyle.colorRole`); `'none'` = use the colour.

***

### draftDashGap?

> `optional` **draftDashGap?**: `number`

Dash gap (`draftStyle.dash[1]`).

***

### draftDashLength?

> `optional` **draftDashLength?**: `number`

Dash length (`draftStyle.dash[0]`).

***

### draftWidth?

> `optional` **draftWidth?**: `number`

***

### modes?

> `optional` **modes?**: `string`[]

Ticked modes; empty = every mode.

***

### sourceState?

> `optional` **sourceState?**: `string`

***

### targetState?

> `optional` **targetState?**: `string`
