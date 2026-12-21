# Interface: UseLockOptions

## Properties

### behaviourIds?

> `optional` **behaviourIds?**: `string`[]

Behaviour ids disabled while locked (re-enabled on unlock). Default
`['pan', 'drag-node']` — pan + node drag, leaving zoom available.

***

### initialLocked?

> `optional` **initialLocked?**: `boolean`

Lock the view once on mount. Default `false`.
