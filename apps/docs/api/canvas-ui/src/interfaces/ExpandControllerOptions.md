# Interface: ExpandControllerOptions

## Properties

### canvasId

> **canvasId**: () => `string`

The board canvas's id, read at call time.

#### Returns

`string`

***

### layerId?

> `optional` **layerId?**: `string`

Default `'graph'`.

***

### selectId?

> `optional` **selectId?**: `string`

Default `'click-select'`.

***

### source

> **source**: () => [`ExpandSource`](ExpandSource.md)

The host's source, read at call time.

#### Returns

[`ExpandSource`](ExpandSource.md)

***

### statusMs?

> `optional` **statusMs?**: `number`

How long a settled status shows, ms. Default `8000`.
