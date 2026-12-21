# Interface: EntranceFields

Flat form-field shape the `@invana/forms` generator renders. The engine's
options are already flat scalars/enums, so this is a 1:1 mirror — the mapping
exists to keep the editor's contract independent of the engine's, the way
every other editor in this folder does.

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
