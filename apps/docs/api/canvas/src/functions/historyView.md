# Function: historyView()

> **historyView**(`log`, `opts?`): [`HistoryView`](../interfaces/HistoryView.md)

`canvas.history` — the read + undo surface over an [OperationLog](../interfaces/OperationLog.md). The
log's recording side (`recordData`, `group`, `registerSource`) is not on it:
entries come only from the canvas's own writes.

## Parameters

### log

[`OperationLog`](../interfaces/OperationLog.md)

### opts?

`HistoryViewOptions`

## Returns

[`HistoryView`](../interfaces/HistoryView.md)
