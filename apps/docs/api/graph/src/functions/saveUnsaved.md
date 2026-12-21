# Function: saveUnsaved()

> **saveUnsaved**(`canvas`, `persist`, `options?`): `Promise`\<`void`\>

Save the board's unsaved changes through the host's `persist` — the Changes
panel's `onSave`. Sends the ops as one batch, then gives new elements their
backend ids. Nothing to save sends nothing. A `persist` that throws keeps
every change; the panel marks the board saved once this resolves.

## Parameters

### canvas

`Canvas`

### persist

(`ops`) => `Promise`\<`void` \| \{ `ids?`: `Record`\<`string`, `string`\>; \}\>

### options?

[`SaveUnsavedOptions`](../interfaces/SaveUnsavedOptions.md) = `{}`

## Returns

`Promise`\<`void`\>
