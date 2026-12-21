# ~~Function: useHistorySection()~~

> **useHistorySection**(`options?`): `ToolbarControl`[]

**History** toolbar section — undo / redo ToolbarControls built off
[useHistory](useHistory.md), with live `disabled` state (`!canUndo` / `!canRedo`).
Compose the result with other sections and render via `ToolbarControls`.

## Parameters

### options?

[`UseHistorySectionOptions`](../interfaces/UseHistorySectionOptions.md) = `{}`

## Returns

`ToolbarControl`[]

## Deprecated

A second way to draw toolbar controls beside the control specs
`useToolbarItems` (in `@invana/canvas-ui`) renders. Use the `history.undo` / `history.redo` control specs (`HISTORY_TOOLBAR_ITEMS`), or [useHistory](useHistory.md) for bespoke UI.
Kept for compatibility; removal waits for the next breaking release
(`rfc:feat-2026-09-28-hooks-and-commands-duplicate-the-same-logic` X1).
