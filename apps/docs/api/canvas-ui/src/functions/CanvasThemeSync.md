# Function: CanvasThemeSync()

> **CanvasThemeSync**(`__namedParameters`): `null`

Syncs the context canvas's `ThemeBehaviour` to the host `@invana/themes` theme
(resolved light/dark kind + theme family). Renders `null`. Place it inside the
canvas whose theme should follow the host toggle.

While a `<ThemeProvider>` is present it also registers the `theme.toggle`
command (active while dark), so a toolbar can flip the host theme.

## Parameters

### \_\_namedParameters

[`CanvasThemeSyncProps`](../interfaces/CanvasThemeSyncProps.md)

## Returns

`null`
