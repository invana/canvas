# Variable: DEFAULT\_SHORTCUTS

> `const` **DEFAULT\_SHORTCUTS**: readonly [`KeyboardShortcutBinding`](../interfaces/KeyboardShortcutBinding.md)[]

The usual editor keys: undo / redo, cut / copy / paste, delete the selection,
and Escape back to the select tool. Every command here is built into
`GraphCanvas`; on a plain `Canvas` the missing ones are skipped. Never applied
automatically — pass it as `bindings`.
