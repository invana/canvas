# Interface: HistoryViewOptions

Options for [historyView](../functions/historyView.md).

## Methods

### describeView()?

> `optional` **describeView**(`parts`): `object`

Summarise the view parts recorded since the last step as a step's
`settings` and `view` — the engine supplies it, because it knows how the
definition maps onto a `canvas.update` patch. Absent ⇒ `sinceLastStep`
carries data only.

#### Parameters

##### parts

readonly [`ViewLogPart`](../../../canvas/src/interfaces/ViewLogPart.md)[]

#### Returns

`object`

##### settings?

> `optional` **settings?**: `unknown`

##### view?

> `optional` **view?**: `object`

###### view.camera?

> `optional` **camera?**: [`CameraIntent`](../../../canvas/src/type-aliases/CameraIntent.md)

###### view.focus?

> `optional` **focus?**: `object`

Highlighted ids, the rest optionally dimmed; `null` clears.

###### view.focus.dim?

> `optional` **dim?**: `boolean`

###### view.focus.ids

> **ids**: `string`[]

###### view.inspect?

> `optional` **inspect?**: `string`

The node whose properties are open; `null` closes.

###### view.select?

> `optional` **select?**: `string`[]

Selected ids; `[]` clears.
