# Interface: FocusBehaviourOptions

Constructor options for [FocusBehaviour](../classes/FocusBehaviour.md).

## Extends

- [`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md)

## Properties

### dimState?

> `optional` **dimState?**: `string`

Runtime state written on everything outside the focus when the focus asks
to dim (`interaction.focus.dim`). Default `'dimmed'`. `''` never dims.

***

### enabled?

> `optional` **enabled?**: `boolean`

Default `false` — the developer explicitly enables.

#### Inherited from

[`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md).[`enabled`](../../../canvas/src/interfaces/BehaviourOptions.md#enabled)

***

### focusState?

> `optional` **focusState?**: `string`

Runtime state written on focused nodes (and edges). Default `'highlighted'`.

***

### frame?

> `optional` **frame?**: `boolean`

Frame the focused nodes after **every** focus change, once the canvas
settles. Default `false`: only a `'focus'` camera intent frames.

***

### frameDurationMs?

> `optional` **frameDurationMs?**: `number`

Length of the framing glide in ms. `0` snaps. Default `450`.

***

### frameMaxZoom?

> `optional` **frameMaxZoom?**: `number`

Never zoom in past this when framing — keeps one focused node from
filling the screen. Default `2`.

***

### framePadding?

> `optional` **framePadding?**: `number`

Screen-px margin around the framed nodes. Default `80`.

***

### id

> **id**: `string`

#### Inherited from

[`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md).[`id`](../../../canvas/src/interfaces/BehaviourOptions.md#id)

***

### includeEdges?

> `optional` **includeEdges?**: `boolean`

Also emphasise the edges whose two endpoints are both focused. Default `true`.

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

Required — the `GraphLayer` id whose nodes this behaviour emphasises.

#### Overrides

[`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md).[`targetLayerId`](../../../canvas/src/interfaces/BehaviourOptions.md#targetlayerid)
