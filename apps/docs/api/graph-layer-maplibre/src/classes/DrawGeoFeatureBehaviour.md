# Class: DrawGeoFeatureBehaviour

## Extends

- `GeoToolBehaviour`\<[`DrawGeoFeatureBehaviourOptions`](../interfaces/DrawGeoFeatureBehaviourOptions.md)\>

## Constructors

### Constructor

> **new DrawGeoFeatureBehaviour**(`opts`): `DrawGeoFeatureBehaviour`

#### Parameters

##### opts

[`DrawGeoFeatureBehaviourOptions`](../interfaces/DrawGeoFeatureBehaviourOptions.md)

#### Returns

`DrawGeoFeatureBehaviour`

#### Overrides

`GeoToolBehaviour<DrawGeoFeatureBehaviourOptions>.constructor`

## Properties

### \_enabled

> `protected` **\_enabled**: `boolean`

Whether the behaviour is **live**: the developer's flag ([enabled](#enabled))
*and* the current interaction mode being one of [BehaviourOptions.modes](../../../canvas/src/interfaces/BehaviourOptions.md#modes).
Subclasses gate their handlers on this (or [isEnabled](#isenabled)); only the base
writes it.

#### Inherited from

`GeoToolBehaviour._enabled`

***

### \_options

> `protected` **\_options**: [`DrawGeoFeatureBehaviourOptions`](../interfaces/DrawGeoFeatureBehaviourOptions.md)

The construction options, merged in-place by [setOptions](#setoptions). Named
`_options` (not `options`) so subclasses that expose a bespoke
`get options()` snapshot don't collide with it. Subclasses read their live
config from here (or from fields re-synced in [onOptionsChanged](#onoptionschanged)).

#### Inherited from

`GeoToolBehaviour._options`

***

### collector

> `protected` **collector**: [`PointerCollector`](PointerCollector.md) = `null`

#### Inherited from

[`MeasureBehaviour`](MeasureBehaviour.md).[`collector`](MeasureBehaviour.md#collector)

***

### ctx?

> `protected` `optional` **ctx?**: [`CanvasContext`](../../../canvas/src/interfaces/CanvasContext.md)

#### Inherited from

`GeoToolBehaviour.ctx`

***

### features

> `protected` **features**: [`GeoFeaturesLayer`](GeoFeaturesLayer.md) = `null`

#### Inherited from

[`MeasureBehaviour`](MeasureBehaviour.md).[`features`](MeasureBehaviour.md#features)

***

### id

> `readonly` **id**: `string`

#### Inherited from

`GeoToolBehaviour.id`

***

### kind

> `readonly` **kind**: `"draw-geo-feature"` = `'draw-geo-feature'`

Stable **class kind** — a minification-safe discriminator matching the
`@invana/canvas-ui` settings-editor registry key (e.g. `'drag-pan'`,
`'wheel-zoom'`). Distinct from [id](#id) (the per-instance key): all
`DragPanBehaviour` instances share `kind: 'drag-pan'`. Concrete behaviours
set it as a class field; left `undefined` on any that haven't, so consumers
fall back (e.g. to the class name). Lets domain-free tooling resolve an
instance's editor without an `instanceof` ladder.

#### Overrides

`GeoToolBehaviour.kind`

***

### map

> `protected` **map**: [`MapLayer`](MapLayer.md) = `null`

#### Inherited from

[`MeasureBehaviour`](MeasureBehaviour.md).[`map`](MeasureBehaviour.md#map)

***

### scope

> `readonly` **scope**: `"canvas"` \| `"layer"`

`'layer'` if `targetLayerId` is set, otherwise `'canvas'`. Set automatically
from the constructor — subclasses don't need to re-declare.

#### Inherited from

`GeoToolBehaviour.scope`

***

### shortcuts?

> `readonly` `optional` **shortcuts?**: readonly `string`[]

#### Inherited from

`GeoToolBehaviour.shortcuts`

***

### targetLayerId?

> `readonly` `optional` **targetLayerId?**: `string`

#### Inherited from

`GeoToolBehaviour.targetLayerId`

## Accessors

### drawing

#### Get Signature

> **get** **drawing**(): `boolean`

Whether a shape is partly drawn.

##### Returns

`boolean`

#### Inherited from

`GeoToolBehaviour.drawing`

***

### enabled

#### Get Signature

> **get** **enabled**(): `boolean`

The developer's enable flag. A behaviour suspended by its `modes` still reports `true`.

##### Returns

`boolean`

#### Inherited from

`GeoToolBehaviour.enabled`

***

### hasGestureClaim

#### Get Signature

> **get** `protected` **hasGestureClaim**(): `boolean`

Does this behaviour currently hold the gesture?

##### Returns

`boolean`

#### Inherited from

`GeoToolBehaviour.hasGestureClaim`

***

### isEnabled

#### Get Signature

> **get** `protected` **isEnabled**(): `boolean`

Convenience `if (!enabled) return;` for use inside event handlers
(without rebinding `this` cost). `false` while suspended by `modes`.

##### Returns

`boolean`

#### Inherited from

`GeoToolBehaviour.isEnabled`

***

### isRegistered

#### Get Signature

> **get** **isRegistered**(): `boolean`

`true` once `register(ctx)` has run. Lets the registry skip already-wired behaviours.

##### Returns

`boolean`

#### Inherited from

`GeoToolBehaviour.isRegistered`

***

### live

#### Get Signature

> **get** **live**(): `boolean`

Whether the tool is live: enabled, with a known tool set.

##### Returns

`boolean`

#### Inherited from

`GeoToolBehaviour.live`

## Methods

### afterReset()

> `protected` **afterReset**(): `void`

Called when the collector is replaced (a different tool).

#### Returns

`void`

#### Inherited from

`GeoToolBehaviour.afterReset`

***

### beforeInput()

> `protected` **beforeInput**(): `void`

Hook: a subclass keeping a finished result on screen clears it on the next input.

#### Returns

`void`

#### Inherited from

`GeoToolBehaviour.beforeInput`

***

### claimGesture()

> `protected` **claimGesture**(`opts?`): `boolean`

Take exclusive ownership of the pointer gesture for the duration of a drag
(`ctx.gestures`, see `input/GestureArbiter.ts`). Returns `false` when
another behaviour already owns it — the caller must then **not** start its
gesture, because two behaviours steering the same pointer is exactly what
the arbiter exists to prevent.

Claiming also suspends camera panning: `DragPanBehaviour` watches the
arbiter and yields while anybody else owns the gesture. That replaces the
old `camera.viewport.plugins.pause('drag')` reach-through, which put a
`pixi-viewport` internal in the hands of domain behaviours.

Pair every successful claim with [releaseGesture](#releasegesture) on **every** exit
path — pointerup, pointercancel, abort. `disable()` and `destroy()` release
automatically as a backstop.

#### Parameters

##### opts?

[`GestureClaimOptions`](../../../canvas/src/interfaces/GestureClaimOptions.md)

#### Returns

`boolean`

#### Inherited from

`GeoToolBehaviour.claimGesture`

***

### clearFrozen()

> `protected` **clearFrozen**(): `void`

#### Returns

`void`

#### Inherited from

`GeoToolBehaviour.clearFrozen`

***

### currentTool()

> `protected` **currentTool**(): `string`

The tool the options ask for, or `null`/`undefined` for none.

#### Returns

`string`

#### Overrides

`GeoToolBehaviour.currentTool`

***

### destroy()

> **destroy**(): `void`

Called by `BehaviourRegistry.unregister(id)`. Drops subscriptions.

#### Returns

`void`

#### Inherited from

`GeoToolBehaviour.destroy`

***

### disable()

> **disable**(): `void`

#### Returns

`void`

#### Inherited from

`GeoToolBehaviour.disable`

***

### draftName()?

> `protected` `optional` **draftName**(`preview`): `string`

Text for the draft's label (a measurement readout), or `undefined` for none.

#### Parameters

##### preview

###### geometry

`"polygon"` \| `"line"` \| `"point"`

###### points

[`Position`](../type-aliases/Position.md)[]

###### radiusKm?

`number`

#### Returns

`string`

#### Inherited from

`GeoToolBehaviour.draftName`

***

### enable()

> **enable**(): `void`

#### Returns

`void`

#### Inherited from

`GeoToolBehaviour.enable`

***

### frozenDraft()

> `protected` **frozenDraft**(): [`GeoFeature`](../interfaces/GeoFeature.md)

Hook: a finished result a subclass wants kept as the draft.

#### Returns

[`GeoFeature`](../interfaces/GeoFeature.md)

#### Inherited from

`GeoToolBehaviour.frozenDraft`

***

### getOptions()

> **getOptions**(): `Readonly`\<`TOptions`\>

Snapshot of the current (merged) options — seeds a settings editor.

#### Returns

`Readonly`\<`TOptions`\>

#### Inherited from

`GeoToolBehaviour.getOptions`

***

### hasFrozen()

> `protected` **hasFrozen**(): `boolean`

#### Returns

`boolean`

#### Inherited from

`GeoToolBehaviour.hasFrozen`

***

### notify()

> `protected` **notify**(): `void`

Tell subscribers the tool or the shape in progress changed.

#### Returns

`void`

#### Inherited from

`GeoToolBehaviour.notify`

***

### onDestroy()

> `protected` **onDestroy**(): `void`

Cleanup on destroy. Default no-op.

#### Returns

`void`

#### Inherited from

`GeoToolBehaviour.onDestroy`

***

### onDisable()

> `protected` **onDisable**(): `void`

Hook fired on disable.

#### Returns

`void`

#### Inherited from

`GeoToolBehaviour.onDisable`

***

### onEnable()

> `protected` **onEnable**(): `void`

Hook fired when the developer enables the behaviour.

#### Returns

`void`

#### Inherited from

`GeoToolBehaviour.onEnable`

***

### onOptionsChanged()

> `protected` **onOptionsChanged**(): `void`

Hook fired after [setOptions](#setoptions) merges a patch (and after any `enabled`
toggle is applied). Default no-op. Override to apply an option change live:
a behaviour whose effect is wired in [onEnable](#onenable) (a pixi-viewport
plugin, a DOM listener) re-arms here; one that caches option values in
fields re-syncs them from `this._options` here. `changes` is the raw patch;
`this._options` already holds the merged result.

#### Returns

`void`

#### Inherited from

`GeoToolBehaviour.onOptionsChanged`

***

### onRegister()

> `protected` **onRegister**(`ctx`): `void`

Subscribe to events / setup any handler resources.

#### Parameters

##### ctx

[`CanvasContext`](../../../canvas/src/interfaces/CanvasContext.md)

#### Returns

`void`

#### Inherited from

`GeoToolBehaviour.onRegister`

***

### onShape()

> `protected` **onShape**(`shape`): `void`

A shape was finished.

#### Parameters

##### shape

[`CollectedShape`](../interfaces/CollectedShape.md)

#### Returns

`void`

#### Overrides

`GeoToolBehaviour.onShape`

***

### reArm()

> `protected` **reArm**(): `void`

Re-run [onDisable](#ondisable) then [onEnable](#onenable) when the behaviour is live, so
an option change wired at enable-time (a pixi-viewport plugin, a listener
bound with the old config) picks up `this._options`. No-op when disabled or
unregistered (the next [onEnable](#onenable) will read the fresh options anyway).
The idiomatic body of an [onOptionsChanged](#onoptionschanged) override for such
behaviours.

#### Returns

`void`

#### Inherited from

`GeoToolBehaviour.reArm`

***

### recordOptions()

> `protected` **recordOptions**(`changes`): `void`

Merge `changes` into the options [getOptions](#getoptions) returns — and nothing
else: no enable / disable, no mode re-wiring, no [onOptionsChanged](#onoptionschanged).

For subclasses that override [setOptions](#setoptions) with their own apply logic
and don't call `super`: call this first so `getOptions()` (a settings
editor's seed, the engine's undo baseline) stays current. Prefer it to
`super.setOptions` there: the engine routes `enabled` / `modes` through
the registry itself, and the base's direct `enable()` would pre-empt the
registry's `scene:behaviour:enable` event.

#### Parameters

##### changes

`Partial`\<`TOptions`\>

#### Returns

`void`

#### Inherited from

`GeoToolBehaviour.recordOptions`

***

### register()

> **register**(`ctx`): `void`

Called by `BehaviourRegistry.register(behaviour)`. Subscribes to inputs.

#### Parameters

##### ctx

[`CanvasContext`](../../../canvas/src/interfaces/CanvasContext.md)

#### Returns

`void`

#### Inherited from

`GeoToolBehaviour.register`

***

### releaseGesture()

> `protected` **releaseGesture**(): `void`

End this behaviour's gesture claim. Safe to call any number of times and
when no claim is held — the arbiter identifies claims by token, so a stale
release can never evict a later owner.

#### Returns

`void`

#### Inherited from

`GeoToolBehaviour.releaseGesture`

***

### serializeDefinition()

> **serializeDefinition**(): `Record`\<`string`, `unknown`\>

Contribute this behaviour's serialisable config to a canvas-state snapshot
(the engine's `DefinitionSerializable` contract). The base implementation
captures the explicit `enabled` flag (rule 7). Subclasses with additional
JSON-serialisable options should override and spread `super.serializeDefinition()`.

#### Returns

`Record`\<`string`, `unknown`\>

#### Inherited from

`GeoToolBehaviour.serializeDefinition`

***

### setModes()

> **setModes**(`modes`): `void`

Replace [BehaviourOptions.modes](../../../canvas/src/interfaces/BehaviourOptions.md#modes) and re-evaluate liveness against the
current interaction mode. `undefined` = live in every mode.

#### Parameters

##### modes

readonly `string`[]

#### Returns

`void`

#### Inherited from

`GeoToolBehaviour.setModes`

***

### setOptions()

> **setOptions**(`changes`): `void`

Merge a serialisable options patch and apply it live. Reflects an `enabled`
change by enabling/disabling, then calls [onOptionsChanged](#onoptionschanged) so the
subclass can apply the rest (re-sync cached fields, re-arm a viewport
plugin, recompute). This is the seam the engine's
`canvas.update({ behaviours: { [id]: patch } })` path invokes — so a settings
editor can retune any behaviour without remounting it.

Subclasses with bespoke apply logic (e.g. clearing selection state on a
mode change) override this and should call `super.setOptions(changes)` first
to keep `_options` — and thus [getOptions](#getoptions) — coherent.

#### Parameters

##### changes

`Partial`\<`TOptions`\>

#### Returns

`void`

#### Inherited from

`GeoToolBehaviour.setOptions`

***

### shapeOf()

> `protected` **shapeOf**(`tool`): [`ShapeKind`](../type-aliases/ShapeKind.md)

The shape a tool builds, or `null` for an unknown tool.

#### Parameters

##### tool

`string`

#### Returns

[`ShapeKind`](../type-aliases/ShapeKind.md)

#### Overrides

`GeoToolBehaviour.shapeOf`

***

### showDraft()

> `protected` **showDraft**(): `void`

Push the shape as it stands to the features layer as the draft.

#### Returns

`void`

#### Inherited from

`GeoToolBehaviour.showDraft`

***

### stop()

> `protected` **stop**(): `void`

Give everything back: map gestures, key listener, draft. Safe to call at any time, repeatedly.

#### Returns

`void`

#### Inherited from

`GeoToolBehaviour.stop`

***

### subscribe()

> **subscribe**(`cb`): () => `void`

Subscribe to changes of the tool or of the shape in progress — for a toolbar. Returns the unsubscribe.

#### Parameters

##### cb

() => `void`

#### Returns

() => `void`

#### Inherited from

`GeoToolBehaviour.subscribe`

***

### sync()

> `protected` **sync**(): `void`

Bring the map hold, the key listener and the collector in line with "is a tool live?".

#### Returns

`void`

#### Inherited from

`GeoToolBehaviour.sync`
