# ~~Function: useStyleEditorSection()~~

> **useStyleEditorSection**(`options?`): `ToolbarControl`[]

**Style Editor** toolbar section — an edge-routing `select` ToolbarControl
built off [useEdgeType](useEdgeType.md). Selecting a type re-routes every edge in the
layer (straight / orthogonal / curved / …) and becomes the default for future
edges.

## Parameters

### options?

[`UseStyleEditorSectionOptions`](../interfaces/UseStyleEditorSectionOptions.md) = `{}`

## Returns

`ToolbarControl`[]

## Deprecated

A second way to draw toolbar controls beside the control specs
`useToolbarItems` (in `@invana/canvas-ui`) renders. Use the `graph.edgeType` control spec (`EDGE_TYPE_TOOLBAR_ITEMS`), or [useEdgeType](useEdgeType.md) for bespoke UI.
Kept for compatibility; removal waits for the next breaking release
(`rfc:feat-2026-09-28-hooks-and-commands-duplicate-the-same-logic` X1).
