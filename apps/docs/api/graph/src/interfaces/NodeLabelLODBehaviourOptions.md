# Interface: NodeLabelLODBehaviourOptions

Constructor options for [NodeLabelLODBehaviour](../classes/NodeLabelLODBehaviour.md).

## Extends

- [`ContentLODBehaviourOptions`](ContentLODBehaviourOptions.md).[`LabelSizeOptions`](LabelSizeOptions.md)

## Properties

### alwaysShowTop?

> `optional` **alwaysShowTop?**: `number`

Keep labels shown for the most **central** nodes even when the zoom band
hides the rest — a **fraction** in `(0, 1]` by degree centrality (in + out
edges). `0.1` keeps the top 10%. Relative, not an absolute edge count, so it
adapts across graphs of different densities. Omit / `0` to gate all text
uniformly.

***

### enabled?

> `optional` **enabled?**: `boolean`

Default `false` — the developer explicitly enables.

#### Inherited from

[`ContentLODBehaviourOptions`](ContentLODBehaviourOptions.md).[`enabled`](ContentLODBehaviourOptions.md#enabled)

***

### id

> **id**: `string`

#### Inherited from

[`ContentLODBehaviourOptions`](ContentLODBehaviourOptions.md).[`id`](ContentLODBehaviourOptions.md#id)

***

### maxFontPx?

> `optional` **maxFontPx?**: `number`

Largest on-screen font size in CSS px — stops labels ballooning when zoomed
in. Omit, `null` or `≤ 0` for no cap (a 0 px cap would collapse every label).

#### Inherited from

[`LabelSizeOptions`](LabelSizeOptions.md).[`maxFontPx`](LabelSizeOptions.md#maxfontpx)

***

### maxZoom?

> `readonly` `optional` **maxZoom?**: `number`

Show at/below this camera scale. Omit (or `null`) for "no upper bound".

#### Inherited from

[`ContentLODBehaviourOptions`](ContentLODBehaviourOptions.md).[`maxZoom`](ContentLODBehaviourOptions.md#maxzoom)

***

### minFontPx?

> `optional` **minFontPx?**: `number`

Smallest on-screen font size in CSS px — keeps zoomed-out labels readable.
Omit, `null` or `≤ 0` for no floor.

#### Inherited from

[`LabelSizeOptions`](LabelSizeOptions.md).[`minFontPx`](LabelSizeOptions.md#minfontpx)

***

### minZoom?

> `readonly` `optional` **minZoom?**: `number`

Show at/above this camera scale. Omit (or `null`) for "no lower bound".

#### Inherited from

[`ContentLODBehaviourOptions`](ContentLODBehaviourOptions.md).[`minZoom`](ContentLODBehaviourOptions.md#minzoom)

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

[`ContentLODBehaviourOptions`](ContentLODBehaviourOptions.md).[`modes`](ContentLODBehaviourOptions.md#modes)

***

### shortcuts?

> `optional` **shortcuts?**: readonly `string`[]

Gesture identifiers this behaviour claims. Used by `BehaviourRegistry`
for conflict warnings. Format is convention-free (`'shift+drag'`,
`'wheel+ctrl'`, `'rclick'`); registries match strings as-is.

#### Inherited from

[`ContentLODBehaviourOptions`](ContentLODBehaviourOptions.md).[`shortcuts`](ContentLODBehaviourOptions.md#shortcuts)

***

### targetLayerId

> **targetLayerId**: `string`

Required — the `GraphLayer` id this behaviour drives.

#### Inherited from

[`ContentLODBehaviourOptions`](ContentLODBehaviourOptions.md).[`targetLayerId`](ContentLODBehaviourOptions.md#targetlayerid)

***

### zoomGrowth?

> `optional` **zoomGrowth?**: `number`

How on-screen size follows camera zoom: `fontSize × zoom ^ zoomGrowth`.
`1` grows with the world, `0.5` with its square root, `0` keeps each
label's own font size on screen (relative sizes between labels survive).
Clamped to `[0, 1]`. Omit (or `null`) to keep the size the node gives the
label — world-scaled, or pixel-constant under `NodeScaleLODBehaviour`.

#### Inherited from

[`LabelSizeOptions`](LabelSizeOptions.md).[`zoomGrowth`](LabelSizeOptions.md#zoomgrowth)
