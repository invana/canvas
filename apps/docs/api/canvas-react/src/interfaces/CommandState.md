# Interface: CommandState

The live state of one [CommandRef](CommandRef.md).

## Properties

### active

> **active**: `boolean`

Its `isActive` (toggle state).

***

### available

> **available**: `boolean`

The command is registered.

***

### enabled

> **enabled**: `boolean`

Registered and its `isEnabled` allows running now.

***

### options

> **options**: [`CommandOption`](../../../canvas/src/interfaces/CommandOption.md)[]

Its `options` (pick-one commands), or `[]`.

***

### value

> **value**: `string`

Its `value` (pick-one commands), or `null`.
