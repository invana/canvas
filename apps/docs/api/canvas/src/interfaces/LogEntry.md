# Interface: LogEntry

One history entry — one undo step. Kept for the life of the canvas (no
limit); `clear()` runs only when a new canvas state loads.

## Properties

### actor

> **actor**: `string`

Who made the change — free text (`'user'`, `'user:ravi'`, `'engine'`,
`'assistant'`, `'feed:twitter'`). Defaults to the canvas's session actor.

***

### at

> **at**: `number`

When the entry was recorded (or last merged into), in `performance.now()` ms.

***

### coalesced?

> `optional` **coalesced?**: `true`

Set on a **streamed** entry — writes made with `applyDelta(delta, { coalesce: true })`,
merged into one open entry per actor (RFC G12). Plain undo steps over it;
a playbook's `revertTo` / `replayTo` still applies it.

***

### id

> **id**: `string`

Stable id, unique within the log.

***

### parts

> **parts**: [`LogPart`](../type-aliases/LogPart.md)[]

The parts, in the order they were recorded.

***

### stepId?

> `optional` **stepId?**: `string`

Set when a playbook step produced the entry (or adopted it — `Playbook.addStep` of a `sinceLastStep` result).

***

### takesBack?

> `optional` **takesBack?**: `string`

Set on an entry [OperationLog.takeBack](OperationLog.md#takeback) wrote: the id of the entry it
took back. That entry stays applied in the record; this one reverses it.

***

### title?

> `optional` **title?**: `string`

Human label: a playbook step's title, a graph transaction's label (`'paste'`).
