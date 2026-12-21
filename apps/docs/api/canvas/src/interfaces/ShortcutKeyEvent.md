# Interface: ShortcutKeyEvent

The event fields a shortcut is matched on (a `KeyboardEvent` satisfies it).

## Properties

### altKey

> **altKey**: `boolean`

***

### code?

> `optional` **code?**: `string`

The physical key (`KeyZ`, `Digit1`, …). Optional: without it, letters and
digits typed under a modifier match only as the character they produced.

***

### ctrlKey

> **ctrlKey**: `boolean`

***

### key

> **key**: `string`

***

### metaKey

> **metaKey**: `boolean`

***

### shiftKey

> **shiftKey**: `boolean`

***

### target?

> `optional` **target?**: `EventTarget`
