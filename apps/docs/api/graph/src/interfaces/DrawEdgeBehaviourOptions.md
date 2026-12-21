# Interface: DrawEdgeBehaviourOptions

Constructor options for `DrawEdgeBehaviour`.

## Extends

- [`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md)

## Properties

### allowSelfLoop?

> `optional` **allowSelfLoop?**: `boolean`

Allow releasing on the *source* node to create a self-loop. Default
`false` (releasing on the source cancels). When `true`, the default
`createEdge` factory styles a self-loop as `pathType: 'loop-curve'` with
`sourceAnchor`/`targetAnchor` set to `'center'` (a loop needs center
anchors — `'boundary'` collapses it onto a single silhouette point).

***

### canDrop?

> `optional` **canDrop?**: (`source`, `target`) => `boolean`

Whether `target` takes a drop from `source`. A refused target is no drop
(releasing on it cancels) and wears [dimState](#dimstate) for the whole drag.
Left out, every node but the source (unless [allowSelfLoop](#allowselfloop)) takes one.

#### Parameters

##### source

`string`

##### target

`string`

#### Returns

`boolean`

***

### createEdge?

> `optional` **createEdge?**: (`source`, `target`) => [`GraphEdge`](GraphEdge.md)\<`unknown`\>

Build the edge to insert from the endpoints. Return `null` to veto (e.g.
a duplicate or disallowed pair). Default: `{ id: <generated>, source, target }`,
or a loop-styled edge when `source === target` (see [allowSelfLoop](#allowselfloop)).

#### Parameters

##### source

`string`

##### target

`string`

#### Returns

[`GraphEdge`](GraphEdge.md)\<`unknown`\>

***

### describeDrop?

> `optional` **describeDrop?**: (`source`, `target`) => `string` \| [`DrawEdgeDropDescription`](DrawEdgeDropDescription.md)

The tooltip by the cursor while it is over a valid target — what releasing
does: a sentence, or a bold title over one. `null`: no tooltip.

#### Parameters

##### source

`string`

##### target

`string`

#### Returns

`string` \| [`DrawEdgeDropDescription`](DrawEdgeDropDescription.md)

***

### dimState?

> `optional` **dimState?**: `string`

The state refused targets wear while a line is drawn (with [canDrop](#candrop)). Default `'dimmed'`; `null` dims none.

***

### draftLabel?

> `optional` **draftLabel?**: (`source`, `target`) => `string`

The pill on the line, at its middle, while the cursor is over a valid
target — what releasing makes (`≡ tag = code`, `POSTED →`). `null`: no pill.
Also labels a [DrawEdgeBehaviour.setPending](../classes/DrawEdgeBehaviour.md#setpending) line that names none.

#### Parameters

##### source

`string`

##### target

`string`

#### Returns

`string`

***

### draftStyle?

> `optional` **draftStyle?**: `Partial`\<\{ `alpha`: `number`; `color`: `number`; `colorRole`: `string`; `dash`: \[`number`, `number`\]; `width`: `number`; \}\>

Rubber-band preview stroke. Defaults to a dashed light-blue line.
`colorRole` takes the colour from the layer's theme palette (`'accent'`)
and wins over `color`; the pill and the tooltip's border wear it too.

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

### onEdgeCreate?

> `optional` **onEdgeCreate?**: (`edge`) => `void`

Fired after an edge is added to the store.

#### Parameters

##### edge

[`GraphEdge`](GraphEdge.md)

#### Returns

`void`

***

### shortcuts?

> `optional` **shortcuts?**: readonly `string`[]

Gesture identifiers this behaviour claims. Used by `BehaviourRegistry`
for conflict warnings. Format is convention-free (`'shift+drag'`,
`'wheel+ctrl'`, `'rclick'`); registries match strings as-is.

#### Inherited from

[`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md).[`shortcuts`](../../../canvas/src/interfaces/BehaviourOptions.md#shortcuts)

***

### sourceState?

> `optional` **sourceState?**: `string`

A node state the source wears while the line is drawn (and while it is pending).

***

### targetLayerId

> **targetLayerId**: `string`

Required — the `GraphLayer` id this behaviour draws edges in.

#### Overrides

[`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md).[`targetLayerId`](../../../canvas/src/interfaces/BehaviourOptions.md#targetlayerid)

***

### targetState?

> `optional` **targetState?**: `string`

A node state the valid target under the cursor wears (and a pending line's target).
