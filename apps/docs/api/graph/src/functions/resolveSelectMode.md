# Function: resolveSelectMode()

> **resolveSelectMode**(`modes`, `isEnabled`): `string`

The currently-active selection mode.

Resolution order:
1. the first mode (in key order) whose **non-empty** behaviour id is enabled;
2. else the first mode whose id is `''` (the behaviour-less mode, e.g. `click`);
3. else the first key;
4. else `null` (an empty map).

The caller supplies how "enabled" is read, so each keeps its own source: the
command reads the live behaviour (`canvas.behaviours.get(id)?.enabled`), the
React hook reads the reactive definition (`definition.behaviours[id].enabled`).
The two agree whenever writes go through `canvas.update`.

## Parameters

### modes

`Record`\<`string`, `string`\>

Mode key → behaviour id (`''` = no behaviour).

### isEnabled

(`behaviourId`) => `boolean`

Whether the behaviour with this id is currently enabled.

## Returns

`string`

The active mode key, or `null` when `modes` is empty.
