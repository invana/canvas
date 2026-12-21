# Function: eventShortcut()

> **eventShortcut**(`e`): `string`

A keyboard event as a canonical combo (see [normalizeShortcut](normalizeShortcut.md)), or
`null` for a bare modifier press. Under a modifier, a typed character that
isn't a plain letter / digit (macOS ⌥Z → `Ω`, ⇧1 → `!`, a dead key) is
replaced by the physical letter / digit from `e.code` when there is one.

## Parameters

### e

[`ShortcutKeyEvent`](../interfaces/ShortcutKeyEvent.md)

## Returns

`string`
