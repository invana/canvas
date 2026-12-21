# Function: selectModePatch()

> **selectModePatch**(`modes`, `next`): `Record`\<`string`, \{ `enabled`: `boolean`; \}\>

The `canvas.update({ behaviours })` patch that switches to mode `next`:
`{ [id]: { enabled: mode === next } }` for every mode with a non-empty
behaviour id, so exactly `next`'s behaviour (if it has one) ends up enabled
and every other mode's behaviour disabled. Behaviour-less modes contribute
nothing — switching to one simply disables all the others.

## Parameters

### modes

`Record`\<`string`, `string`\>

Mode key → behaviour id (`''` = no behaviour).

### next

`string`

The mode key to switch to.

## Returns

`Record`\<`string`, \{ `enabled`: `boolean`; \}\>
