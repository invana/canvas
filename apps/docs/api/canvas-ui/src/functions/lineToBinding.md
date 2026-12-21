# Function: lineToBinding()

> **lineToBinding**(`line`): [`KeyboardShortcutBindingOption`](../interfaces/KeyboardShortcutBindingOption.md)

Parse one line back to a binding, or `null` for a blank / `#` comment line or
one that doesn't parse (no arrow, no command, args that aren't JSON).

## Parameters

### line

`string`

## Returns

[`KeyboardShortcutBindingOption`](../interfaces/KeyboardShortcutBindingOption.md)
