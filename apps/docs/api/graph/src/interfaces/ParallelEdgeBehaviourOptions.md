# Interface: ParallelEdgeBehaviourOptions

Constructor options for [ParallelEdgeBehaviour](../classes/ParallelEdgeBehaviour.md).

## Extends

- [`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md)

## Properties

### anchorOffset?

> `optional` **anchorOffset?**: `boolean`

When `true` and an edge uses a port anchor (`'edge-port'` or
`'silhouette-port'`), the default policy writes
`sourceAnchorOpts: { side: 'auto', offset }` and the matching target
opts so endpoints fan along the host face. When `false`, the policy
only writes waypoints. Default `true`.

***

### basis?

> `optional` **basis?**: [`ParallelEdgeBasis`](../type-aliases/ParallelEdgeBasis.md)

Basis the default distribution policy uses to translate a rank into a
waypoint / anchor-offset direction. Default `'auto'`.

***

### byVisibleEnds?

> `optional` **byVisibleEnds?**: `boolean`

Group by the ends as **drawn**: an end under a collapsed group frame counts
as that frame (`GraphLayer.effectiveEndpoint`), so the edges a collapse
re-routes onto the same two frames fan out instead of stacking. Re-runs
when a group collapses or expands, and puts back the shape an edge had
before it was fanned once it no longer shares a drawn pair. Replaces the
default [groupBy](#groupby) (a custom one still wins). Default `false`.

***

### distribute?

> `optional` **distribute?**: [`ParallelEdgeDistribute`](../type-aliases/ParallelEdgeDistribute.md)

Distribution policy. Default [centeredRanksPolicy](../variables/centeredRanksPolicy.md).

***

### enabled?

> `optional` **enabled?**: `boolean`

Default `false` — the developer explicitly enables.

#### Inherited from

[`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md).[`enabled`](../../../canvas/src/interfaces/BehaviourOptions.md#enabled)

***

### groupBy?

> `optional` **groupBy?**: (`edge`) => `string`

Group key for an edge. Edges that produce the same key are bundled and
distributed together. Return `null` to exclude an edge. Default groups
by directed pair `${source}::${target}`.

#### Parameters

##### edge

[`GraphEdge`](GraphEdge.md)

#### Returns

`string`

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

### shortcuts?

> `optional` **shortcuts?**: readonly `string`[]

Gesture identifiers this behaviour claims. Used by `BehaviourRegistry`
for conflict warnings. Format is convention-free (`'shift+drag'`,
`'wheel+ctrl'`, `'rclick'`); registries match strings as-is.

#### Inherited from

[`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md).[`shortcuts`](../../../canvas/src/interfaces/BehaviourOptions.md#shortcuts)

***

### spacing?

> `optional` **spacing?**: `number`

Spacing between adjacent ranks in world units. Default `12`.

***

### targetLayerId

> **targetLayerId**: `string`

Required — the `GraphLayer` id this behaviour drives.

#### Overrides

[`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md).[`targetLayerId`](../../../canvas/src/interfaces/BehaviourOptions.md#targetlayerid)
