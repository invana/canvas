# Interface: CommandRegistryOptions\<C\>

Options for [CommandRegistry](../classes/CommandRegistry.md).

## Type Parameters

### C

`C`

## Properties

### getContext

> **getContext**: () => `C`

The context every command runs against (resolved lazily, per call).

#### Returns

`C`

***

### validateArgs?

> `optional` **validateArgs?**: `boolean`

Check `args` against each command's [CanvasCommand.args](CanvasCommand.md#args) descriptors
in [CommandRegistry.run](../classes/CommandRegistry.md#run), warning once per (command, key, problem) on
a mismatch. Never throws, never blocks the run. Default: on in dev builds
(`process.env.NODE_ENV !== 'production'`), off in production bundles.
