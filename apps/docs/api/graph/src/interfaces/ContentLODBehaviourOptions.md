# Interface: ContentLODBehaviourOptions

Constructor options shared by every content-LOD behaviour.

## Extends

- [`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md).[`ZoomBand`](ZoomBand.md)

## Extended by

- [`NodeLabelLODBehaviourOptions`](NodeLabelLODBehaviourOptions.md)
- [`EdgeLabelLODBehaviourOptions`](EdgeLabelLODBehaviourOptions.md)

## Properties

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

### maxZoom?

> `readonly` `optional` **maxZoom?**: `number`

Show at/below this camera scale. Omit (or `null`) for "no upper bound".

#### Inherited from

[`ZoomBand`](ZoomBand.md).[`maxZoom`](ZoomBand.md#maxzoom)

***

### minZoom?

> `readonly` `optional` **minZoom?**: `number`

Show at/above this camera scale. Omit (or `null`) for "no lower bound".

#### Inherited from

[`ZoomBand`](ZoomBand.md).[`minZoom`](ZoomBand.md#minzoom)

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
