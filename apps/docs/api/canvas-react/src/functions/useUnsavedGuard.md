# Function: useUnsavedGuard()

> **useUnsavedGuard**(`options?`, `canvas?`): `void`

While the board has unsaved changes, leaving the page asks first — the
browser's own "Leave site?" prompt. Unsaved changes live in the page and do
not survive a reload. Follows the `UnsavedChangesBehaviour` registered as
`id` (default `'unsaved-changes'`); `enabled: false` turns the guard off.

## Parameters

### options?

#### enabled?

`boolean`

#### id?

`string`

### canvas?

`Canvas`

## Returns

`void`
