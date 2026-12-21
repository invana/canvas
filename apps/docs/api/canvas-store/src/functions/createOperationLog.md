# Function: createOperationLog()

> **createOperationLog**\<`T`\>(`opts?`): [`OperationLog`](../../../canvas/src/interfaces/OperationLog.md)

The canvas's **one operation log** — the record behind `canvas.history`
(RFC `feat-2026-09-28-an-analysis-cannot-be-recorded-or-replayed`, G1).

It taps the view store's patch + inverse stream and
takes data ops from each registered source (`GraphStore.applyDelta`), so one
entry can hold both — a change that touches data and view undoes in one call.
Every entry carries a free-text `actor`.

- **Linear undo across actors.** Undo reverts the newest entry with an
  undoable part and moves it to the redo side, stepping over record-only
  entries (selection, focus), which stay applied.
- **Record-only entries never branch.** They join the applied side without
  discarding a redo tail — clicking a node after an undo keeps the redo.
- **Branches, not discards.** An undoable change after an undo moves the redo
  tail to a kept side branch.
- **No limit**; replays run with recording suspended, so nothing a
  replay writes is recorded again.
- **Streamed writes merge** (`recordData(…, { coalesce: true })`, G12): one
  open entry per actor, compacted through the source, skipped by plain undo,
  sealed by any other entry.

View replays write with the action `undo:<action>` / `redo:<action>`, so a
store subscriber can tell a history write from an ordinary one (the engine's
definition reconciler keys on that).

## Type Parameters

### T

`T`

## Parameters

### opts?

[`OperationLogOptions`](../interfaces/OperationLogOptions.md)\<`T`\> = `{}`

## Returns

[`OperationLog`](../../../canvas/src/interfaces/OperationLog.md)
