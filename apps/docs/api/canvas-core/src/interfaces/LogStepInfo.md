# Interface: LogStepInfo

What [HistoryView.peekUndo](HistoryView.md#peekundo) / [HistoryView.peekRedo](HistoryView.md#peekredo) report about an entry.

## Properties

### action?

> `optional` **action?**: `string`

The action of the entry's first view part, when it has one.

***

### actor

> **actor**: `string`

The entry's actor.

***

### at

> **at**: `number`

When the entry was recorded.

***

### title?

> `optional` **title?**: `string`

The entry's title, when it has one.
