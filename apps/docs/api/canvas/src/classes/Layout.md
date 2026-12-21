# Abstract Class: Layout\<TLayer\>

## Extended by

- [`OneShotPositionLayout`](../../../graph/src/classes/OneShotPositionLayout.md)
- [`D3ForceLayout`](../../../graph-layout-d3-force/src/classes/D3ForceLayout.md)
- [`D3SankeyLayout`](../../../graph-layout-d3-sankey/src/classes/D3SankeyLayout.md)

## Type Parameters

### TLayer

`TLayer` *extends* [`Layer`](Layer.md)\<`any`, `any`, `any`, `any`\> = [`Layer`](Layer.md)\<`any`, `any`, `any`, `any`\>

## Constructors

### Constructor

> **new Layout**\<`TLayer`\>(`opts?`): `Layout`\<`TLayer`\>

#### Parameters

##### opts?

[`LayoutOptions`](../interfaces/LayoutOptions.md)

#### Returns

`Layout`\<`TLayer`\>

## Properties

### events

> `readonly` **events**: [`EventEmitter`](EventEmitter.md)\<[`LayoutEvents`](../type-aliases/LayoutEvents.md)\>

Lifecycle event bus. See class docs for the event vocabulary.
Subclasses with richer telemetry can declare their own typed
emitter on top (`override readonly events = new EventEmitter<MyEvents>()`).

***

### id

> `readonly` **id**: `string`

Stable id (registry / config key).

***

### kind?

> `readonly` `optional` **kind?**: `string`

Stable **class kind** — a minification-safe discriminator matching the
`@invana/canvas-ui` settings-editor registry key (e.g. `'d3-force-layout'`,
`'elk-layout'`). Distinct from [id](../../../graph-layout-geometric/src/classes/GeometricLayout.md#id) (the per-instance key): all
`D3ForceLayout` instances share `kind: 'd3-force-layout'`. Concrete layouts
set it as a class field; left `undefined` on any that haven't, so consumers
fall back (e.g. to the class name). Lets domain-free tooling resolve an
instance's editor without an `instanceof` ladder.

***

### onData

> **onData**: [`LayoutDataRunOptions`](../interfaces/LayoutDataRunOptions.md)

How data-triggered re-runs behave while this layout is active (throttle,
keep the camera). Mutable: the wiring reads it on every data change.

***

### runOptions

> **runOptions**: `Readonly`\<[`LayoutRunOptions`](../interfaces/LayoutRunOptions.md)\>

Options of the run in flight, or of the last one once it has ended.
Implementations record them at the top of [apply](#apply), so an `end`
listener can tell what kind of run just finished — e.g. a fitter skipping
a [LayoutRunOptions.preserveCamera](../interfaces/LayoutRunOptions.md#preservecamera) run.

***

### targetLayerId?

> `readonly` `optional` **targetLayerId?**: `string`

The layer this layout targets, if declared at construction.

## Methods

### apply()

> `abstract` **apply**(`layer`, `run?`): `Promise`\<`void`\>

Run the layout against `layer`. Resolves when the run terminates
(either a natural settle or an external `stop()`).

Calling `apply()` again on the same instance must cancel any in-flight
run first, and must record `run` on [runOptions](#runoptions) before emitting
`start`.

#### Parameters

##### layer

`TLayer`

##### run?

[`LayoutRunOptions`](../interfaces/LayoutRunOptions.md)

How this particular run should behave; see [LayoutRunOptions](../interfaces/LayoutRunOptions.md).

#### Returns

`Promise`\<`void`\>

***

### serializeDefinition()

> **serializeDefinition**(): `Record`\<`string`, `unknown`\>

Contribute this layout's serialisable config to a canvas-state snapshot (the
engine's `DefinitionSerializable` contract). The base captures the wiring
`targetLayerId`; iterative layouts holding tunable params (e.g. force
strengths) should override and spread `super.serializeDefinition()` with a
JSON-safe copy of those params.

#### Returns

`Record`\<`string`, `unknown`\>

***

### setOptions()

> **setOptions**(`_patch`, `_opts?`): `void`

Live-reconfigure. Called by `Canvas.update({ layouts: { id: patch } })`.
Default no-op; layouts override to merge the patch and, unless
`opts.rerun` is `false`, re-run so the change shows.

#### Parameters

##### \_patch

`unknown`

##### \_opts?

[`LayoutSetOptions`](../interfaces/LayoutSetOptions.md)

#### Returns

`void`
