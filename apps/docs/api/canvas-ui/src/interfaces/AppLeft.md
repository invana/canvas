# Interface: AppLeft

The app's **left section**: one panel body, named in the app's registry, drawn
beside the canvas. Framed, it is the layout's resizable left section; floating,
a panel at the top left under the tools. Off by default — an app that names none
keeps the whole width for the canvas.

## Properties

### component

> **component**: `string`

The panel body, by name in the app's registry (`PanelSpec.component`).

***

### defaultSize?

> `optional` **defaultSize?**: `string` \| `number`

Framed: initial size, percent number or CSS size. Default `18`.

***

### maxSize?

> `optional` **maxSize?**: `string` \| `number`

Framed: the drag handle's ceiling.

***

### minSize?

> `optional` **minSize?**: `string` \| `number`

Framed: the drag handle's floor.

***

### options?

> `optional` **options?**: `Record`\<`string`, `unknown`\>

Handed to the body as its `options`. Merged by key over an app's defaults.

***

### title?

> `optional` **title?**: `string`

Header of the section.

***

### width?

> `optional` **width?**: `number`

Floating: width in px. Default `240`.
