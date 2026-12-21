# Interface: BoardStep

One step on the board.

## Properties

### actor

> **actor**: `string`

Who: `'user'`, `'engine'` (an expansion), `'assistant'`…

***

### at

> **at**: `number`

When, as epoch milliseconds (`new Date(at)`).

***

### canTakeBack

> **canTakeBack**: `boolean`

`history.takeBack` would reverse it.

***

### id

> **id**: `string`

The entry's id — what `history.takeBack` takes.

***

### kind

> **kind**: [`BoardStepKind`](../type-aliases/BoardStepKind.md)

***

### takenBack

> **takenBack**: `boolean`

A later step took it back.

***

### takesBack?

> `optional` **takesBack?**: `string`

Set on a take-back: the step it reversed.

***

### title

> **title**: `string`

What was done, as a sentence.
