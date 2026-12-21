# Interface: PanelSpec

One panel an app can open.

## Properties

### actions?

> `optional` **actions?**: [`ToolbarItemSpec`](../type-aliases/ToolbarItemSpec.md)[]

The panel's own controls in its bar — *Show all*, undo · redo.

***

### badge?

> `optional` **badge?**: `string`

A command whose value is drawn as a badge on its rail icon — the unsaved changes.

***

### component

> **component**: `string`

The body: a panel component's name in the app's registry (`'legend'`, `'studio.risk'`).

***

### count?

> `optional` **count?**: `string`

A command whose value is shown beside the title — `7 types`, `12 entries`.

***

### density?

> `optional` **density?**: [`CanvasDensity`](../type-aliases/CanvasDensity.md)

The lowest board density it is offered in. Default `'on'`.

***

### icon

> **icon**: `string`

Its rail icon, by name in the app's icon registry.

***

### id

> **id**: `string`

Stable id — the `app.panel` command's value while it is open.

***

### modes?

> `optional` **modes?**: `string`[]

The app modes it is offered in. Default: every mode.

***

### options?

> `optional` **options?**: `Record`\<`string`, `unknown`\>

JSON handed to the component (Legend's sections, Filter's operators). Default `{}`.

***

### rail?

> `optional` **rail?**: `boolean`

List it on the rail. Default `true`. `false` keeps it off the rail while
`app.panel` still opens it — a panel a tool opens, like Explorer's Find.

***

### separatorBefore?

> `optional` **separatorBefore?**: `boolean`

Draw a line above its rail icon — Export sits apart from the views.

***

### title

> **title**: `string`

The panel's title, and its rail item's tooltip.

***

### when?

> `optional` **when?**: `string`

A command name: the panel is offered only while that command's value is truthy.

***

### width?

> `optional` **width?**: `number`

Its width when it floats beside the rail, px. Default `300`.
