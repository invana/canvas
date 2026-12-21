# Interface: ElementPanelState

## Properties

### edit

> **edit**: () => `void`

Open the shown element in its editor.

#### Returns

`void`

***

### editing

> **editing**: `boolean`

The shown element is open in its editor.

***

### focus

> **focus**: () => `void`

Frame the shown element on the board.

#### Returns

`void`

***

### isNew

> **isNew**: `boolean`

The element being edited was just drawn.

***

### kind

> **kind**: `"node"` \| `"relationship"`

What the panel shows: `node`, `relationship`, or `null` while nothing is picked.
