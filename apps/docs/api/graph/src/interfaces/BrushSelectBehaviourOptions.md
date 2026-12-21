# Interface: BrushSelectBehaviourOptions

Constructor options for `BrushSelectBehaviour`.

## Extends

- [`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md)

## Properties

### clearOnBackground?

> `optional` **clearOnBackground?**: `boolean`

Clear selection when the user clicks on the empty background (no drag).
Default `true`.

***

### clickSelectId?

> `optional` **clickSelectId?**: `string`

Optional `ClickSelectBehaviour` id to delegate to. Default `'click-select'`.
If found, the brush hands the merged selection to the click-select layer
so both stay in sync. Otherwise the brush mutates `GraphLayer` state
directly.

***

### enable?

> `optional` **enable?**: `boolean` \| ((`event`) => `boolean`)

Per-drag enable predicate. `boolean` global on/off; or a function
called with the pointerdown native event. Default `true`.

***

### enabled?

> `optional` **enabled?**: `boolean`

Default `false` — the developer explicitly enables.

#### Inherited from

[`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md).[`enabled`](../../../canvas/src/interfaces/BehaviourOptions.md#enabled)

***

### enableElements?

> `optional` **enableElements?**: [`HoverableElementType`](../type-aliases/HoverableElementType.md)[]

Element types eligible for brush selection. Default `['shape', 'connector']`.

***

### id

> **id**: `string`

#### Inherited from

[`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md).[`id`](../../../canvas/src/interfaces/BehaviourOptions.md#id)

***

### immediately?

> `optional` **immediately?**: `boolean`

Live-update the selection as the rect grows. `false` = apply only on
release. Default `false`.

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

### onSelect?

> `optional` **onSelect?**: (`snapshot`) => `void`

Fired once on release if the brush produced a selection change.

#### Parameters

##### snapshot

[`SelectionSnapshot`](SelectionSnapshot.md)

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

### state?

> `optional` **state?**: `string`

Visual state name applied to brushed elements when no `ClickSelectBehaviour`
is targeted. Ignored on the delegate path. Default `'selected'`.

***

### style?

> `optional` **style?**: [`BrushSelectStyle`](BrushSelectStyle.md)

Rectangle style.

***

### targetLayerId

> **targetLayerId**: `string`

Required — the `GraphLayer` id this behaviour brushes over.

#### Overrides

[`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md).[`targetLayerId`](../../../canvas/src/interfaces/BehaviourOptions.md#targetlayerid)

***

### trigger?

> `optional` **trigger?**: `ModifierKey`[]

Modifier key(s) that must be held during pointerdown to activate the
brush. Empty array = any left-drag activates. Default `['shift']`.
