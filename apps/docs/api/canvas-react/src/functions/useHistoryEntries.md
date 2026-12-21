# Function: useHistoryEntries()

> **useHistoryEntries**(`filter?`, `canvas?`): readonly [`LogEntry`](../../../canvas/src/interfaces/LogEntry.md)[]

The canvas's applied history entries, oldest first, optionally filtered by
`actor` / `stepId` — as reactive React state (RFC
`feat-2026-09-28-an-analysis-cannot-be-recorded-or-replayed`, F16).
Re-renders on every change to the log: a new entry, a merge into a streamed
entry, undo / redo, a playbook move, a clear.

The array is a fresh snapshot per change and stable between changes, so it
is safe as a dependency. Entries themselves are the log's records — read
them, don't mutate them.

## Parameters

### filter?

[`LogEntryFilter`](../../../canvas/src/interfaces/LogEntryFilter.md)

`{ actor?, stepId? }`; compared by value, so an inline object is fine.

### canvas?

`Canvas`

Explicit engine instance; defaults to the nearest `<Canvas>`.

## Returns

readonly [`LogEntry`](../../../canvas/src/interfaces/LogEntry.md)[]
