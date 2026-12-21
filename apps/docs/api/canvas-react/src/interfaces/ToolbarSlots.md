# Interface: ToolbarSlots

Per-canvas registry of **non-persisted** toolbar content — the React
nodes a `ToolbarItemSpec` of `type: 'slot'` points at by name. Specs live in
the store as JSON; the nodes they can't hold live here, keyed by the canvas so
several canvases on one page never share slots.

## Methods

### delete()

> **delete**(`name`, `node`): `void`

Remove `name` — only if it still holds `node`, so a stale cleanup can't wipe a newer registration.

#### Parameters

##### name

`string`

##### node

`ReactNode`

#### Returns

`void`

***

### get()

> **get**(`name`): `ReactNode`

The node for `name`, or `undefined`.

#### Parameters

##### name

`string`

#### Returns

`ReactNode`

***

### set()

> **set**(`name`, `node`): `void`

Set (or replace) the node for `name`.

#### Parameters

##### name

`string`

##### node

`ReactNode`

#### Returns

`void`

***

### subscribe()

> **subscribe**(`listener`): () => `void`

Hear every change. Returns an unsubscribe.

#### Parameters

##### listener

() => `void`

#### Returns

() => `void`
