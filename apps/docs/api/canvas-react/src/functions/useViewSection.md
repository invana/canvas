# ~~Function: useViewSection()~~

> **useViewSection**(`options?`): `ToolbarControl`[]

**View** toolbar section — zoom in / zoom out / fit-to-content / lock-view
ToolbarControls built off [useZoom](useZoom.md) + [useFitContent](useFitContent.md) +
[useLock](useLock.md). Set `showZoom: false` to omit the two zoom buttons (fit stays);
the lock is a toggle whose icon flips unlocked↔locked (set `showLock: false` to
omit it); locking disables pan + node drag by default while leaving zoom
available. Icons are baked in.

## Parameters

### options?

[`UseViewSectionOptions`](../interfaces/UseViewSectionOptions.md) = `{}`

## Returns

`ToolbarControl`[]

## Deprecated

A second way to draw toolbar controls beside the control specs
`useToolbarItems` (in `@invana/canvas-ui`) renders. Use the `camera.zoomIn` / `camera.zoomOut` / `camera.fit` / `view.lock` control specs
  (`VIEW_TOOLBAR_ITEMS`), or [useZoom](useZoom.md) / [useFitContent](useFitContent.md) / [useLock](useLock.md) for bespoke UI.
Kept for compatibility; removal waits for the next breaking release
(`rfc:feat-2026-09-28-hooks-and-commands-duplicate-the-same-logic` X1).
