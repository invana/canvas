# Interface: NodeResizeBehaviourOptions

## Extends

- [`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md)

## Properties

### dashArray?

> `optional` **dashArray?**: readonly \[`number`, `number`\]

Dash pattern `[dashLength, gapLength]` in px. Default `[5, 4]`.

***

### enabled?

> `optional` **enabled?**: `boolean`

Default `false` — the developer explicitly enables.

#### Inherited from

[`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md).[`enabled`](../../../canvas/src/interfaces/BehaviourOptions.md#enabled)

***

### frameColor?

> `optional` **frameColor?**: `number`

Frame border + handle outline colour. Default `0x6b7fff`.

***

### framePadding?

> `optional` **framePadding?**: `number`

Gap between host silhouette and the dashed frame. Default `4`.

***

### handleFill?

> `optional` **handleFill?**: `number`

Handle fill colour. Default `0xffffff`.

***

### handleRadius?

> `optional` **handleRadius?**: `number`

Handle outer radius in px. Default `5`.

***

### id

> **id**: `string`

#### Inherited from

[`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md).[`id`](../../../canvas/src/interfaces/BehaviourOptions.md#id)

***

### minSize?

> `optional` **minSize?**: `number`

Minimum width / height / radius the behaviour allows during drag. Default `20`.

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

### shortcuts?

> `optional` **shortcuts?**: readonly `string`[]

Gesture identifiers this behaviour claims. Used by `BehaviourRegistry`
for conflict warnings. Format is convention-free (`'shift+drag'`,
`'wheel+ctrl'`, `'rclick'`); registries match strings as-is.

#### Inherited from

[`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md).[`shortcuts`](../../../canvas/src/interfaces/BehaviourOptions.md#shortcuts)

***

### targetLayerId

> **targetLayerId**: `string`

Required — the `GraphLayer` id this behaviour drives.

#### Overrides

[`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md).[`targetLayerId`](../../../canvas/src/interfaces/BehaviourOptions.md#targetlayerid)
