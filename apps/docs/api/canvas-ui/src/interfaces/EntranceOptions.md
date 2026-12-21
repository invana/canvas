# Interface: EntranceOptions

The subset of `EntranceBehaviourOptions` this editor produces — a
serialisable patch. Base fields (`id` / `targetLayerId` / `enabled` /
`shortcuts`) are out of scope; only the user-tunable scalars and enums
round-trip.

## Properties

### durationMs?

> `optional` **durationMs?**: `number`

***

### easing?

> `optional` **easing?**: [`EntranceEasingOption`](../type-aliases/EntranceEasingOption.md)

***

### includeEdges?

> `optional` **includeEdges?**: `boolean`

***

### maxStaggerMs?

> `optional` **maxStaggerMs?**: `number`

***

### order?

> `optional` **order?**: [`EntranceOrderOption`](../type-aliases/EntranceOrderOption.md)

***

### staggerMs?

> `optional` **staggerMs?**: `number`
