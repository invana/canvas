# ~~Function: useLayoutsSection()~~

> **useLayoutsSection**(`options`): `ToolbarControl`[]

**Layouts** toolbar section — a layout-picker `select` ToolbarControl
built off [useLayout](useLayout.md) (applies the chosen layout + fits the view).
Layouts live in separate packages, so the consumer supplies the factory map
(memoize it).

## Parameters

### options

[`UseLayoutsSectionOptions`](../interfaces/UseLayoutsSectionOptions.md)

## Returns

`ToolbarControl`[]

## Deprecated

A second way to draw toolbar controls beside the control specs
`useToolbarItems` (in `@invana/canvas-ui`) renders. Use the `layout.activate` control spec (`LAYOUT_TOOLBAR_ITEMS`, over layouts registered on the canvas), or
  [useLayout](useLayout.md) for a factory-driven picker.
Kept for compatibility; removal waits for the next breaking release
(`rfc:feat-2026-09-28-hooks-and-commands-duplicate-the-same-logic` X1).
