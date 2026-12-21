# Interface: DrawEdgeOptions

The serialisable subset of `DrawEdgeBehaviourOptions` this editor produces.
The `createEdge` / `onEdgeCreate` / `draftLabel` / `describeDrop` / `canDrop`
**callbacks** and the base
`targetLayerId` / `enabled` / `shortcuts` are out of scope. `draftStyle` (the
rubber-band preview stroke) keeps its nested structure here; the flat form
splits it into prefixed scalars — see [DrawEdgeFields](DrawEdgeFields.md). `draftStyle.color`
is an engine `0xRRGGBB` **number** (default `0x60a5fa`).

## Properties

### allowSelfLoop?

> `optional` **allowSelfLoop?**: `boolean`

***

### dimState?

> `optional` **dimState?**: `string`

The state targets `canDrop` refuses wear while a line is drawn; `null` dims none.

***

### draftStyle?

> `optional` **draftStyle?**: `object`

#### alpha?

> `optional` **alpha?**: `number`

#### color?

> `optional` **color?**: `number`

Preview stroke colour as an engine `0xRRGGBB` number.

#### colorRole?

> `optional` **colorRole?**: `string`

Theme palette role for the line, pill and tooltip border (`accent`); wins over `color`.

#### dash?

> `optional` **dash?**: \[`number`, `number`\]

`[dash, gap]` dash pattern.

#### width?

> `optional` **width?**: `number`

***

### modes?

> `optional` **modes?**: `string`[]

Interaction modes the behaviour is live in (`BehaviourOptions.modes`); `undefined` = every mode.

***

### sourceState?

> `optional` **sourceState?**: `string`

A node state the source wears while a line is drawn (and while one is pending).

***

### targetState?

> `optional` **targetState?**: `string`

A node state the valid target under the cursor wears.
