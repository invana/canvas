# Interface: EntranceBehaviourOptions

## Extends

- [`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md)

## Properties

### durationMs?

> `optional` **durationMs?**: `number`

Fade length per item, in ms. Default `320`.

***

### easing?

> `optional` **easing?**: [`EasingName`](../../../canvas/src/type-aliases/EasingName.md)

Named easing — serialisable, so it rides the config bag. Default `'easeOutCubic'`.

***

### enabled?

> `optional` **enabled?**: `boolean`

Default `false` — the developer explicitly enables.

#### Inherited from

[`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md).[`enabled`](../../../canvas/src/interfaces/BehaviourOptions.md#enabled)

***

### id

> **id**: `string`

#### Inherited from

[`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md).[`id`](../../../canvas/src/interfaces/BehaviourOptions.md#id)

***

### includeEdges?

> `optional` **includeEdges?**: `boolean`

Fade edges as well, each one behind the later of its two endpoints so a
connector never arrives before the things it connects. Default `true`.

***

### maxStaggerMs?

> `optional` **maxStaggerMs?**: `number`

Ceiling on the whole sweep, in ms. With many items the per-item step is
compressed to fit, so a 2,000-node graph doesn't take a minute to arrive.
Default `600`.

***

### modes?

> `optional` **modes?**: readonly `string`[]

Interaction modes (`view.interaction.viewMode` values) this behaviour is live
in. Omitted = every mode. An enabled behaviour outside its modes is
suspended — its `onDisable` runs, `enabled` is unchanged — and resumes when
the mode comes back. E.g. `modes: ['connect']` on an edge-drawing behaviour
makes the modeller's Connect tool switch it on and off with no host wiring.
A `'!'` entry excludes a mode: `modes: ['!hand']` is live in every mode but
`'hand'`. Positive and `'!'` entries combine — listed modes, minus the
excluded ones.

#### Inherited from

[`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md).[`modes`](../../../canvas/src/interfaces/BehaviourOptions.md#modes)

***

### order?

> `optional` **order?**: [`EntranceOrder`](../type-aliases/EntranceOrder.md)

Sweep direction. `'x'` reads left-to-right (right for a `direction: 'RIGHT'`
layout), `'y'` top-down, `'none'` disables the stagger. Default `'x'`.

***

### shortcuts?

> `optional` **shortcuts?**: readonly `string`[]

Gesture identifiers this behaviour claims. Used by `BehaviourRegistry`
for conflict warnings. Format is convention-free (`'shift+drag'`,
`'wheel+ctrl'`, `'rclick'`); registries match strings as-is.

#### Inherited from

[`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md).[`shortcuts`](../../../canvas/src/interfaces/BehaviourOptions.md#shortcuts)

***

### staggerMs?

> `optional` **staggerMs?**: `number`

Delay added per item along [EntranceBehaviourOptions.order](#order), in ms.
`0` fades everything together. Default `24`.

***

### targetLayerId

> **targetLayerId**: `string`

Required — the `GraphLayer` id this behaviour animates.

#### Overrides

[`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md).[`targetLayerId`](../../../canvas/src/interfaces/BehaviourOptions.md#targetlayerid)
