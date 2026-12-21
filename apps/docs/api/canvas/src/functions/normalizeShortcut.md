# Function: normalizeShortcut()

> **normalizeShortcut**(`keys`, `mac?`): `string`[]

Normalise a binding's `keys` to canonical combos — one per `,`-separated
alternative — so `'Mod+Shift+Z'` on macOS is `['shift+meta+z']`. Unknown
modifier words are treated as the key. Empty alternatives are dropped.

## Parameters

### keys

`string`

The binding's keys, e.g. `'mod+z, ctrl+y'`.

### mac?

`boolean` = `...`

Whether `mod` means ⌘ (else Ctrl). Default: [isMacPlatform](isMacPlatform.md).

## Returns

`string`[]
