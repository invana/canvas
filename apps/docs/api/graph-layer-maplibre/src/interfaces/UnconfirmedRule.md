# Interface: UnconfirmedRule

What `GeoFeaturesLayer` reads from `options.unconfirmed`.

## Properties

### alpha?

> `optional` **alpha?**: `number`

Multiplier on stroke and fill opacity. Default `0.6`.

***

### below?

> `optional` **below?**: `number`

A feature with `confidence` below this draws unconfirmed. Default `0.5`.

***

### dash?

> `optional` **dash?**: readonly \[`number`, `number`\]

Stroke dash `[dash, gap]` in screen pixels. Default `[6, 4]`.
