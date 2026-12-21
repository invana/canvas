# Interface: CanvasCommand\<C, A\>

A named command, run against a context `C`. `args` is whatever the caller's
spec carried (JSON); `A` narrows it for a command whose map entry is known.

Its `isEnabled` / `isActive` / `value` / `options` may read anything; a bound
control re-reads them on view-store writes and on the registry's
[CommandRegistry.subscribe](../classes/CommandRegistry.md#subscribe) signal. State outside the store needs an
owner-side [CommandRegistry.invalidate](../classes/CommandRegistry.md#invalidate) bridge — see there.

## Type Parameters

### C

`C`

### A

`A` = `unknown`

## Properties

### args?

> `optional` **args?**: `Readonly`\<`Record`\<`string`, [`CommandArgSpec`](CommandArgSpec.md)\>\>

The keys `args` may carry, described for editors (the Studio's toolbar
editor draws a field per key). In dev builds [CommandRegistry.run](../classes/CommandRegistry.md#run)
checks a described key's value against its `kind` and warns (never throws)
on a mismatch — see [CommandRegistryOptions.validateArgs](CommandRegistryOptions.md#validateargs). Keys it
doesn't name still pass through unchecked.

***

### category?

> `optional` **category?**: `string`

Group a command palette / menu lists it under (`'Camera'`, `'Edit'`,
`'Layout'`, …). Data only — the kernel never reads it.

***

### keywords?

> `optional` **keywords?**: readonly `string`[]

Extra search terms a command palette matches besides the label and name. Data only.

***

### label?

> `optional` **label?**: `string`

Human label — a default tooltip when a spec doesn't give one.

## Methods

### isActive()?

> `optional` **isActive**(`ctx`, `args?`): `boolean`

Toggle state for toggle-style controls. Absent ⇒ never active.

#### Parameters

##### ctx

`C`

##### args?

`A`

#### Returns

`boolean`

***

### isEnabled()?

> `optional` **isEnabled**(`ctx`, `args?`): `boolean`

Whether the command can run now. Absent ⇒ always enabled.

#### Parameters

##### ctx

`C`

##### args?

`A`

#### Returns

`boolean`

***

### options()?

> `optional` **options**(`ctx`, `args?`): [`CommandOption`](CommandOption.md)[]

The options a pick-one command offers. A spec's own `options` take precedence.

#### Parameters

##### ctx

`C`

##### args?

`A`

#### Returns

[`CommandOption`](CommandOption.md)[]

***

### run()

> **run**(`ctx`, `args?`): `void` \| `Promise`\<`void`\>

Perform the command. A command whose work finishes later (a layout run)
returns its promise, so [CommandRegistry.runAsync](../classes/CommandRegistry.md#runasync) can wait for it;
[CommandRegistry.run](../classes/CommandRegistry.md#run) ignores it.

#### Parameters

##### ctx

`C`

##### args?

`A`

#### Returns

`void` \| `Promise`\<`void`\>

***

### value()?

> `optional` **value**(`ctx`, `args?`): `string`

Current value, for a **pick-one** command (select mode, edge type, active
layout). Picking an option runs the command with `{ ...args, value }`.
`null` when nothing is picked.

#### Parameters

##### ctx

`C`

##### args?

`A`

#### Returns

`string`
