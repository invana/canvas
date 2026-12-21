# Function: historyView()

> **historyView**(`log`, `opts?`): [`HistoryView`](../../../canvas/src/interfaces/HistoryView.md)

`canvas.history` — the read + undo surface over an [OperationLog](../../../canvas/src/interfaces/OperationLog.md). The
log's recording side (`recordData`, `group`, `registerSource`) is not on it:
entries come only from the canvas's own writes.

## Parameters

### log

[`OperationLog`](../../../canvas/src/interfaces/OperationLog.md)

### opts?

[`HistoryViewOptions`](../interfaces/HistoryViewOptions.md) = `{}`

## Returns

[`HistoryView`](../../../canvas/src/interfaces/HistoryView.md)
