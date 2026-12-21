# Interface: ExpandStatusState

The board's one status line about expanding.

## Properties

### id

> **id**: `number`

Bumps per status, so a view can restart its timer.

***

### more?

> `optional` **more?**: () => `void`

*More 25*: the next page of each node that has one.

#### Returns

`void`

***

### text

> **text**: `string`

***

### tone

> **tone**: `"info"` \| `"error"` \| `"busy"`

***

### undo?

> `optional` **undo?**: () => `void`

#### Returns

`void`
