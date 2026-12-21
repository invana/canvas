# ~~Function: useEditorSection()~~

> **useEditorSection**(`options?`): `ToolbarControl`[]

**Editor** toolbar section — cut / copy / paste / erase ToolbarControls
built off [useClipboard](useClipboard.md) + [useClearGraph](useClearGraph.md). Cut/copy disable
without a selection, paste until something is copied. Erase is selection-aware
— it deletes the selection (with a "Selection" label) when something is
selected, otherwise clears the whole layer. Requires a
`<GraphClipboardProvider>` + `ClickSelectBehaviour`; edits are undoable
through `canvas.history`. Restrict the set via [UseEditorSectionOptions.items](../interfaces/UseEditorSectionOptions.md#items)
— e.g. `items: ['erase']` for an erase-only bar with no clipboard controls.

## Parameters

### options?

[`UseEditorSectionOptions`](../interfaces/UseEditorSectionOptions.md) = `{}`

## Returns

`ToolbarControl`[]

## Deprecated

A second way to draw toolbar controls beside the control specs
`useToolbarItems` (in `@invana/canvas-ui`) renders. Use the `clipboard.*` / `graph.erase` / `graph.clear` control specs (`EDIT_TOOLBAR_ITEMS`), or
  [useClipboard](useClipboard.md) / [useClearGraph](useClearGraph.md) for bespoke UI.
Kept for compatibility; removal waits for the next breaking release
(`rfc:feat-2026-09-28-hooks-and-commands-duplicate-the-same-logic` X1).
