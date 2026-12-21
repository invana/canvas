# Interface: HoverActivateBehaviourOptions

Constructor options for `HoverActivateBehaviour`.

## Extends

- [`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md)

## Properties

### degree?

> `optional` **degree?**: `number`

N-hop neighbour radius. `0` = hovered element only; `1` = direct
neighbours + connecting edges; `N` = N-hop. Default `0`.

***

### direction?

> `optional` **direction?**: [`HoverDirection`](../type-aliases/HoverDirection.md)

Direction for neighbour traversal. Default `'both'`.

***

### enable?

> `optional` **enable?**: `boolean` \| ((`element`) => `boolean`)

Per-target enable predicate. `boolean` is a global on/off; a function
runs per pointer-over and may veto activation. Default `true`.

***

### enabled?

> `optional` **enabled?**: `boolean`

Default `false` — the developer explicitly enables.

#### Inherited from

[`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md).[`enabled`](../../../canvas/src/interfaces/BehaviourOptions.md#enabled)

***

### excludeEdgeTypes?

> `optional` **excludeEdgeTypes?**: `string`[]

Edge types that never become the focal hover. The [excludeNodeTypes](#excludenodetypes)
sibling, keyed on `GraphEdge.type`.

Only meaningful when [hoverEdges](#hoveredges) is `true` — with edge hover off,
no edge is ever focal and this list has nothing to veto. As with nodes,
the veto is focal-only: an excluded edge still highlights as a hovered
node's neighbour when `degree > 0`. Default `[]`.

***

### excludeGroups?

> `optional` **excludeGroups?**: [`GroupExclusion`](../type-aliases/GroupExclusion.md)

Which group frames never become the focal hover — the **structural**
counterpart of [excludeNodeTypes](#excludenodetypes), which keys on a domain string.

Default `'expanded'`: an expanded frame is inert, a collapsed one behaves
like an ordinary node. That is a change of behaviour from before
2026-09-22, when a frame hovered like any other shape unless the graph
named its type — see `rfc:feat-2026-09-22-a-group-frame-is-scenery-but-every-graph-must-say-so`.

Why a default rather than a recipe: a frame is scenery in *every* graph
that draws one, the property is structural (`style.group`), and with
`autoFit` most of a frame's area is uncovered — so grazing its padding
hovers the frame, and since a frame carries no edges for `degree` to
expand into, an [inactiveState](#inactivestate) then dims the entire graph.

Scoped to the **focal** element, exactly like [excludeNodeTypes](#excludenodetypes): a
frame reached by `degree` expansion still highlights as a neighbour. Set
`'never'` to opt a graph back in — [raiseActive](#raiseactive) on an expanded
frame lifts its members and their internal edges, which is a real design
and the reason `'never'` exists.

#### Example

```ts
`excludeGroups: 'never'` — this diagram hovers its frames on purpose.
```

***

### excludeNodeTypes?

> `optional` **excludeNodeTypes?**: `string`[]

Node types that never become the focal hover. A node whose
`GraphNode.type` appears here is ignored on `shape:pointerover` — the
pointer passes over it without activating anything, and without dimming
the rest of the graph.

The serialisable counterpart of [enable](#enable): same veto, expressed as
data so it round-trips through a saved `CanvasConfig` and shows up in the
settings editor. Prefer it; reach for `enable` only when the predicate
needs something no list can say.

The motivating case is **scenery** — a node that is drawn but isn't
content. An expanded group frame is the archetype: it is picked like any
other shape (`plane: 'backdrop'` moves only where it *paints*), and with
`autoFit` it is mostly uncovered area, so grazing its padding hovers the
frame and — since a frame carries no edges for `degree` to expand into —
an `inactiveState` dims the entire graph.

Scoped to the **focal** element only, exactly like [hoverEdges](#hoveredges).
Neighbour highlighting is untouched: if a hovered node's `degree`
expansion reaches an excluded node, that node still lights up as a
neighbour. This option says "don't hover *at* me", not "never show me as
related".

Matching is by exact string, and applies whatever the node's condition —
a collapsed group frame of an excluded type is excluded too. Default `[]`
(nothing excluded). Removing a type while its node is hovered does not
retro-activate it; adding one releases an in-flight hover immediately.

#### Example

```ts
`excludeNodeTypes: ['package']` — package frames are scenery.
```

***

### hoverEdges?

> `optional` **hoverEdges?**: `boolean`

Whether hovering **directly** over an edge activates it. When `false` (the
default) the behaviour ignores `connector:pointerover` entirely, so only
nodes drive the hover. Neighbour-edge highlighting is unaffected: a hovered
node's connecting edges still light up when `degree > 0` (that path is
governed by `degree`, not this flag). Set `true` to also activate edges
under the pointer.

Equivalent to `enable: (el) => el.type !== 'connector'`, but a discoverable
first-class flag (and surfaced in the settings editor). Toggling it off
while an edge is hovered releases that edge immediately.

***

### id

> **id**: `string`

#### Inherited from

[`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md).[`id`](../../../canvas/src/interfaces/BehaviourOptions.md#id)

***

### inactiveState?

> `optional` **inactiveState?**: `string`

State name applied to every element *not* in the active set. Leave
`undefined` to skip inactive dimming. Default `undefined`.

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

### onHover?

> `optional` **onHover?**: (`element`) => `void`

Fired when an element first becomes hovered.

#### Parameters

##### element

[`HoverableElement`](HoverableElement.md)

#### Returns

`void`

***

### onHoverEnd?

> `optional` **onHoverEnd?**: (`element`) => `void`

Fired when hover ends on a previously hovered element.

#### Parameters

##### element

[`HoverableElement`](HoverableElement.md)

#### Returns

`void`

***

### raiseActive?

> `optional` **raiseActive?**: `boolean`

Lift the active set (the hovered focal element + its N-hop neighbours)
above the rest within its render layer for the duration of the hover, so
unrelated nodes / edges don't paint over the highlighted data. Edges raise
above other edges (still below all nodes); neighbour nodes raise above
other nodes. Reset when the hover clears. Visual-only — restacking doesn't
affect hit-testing. Default `true`.

***

### shortcuts?

> `optional` **shortcuts?**: readonly `string`[]

Gesture identifiers this behaviour claims. Used by `BehaviourRegistry`
for conflict warnings. Format is convention-free (`'shift+drag'`,
`'wheel+ctrl'`, `'rclick'`); registries match strings as-is.

#### Inherited from

[`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md).[`shortcuts`](../../../canvas/src/interfaces/BehaviourOptions.md#shortcuts)

***

### state?

> `optional` **state?**: `string`

State name applied to the hovered focal element (and its N-hop
neighbours when `degree > 0`). Default `'hovered'` — matches the
canonical state catalogue auto-merged into every `GraphLayer`. Pass
a custom name when the behaviour should write a project-specific
state instead (e.g. `'focal'`).

***

### targetLayerId

> **targetLayerId**: `string`

Required — the `GraphLayer` id this behaviour drives.

#### Overrides

[`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md).[`targetLayerId`](../../../canvas/src/interfaces/BehaviourOptions.md#targetlayerid)

***

### zoomedOutEdgeState?

> `optional` **zoomedOutEdgeState?**: `string`

State name applied to connecting edges when
`camera.scale <= zoomThreshold` AND `degree > 0`. Falls back to `state`
when undefined.

***

### zoomedOutScale?

> `optional` **zoomedOutScale?**: `number`

Gfx-transform scale multiplier applied to each hovered node (and the
N-hop neighbour nodes) when `camera.scale <= zoomThreshold`. Pure
transform write via PrimitivesRenderer.scaleShape — no geometry
rebuild, no styling change. Use this when you want the hovered node to
just *grow visually* at low zoom (so it stands out against ~1 px
background dots) while keeping its original colour, stroke, and label.

Multiplies the existing `gfx.scale`, so if `NodeScaleLODBehaviour` is
also active it will overwrite the multiplier on the next zoom frame —
prefer `zoomedOutState` with a bigger `size` in that case. For stories
without an LOD behaviour, this is the cleanest "scale on hover" knob.

Only nodes are scaled — connectors don't compose cleanly with
`gfx.scale` (the polyline would shift, not just thicken). The hovered
node's outgoing edges still anchor to its geometric position, which
sits inside the now-bigger silhouette — visually acceptable.

`undefined` (default) and `1` both disable the multiplier.

***

### zoomedOutState?

> `optional` **zoomedOutState?**: `string`

State name applied to the hovered node + N-hop neighbour nodes when
`camera.scale <= zoomThreshold`. Falls back to `state` when undefined
(no node-side zoom swap, but edges may still swap via
`zoomedOutEdgeState`).

***

### zoomThreshold?

> `optional` **zoomThreshold?**: `number`

Camera scale at or below which the behaviour swaps `state` for
`zoomedOutState` (and `zoomedOutEdgeState` for edges). The hovered set
gets re-painted through the swapped state names whenever the camera
crosses this threshold mid-hover. Omit (or leave both zoomed-out names
undefined) and the behaviour is identical to today.

Typical use: at world-level zoom every node collapses to ~1 anti-aliased
pixel, so the normal `active` state is invisible against background
dots. A bigger `active-far` config (size + strokeWidth bumped) makes
the hovered node pop.
