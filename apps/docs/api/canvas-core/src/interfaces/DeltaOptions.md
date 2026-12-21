# Interface: DeltaOptions

Options for a recorded data write (`applyDelta(delta, opts)`).

## Properties

### actor?

> `optional` **actor?**: `string`

Who the history entry is attributed to. Default: the canvas's session actor.

***

### coalesce?

> `optional` **coalesce?**: `boolean`

Streamed write (a live feed): merge into the actor's **open** streamed
entry instead of making a new one. Within it, an add and a later remove
of the same id cancel. Plain undo steps over streamed entries; any other
entry, a playbook step, an undo / redo or a clear seals the open one, so
the next streamed write starts a new entry (RFC D-14, G12).

Hosts should hold feed ticks while `!history.atLatest()` — a streamed
entry recorded while undone entries wait to be redone sits before them.

***

### title?

> `optional` **title?**: `string`

The history entry's label (`'paste'`, `'delete selection'`), shown by undo menus and `peekUndo`.
