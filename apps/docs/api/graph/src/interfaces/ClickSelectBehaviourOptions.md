# Interface: ClickSelectBehaviourOptions

Constructor options for `ClickSelectBehaviour`.

## Extends

- [`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md)

## Properties

### clearOnBackground?

> `optional` **clearOnBackground?**: `boolean`

Clear selection when clicking the empty canvas background. Default `true`.

***

### degree?

> `optional` **degree?**: `number`

N-hop neighbour radius around each seed. `0` = clicked element only.
Default `0`.

***

### direction?

> `optional` **direction?**: [`HoverDirection`](../type-aliases/HoverDirection.md)

Direction for neighbour traversal. Default `'both'`.

***

### enable?

> `optional` **enable?**: `boolean` \| ((`element`) => `boolean`)

Per-target enable predicate. `boolean` is a global on/off; a function
runs per click and may veto. Default `true`.

***

### enabled?

> `optional` **enabled?**: `boolean`

Default `false` — the developer explicitly enables.

#### Inherited from

[`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md).[`enabled`](../../../canvas/src/interfaces/BehaviourOptions.md#enabled)

***

### excludeEdgeTypes?

> `optional` **excludeEdgeTypes?**: `string`[]

Edge types that can never be selected by a click. The
[excludeNodeTypes](#excludenodetypes) sibling, keyed on `GraphEdge.type`, with the same
focal-only scope and the same "leaves the existing selection alone"
semantics. Default `[]`.

***

### excludeGroups?

> `optional` **excludeGroups?**: [`GroupExclusion`](../type-aliases/GroupExclusion.md)

Which group frames can never be selected by a click — the **structural**
counterpart of [excludeNodeTypes](#excludenodetypes), which keys on a domain string.
See [GroupExclusion](../type-aliases/GroupExclusion.md).

Default `'expanded'`: a click on an expanded frame is a no-op that leaves
the selection exactly as it was — clicking scenery never costs the user
their selection — while a collapsed frame selects like an ordinary node.
That is a change of behaviour from before 2026-09-22, when a frame was
selectable unless the graph named its type; see
`rfc:feat-2026-09-22-a-group-frame-is-scenery-but-every-graph-must-say-so`.

With `autoFit`, most of a frame's area is uncovered, so a click aimed at
the gap between two cards used to select the frame. Scoped to the
**clicked** element: with `degree > 0`, a frame reached from a legitimate
seed is still selected as a neighbour. Set `'never'` to opt back in.

Unaffected paths, as with the type lists: `selectAll` /
`selectNeighbourhood`, and `sym:BrushSelectBehaviour` /
`sym:LassoSelectBehaviour`, which select by geometry through their own
code and do not consult this.

#### Example

```ts
`excludeGroups: 'never'` — frames are selectable content here.
```

***

### excludeNodeTypes?

> `optional` **excludeNodeTypes?**: `string`[]

Node types that can never be selected by a click. A click landing on a
node whose `GraphNode.type` appears here is a no-op: the selection is left
exactly as it was — **not** cleared, so clicking scenery never costs the
user their selection.

The serialisable counterpart of [enable](#enable): same veto, expressed as
data so it round-trips through a saved `CanvasConfig` and shows up in the
settings editor. Prefer it; reach for `enable` only when the predicate
needs something no list can say.

The motivating case is **scenery** — a node that is drawn but isn't
content, an expanded group frame above all: it is picked like any other
shape, and with `autoFit` most of its area is uncovered, so a click aimed
at the gap between two cards selects the frame.

Scoped to the **clicked** element. Neighbour expansion is untouched: with
`degree > 0`, an excluded node reached from a legitimate seed is still
selected as a neighbour. This option says "don't seed a selection at me".

Applies to clicks only — it never revises a selection already made, so
adding a type here leaves anything currently selected selected.
`selectAll` / `selectNeighbourhood` and the rubber-band behaviours
(`BrushSelectBehaviour` / `LassoSelectBehaviour`) have their own paths and
do not consult this list. Default `[]`.

#### Example

```ts
`excludeNodeTypes: ['package']` — package frames are scenery.
```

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

### multiple?

> `optional` **multiple?**: `boolean`

Allow more than one element selected at a time. When `true`, a qualifying
click (see `trigger`) toggles the element in/out of the selection; when
`false` it replaces the selection with the clicked element. Default `false`.

***

### onDeselect?

> `optional` **onDeselect?**: (`element`) => `void`

Fired when an element becomes deselected.

#### Parameters

##### element

[`SelectableElement`](SelectableElement.md)

#### Returns

`void`

***

### onSelect?

> `optional` **onSelect?**: (`element`) => `void`

Fired when an element becomes selected.

#### Parameters

##### element

[`SelectableElement`](SelectableElement.md)

#### Returns

`void`

***

### onSelectionChange?

> `optional` **onSelectionChange?**: (`snapshot`) => `void`

Fired once per click with the post-settle selection snapshot.

#### Parameters

##### snapshot

[`SelectionSnapshot`](SelectionSnapshot.md)

#### Returns

`void`

***

### raiseActive?

> `optional` **raiseActive?**: `boolean`

Lift the selected set (seeds + degree-expanded neighbours) above the rest
within its render layer, so unrelated nodes / edges don't paint over the
selection. Edges raise above other edges (still below all nodes); nodes
raise above other nodes. Reset when the selection clears. Visual-only —
restacking doesn't affect hit-testing. Default `true`.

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

Active-state name. Default `'selected'`.

***

### targetLayerId

> **targetLayerId**: `string`

Required — the `GraphLayer` id this behaviour drives.

#### Overrides

[`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md).[`targetLayerId`](../../../canvas/src/interfaces/BehaviourOptions.md#targetlayerid)

***

### trigger?

> `optional` **trigger?**: `ModifierKey`[]

Modifier key(s) required for a click to affect the selection **at all**.
When non-empty, a click that holds none of these is ignored — a plain
(unmodified) click selects nothing, and a plain left-drag stays a pure
pan. With a modifier held, the click selects (replacing the selection, or
toggling membership when `multiple` is `true`). Empty array = every click
selects, no modifier needed. Default `[]` (plain click selects). Pass
`['shift']` to gate selection behind the Shift key.

***

### unselectedState?

> `optional` **unselectedState?**: `string`

State applied to every element that is *not* selected. `undefined`
disables dimming. Default `undefined`.
