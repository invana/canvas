# Interface: CommandMenuRef

One menu entry bound to a command.

## Properties

### args?

> `optional` **args?**: `unknown`

Args passed to the command.

***

### command

> **command**: `string`

The command, by name (`canvas.commands`).

***

### icon?

> `optional` **icon?**: `string`

Icon name from the toolbar icon registry (e.g. `'scissors'`).

***

### id?

> `optional` **id?**: `string`

Stable item id. Default: the command name (+ `#<n>` when repeated).

***

### label?

> `optional` **label?**: `string`

Menu label. Default: the command's own `label`, else its name.

***

### shortcut?

> `optional` **shortcut?**: `string`

Shortcut hint shown on the right (e.g. `'⌘C'`). Display only.

***

### toggle?

> `optional` **toggle?**: `boolean`

A two-state row — checked while the command is active for `args` — never
a submenu, even on a pick-one command (`app.mode` with `args.value`:
*Present*). Default `false`: a command with options is a submenu of them.
