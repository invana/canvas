# Interface: CommandArgSpec

Describes one key of a command's `args` bag — plain data, so the kernel stays
UI-free; the UI kit maps it to a form field. Optional on every command: an
undescribed command (or key) is still editable as raw JSON.

## Properties

### default?

> `optional` **default?**: `unknown`

The value the command uses when the key is absent — shown as a hint, never written.

***

### description?

> `optional` **description?**: `string`

One-line help shown under the field.

***

### kind

> **kind**: [`CommandArgKind`](../type-aliases/CommandArgKind.md)

The value's kind.

***

### label?

> `optional` **label?**: `string`

Field label. Default: the key.

***

### options?

> `optional` **options?**: readonly [`CommandOption`](CommandOption.md)[]

The allowed values, for `kind: 'enum'`.

***

### pick?

> `optional` **pick?**: `boolean`

The key a **pick-one** control supplies itself (`value` — see
[CanvasCommand.value](CanvasCommand.md#value)). An editor hides it on a `choice` item, where
picking sets it, and shows it on a button / toggle, where it's fixed.

***

### required?

> `optional` **required?**: `boolean`

The command can't run without this key (`behaviour.toggle`'s `id`). A
surface that runs commands bare — the palette — leaves such commands out.
Default `false`: an absent key falls back to [default](#default) or the
command's own behaviour.
