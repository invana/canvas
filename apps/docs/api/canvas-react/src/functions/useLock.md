# Function: useLock()

> **useLock**(`options?`, `canvas?`): [`UseLockResult`](../interfaces/UseLockResult.md)

View lock — disables a configurable set of behaviours (pan + node drag by
default) while keeping zoom available. "Lock" is app policy, not an engine
concept, so which behaviours it disables is configurable.

The rule is `@invana/canvas`'s `isViewLocked` / `setViewLocked` — the same
functions the `view.lock` command calls — so this hook and a saved
`view.lock` control always agree. `locked` is read from the behaviours
(locked ⇔ every registered target is disabled) and follows any writer;
writes go through the behaviour registry, so `scene:behaviour:*` events fire.
`initialLocked: true` locks the view once on mount.

## Parameters

### options?

[`UseLockOptions`](../interfaces/UseLockOptions.md) = `{}`

### canvas?

`Canvas`

## Returns

[`UseLockResult`](../interfaces/UseLockResult.md)
