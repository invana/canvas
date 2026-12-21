# Function: useUnsavedChanges()

> **useUnsavedChanges**(`id?`, `canvas?`): `UnsavedChanges`

The board's unsaved changes, live — for a footer bar, a Save button, a prompt
before leaving. Follows the `UnsavedChangesBehaviour` registered as `id`
(default `'unsaved-changes'`); with none, a count of 0 and no-op acts.

## Parameters

### id?

`string` = `'unsaved-changes'`

### canvas?

`Canvas`

## Returns

`UnsavedChanges`
