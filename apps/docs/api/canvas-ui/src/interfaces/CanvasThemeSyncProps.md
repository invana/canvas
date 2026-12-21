# Interface: CanvasThemeSyncProps

## Properties

### behaviourId?

> `optional` **behaviourId?**: `string`

Id of the `ThemeBehaviour` on the target canvas to drive. Default `'theme'`.

***

### source?

> `optional` **source?**: `"library"` \| `"tokens"`

Where the palette comes from: the host page's CSS tokens (`'tokens'`,
default — every family the design kit defines, now or later), or the canvas
library's built-in palette for the host's theme family (`'library'` — six
families only).

***

### tokens?

> `optional` **tokens?**: `Partial`\<`ThemeTokenMap`\>

With `source: 'tokens'`: token names over DESIGN\_KIT\_TOKENS.
