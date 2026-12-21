# Interface: DataLogPart

A **data** share of a change: ops against one registered data source, in
application order. The ops are opaque to the log — the source's
[DataOpAdapter](DataOpAdapter.md) knows how to replay them (a graph source records its
`HistoryOp`s).

## Properties

### kind

> **kind**: `"data"`

***

### ops

> **ops**: `unknown`[]

Ops in application order. Undo replays their inverses in reverse.

***

### sourceId

> **sourceId**: `string`

Which [DataOpAdapter](DataOpAdapter.md) replays these ops.
