# Interface: KeyboardShortcutBinding

One key binding — pure JSON.

## Properties

### args?

> `optional` **args?**: `unknown`

Args passed to the command. Must be JSON.

***

### command

> **command**: `string`

The command to run, by name (`canvas.commands`).

***

### keys

> **keys**: `string`

Keys, e.g. `'mod+z'`; `,` separates alternatives (`'delete, backspace'`).
