# Class: CommandRegistry\<C, M\>

Holds [CanvasCommand](../interfaces/CanvasCommand.md)s by name and runs them against a bound context.

`M` ([CommandMap](../type-aliases/CommandMap.md)) types the args of the names it lists — `register`
(the handler's `args`), `run`, `isEnabled`, `isActive`, `value`, `options` —
while every other name takes `unknown` args. Unset, nothing is typed, and a
typed registry still passes where a `CommandRegistry<C>` is expected. Types
only: the registry behaves the same for any `M`.

Registrations **stack** per name: registering a name that already exists
overrides it (a provider upgrading `graph.clear` to its undoable form, an app
replacing a built-in), and disposing an override restores whatever is
underneath — in any disposal order. [subscribe](#subscribe) listeners hear every
register / unregister and every [invalidate](#invalidate), so a UI can re-read
command state.

## Type Parameters

### C

`C`

### M

`M` *extends* [`CommandMap`](../type-aliases/CommandMap.md) = `Record`\<`never`, `never`\>

## Constructors

### Constructor

> **new CommandRegistry**\<`C`, `M`\>(`opts`): `CommandRegistry`\<`C`, `M`\>

#### Parameters

##### opts

[`CommandRegistryOptions`](../interfaces/CommandRegistryOptions.md)\<`C`\>

#### Returns

`CommandRegistry`\<`C`, `M`\>

## Accessors

### version

#### Get Signature

> **get** **version**(): `number`

A counter bumped on every [subscribe](#subscribe) signal (register, unregister,
dispose, [invalidate](#invalidate), [clear](#clear)) — and only then. Use it as a
`useSyncExternalStore` snapshot when a UI must re-read *everything* on a
signal: a snapshot derived from `list()` stays equal when only a command's
`options` / state changed, and React would skip the re-render.

##### Returns

`number`

## Methods

### clear()

> **clear**(): `void`

Drop every command and listener.

#### Returns

`void`

***

### get()

> **get**(`name`): [`CanvasCommand`](../interfaces/CanvasCommand.md)\<`C`, `unknown`\>

The live (most recent) registration of `name`.

#### Parameters

##### name

`string`

#### Returns

[`CanvasCommand`](../interfaces/CanvasCommand.md)\<`C`, `unknown`\>

***

### has()

> **has**(`name`): `boolean`

#### Parameters

##### name

`string`

#### Returns

`boolean`

***

### invalidate()

> **invalidate**(): `void`

Tell subscribers that command state changed **outside** the view store (a
history stack, a clipboard buffer, a layer's edge defaults, a registry), so
a bound control re-reads `isEnabled` / `isActive` / `value` / `options`.

Call it from the state's **owner** — a bridge from the owner's own change
signal, set up once (the engine bridges the registries, layer visibility and
`canvas.history`; `GraphCanvas` its layers' edge templates; a provider its
own history / clipboard) — never from the write sites, where another
writer would forget it. A command whose state lives in the view store
needs none.

#### Returns

`void`

***

### isActive()

> **isActive**\<`K`\>(`name`, `args?`): `boolean`

`isActive` of `name`; `false` when missing or not a toggle.

#### Type Parameters

##### K

`K` *extends* `string` \| `string` & `object`

#### Parameters

##### name

`K`

##### args?

[`CommandArgsOf`](../type-aliases/CommandArgsOf.md)\<`M`, `K`\>

#### Returns

`boolean`

***

### isEnabled()

> **isEnabled**\<`K`\>(`name`, `args?`): `boolean`

`isEnabled` of `name`; `false` when missing, `true` when it declares no check.

#### Type Parameters

##### K

`K` *extends* `string` \| `string` & `object`

#### Parameters

##### name

`K`

##### args?

[`CommandArgsOf`](../type-aliases/CommandArgsOf.md)\<`M`, `K`\>

#### Returns

`boolean`

***

### list()

> **list**(): `string`[]

Registered command names, in first-registration order.

#### Returns

`string`[]

***

### options()

> **options**\<`K`\>(`name`, `args?`): [`CommandOption`](../interfaces/CommandOption.md)[]

`options` of a pick-one command; `[]` when missing or it declares none.

#### Type Parameters

##### K

`K` *extends* `string` \| `string` & `object`

#### Parameters

##### name

`K`

##### args?

[`CommandArgsOf`](../type-aliases/CommandArgsOf.md)\<`M`, `K`\>

#### Returns

[`CommandOption`](../interfaces/CommandOption.md)[]

***

### register()

> **register**\<`K`\>(`name`, `command`): () => `void`

Register `name`, overriding any existing registration. Returns a disposer
that removes **this** registration only: if it is live, the one underneath
becomes live again; if it was already overridden, the override stays.

#### Type Parameters

##### K

`K` *extends* `string` \| `string` & `object`

#### Parameters

##### name

`K`

##### command

[`CanvasCommand`](../interfaces/CanvasCommand.md)\<`C`, [`CommandArgsOf`](../type-aliases/CommandArgsOf.md)\<`M`, `K`\>\>

#### Returns

() => `void`

***

### run()

> **run**\<`K`\>(`name`, `args?`): `boolean`

Run `name` with `args`. Returns `false` (and does nothing) when the command
is missing or disabled. With `validateArgs` on, first warns about any
described key whose value doesn't fit its descriptor — the run proceeds
regardless.

#### Type Parameters

##### K

`K` *extends* `string` \| `string` & `object`

#### Parameters

##### name

`K`

##### args?

[`CommandArgsOf`](../type-aliases/CommandArgsOf.md)\<`M`, `K`\>

#### Returns

`boolean`

***

### runAsync()

> **runAsync**\<`K`\>(`name`, `args?`): `Promise`\<`boolean`\>

[run](#run), awaiting the command's work: resolves once the promise a
command's `run` returned settles (`layout.run` resolves when the layout
run ends). Resolves `false` — without running anything — when the command
is missing or disabled; a synchronous command resolves `true` at once. A
playbook step's `do` verbs go through here, so each finishes before the
next starts.

#### Type Parameters

##### K

`K` *extends* `string` \| `string` & `object`

#### Parameters

##### name

`K`

##### args?

[`CommandArgsOf`](../type-aliases/CommandArgsOf.md)\<`M`, `K`\>

#### Returns

`Promise`\<`boolean`\>

***

### subscribe()

> **subscribe**(`listener`): () => `void`

Hear every register / unregister / [invalidate](#invalidate). Returns an unsubscribe.

#### Parameters

##### listener

() => `void`

#### Returns

() => `void`

***

### unregister()

> **unregister**(`name`): `void`

Remove every registration of `name`. No-op when absent.

#### Parameters

##### name

`string`

#### Returns

`void`

***

### value()

> **value**\<`K`\>(`name`, `args?`): `string`

`value` of a pick-one command; `null` when missing or not a picker.

#### Type Parameters

##### K

`K` *extends* `string` \| `string` & `object`

#### Parameters

##### name

`K`

##### args?

[`CommandArgsOf`](../type-aliases/CommandArgsOf.md)\<`M`, `K`\>

#### Returns

`string`
