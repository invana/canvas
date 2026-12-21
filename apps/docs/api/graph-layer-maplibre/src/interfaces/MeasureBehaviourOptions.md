# Interface: MeasureBehaviourOptions

Options for [MeasureBehaviour](../classes/MeasureBehaviour.md). Everything but the two layer ids is a setting.

## Extends

- `GeoToolOptions`

## Properties

### enabled?

> `optional` **enabled?**: `boolean`

Default `false` — the developer explicitly enables.

#### Inherited from

`GeoToolOptions.enabled`

***

### featuresLayerId

> **featuresLayerId**: `string`

Required — id of the `GeoFeaturesLayer` that shows the draft and receives drawn features.

#### Inherited from

`GeoToolOptions.featuresLayerId`

***

### id

> **id**: `string`

#### Inherited from

`GeoToolOptions.id`

***

### mapLayerId

> **mapLayerId**: `string`

Required — id of the `MapLayer` the tool draws on.

#### Inherited from

`GeoToolOptions.mapLayerId`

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

`GeoToolOptions.modes`

***

### shortcuts?

> `optional` **shortcuts?**: readonly `string`[]

Gesture identifiers this behaviour claims. Used by `BehaviourRegistry`
for conflict warnings. Format is convention-free (`'shift+drag'`,
`'wheel+ctrl'`, `'rclick'`); registries match strings as-is.

#### Inherited from

`GeoToolOptions.shortcuts`

***

### targetLayerId?

> `optional` **targetLayerId?**: `string`

Layer-scoped behaviours target a specific Layer by id. Canvas-scoped
behaviours have no `targetLayerId` and `scope: 'canvas'`.

#### Inherited from

`GeoToolOptions.targetLayerId`

***

### tool?

> `optional` **tool?**: [`MeasureTool`](../type-aliases/MeasureTool.md)

What to measure now. `null` / unset: nothing, and the map is not held.
