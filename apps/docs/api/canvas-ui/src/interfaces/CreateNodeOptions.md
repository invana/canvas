# Interface: CreateNodeOptions

The serialisable subset of `CreateNodeBehaviourOptions` this editor produces.

`CreateNodeBehaviour`'s own options are `throughGroups` and `throughTypes`; its `createNode` /
`onNodeCreate` **callbacks** are out of scope (not serialisable) and the base
`targetLayerId` / `enabled` / `shortcuts` are owned by the host. The base
`modes` gate is what ties it to the modeller's Add tool.

## Properties

### modes?

> `optional` **modes?**: `string`[]

Interaction modes the behaviour is live in (`BehaviourOptions.modes`); `undefined` = every mode.

***

### throughGroups?

> `optional` **throughGroups?**: `boolean`

A click on an expanded group frame places the node inside it. Default `false`.

***

### throughTypes?

> `optional` **throughTypes?**: `string`[]

Node types a click places a node on, as if a frame (an empty model's frame). Default `[]`.
