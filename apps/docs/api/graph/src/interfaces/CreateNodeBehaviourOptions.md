# Interface: CreateNodeBehaviourOptions

Constructor options for `CreateNodeBehaviour`.

## Extends

- [`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md)

## Properties

### createNode?

> `optional` **createNode?**: (`world`, `placement`) => [`GraphNode`](GraphNode.md)\<`unknown`\>

Build the node to insert from the click's world position and the group
frame under it ([CreateNodePlacement](CreateNodePlacement.md)). Return `null` to veto
creation. Default: `{ id: <generated>, position, parentId? }`.

#### Parameters

##### world

###### x

`number`

###### y

`number`

##### placement

[`CreateNodePlacement`](CreateNodePlacement.md)

#### Returns

[`GraphNode`](GraphNode.md)\<`unknown`\>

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

### onNodeCreate?

> `optional` **onNodeCreate?**: (`node`) => `void`

Fired after a node is added to the store.

#### Parameters

##### node

[`GraphNode`](GraphNode.md)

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

### targetLayerId

> **targetLayerId**: `string`

Required — the `GraphLayer` id this behaviour adds nodes to.

#### Overrides

[`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md).[`targetLayerId`](../../../canvas/src/interfaces/BehaviourOptions.md#targetlayerid)

***

### throughGroups?

> `optional` **throughGroups?**: `boolean`

Let a click on an **expanded group frame** place a node inside it instead
of counting as an element hit. The frame under the point reaches
`createNode` as `placement.parentId`. Collapsed groups, ordinary nodes and
edges still block. Default `false` — a click on any shape creates nothing.
Read at click time, so `setOptions({ throughGroups })` applies live.

***

### throughTypes?

> `optional` **throughTypes?**: readonly `string`[]

Node types (`GraphNode.type`) that stand for a frame: a click on a node of
a listed type places a node there instead of counting as an element hit,
and that node reaches `createNode` as `placement.parentId`. For a frame
drawn as an ordinary node rather than a group (an empty model's frame).
Nodes of other types still block. Default `[]` — no type passes. Works
with or without `throughGroups`; with both, the smallest target under the
point wins. Read at click time, so `setOptions({ throughTypes })` applies
live.
