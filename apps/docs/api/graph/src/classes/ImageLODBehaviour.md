# Class: ImageLODBehaviour

## Extends

- `ContentLODBehaviour`

## Constructors

### Constructor

> **new ImageLODBehaviour**(`opts`): `ImageLODBehaviour`

#### Parameters

##### opts

[`ContentLODBehaviourOptions`](../interfaces/ContentLODBehaviourOptions.md)

#### Returns

`ImageLODBehaviour`

#### Inherited from

`ContentLODBehaviour.constructor`

## Properties

### \_enabled

> `protected` **\_enabled**: `boolean`

Whether the behaviour is **live**: the developer's flag ([enabled](#enabled))
*and* the current interaction mode being one of [BehaviourOptions.modes](../../../canvas/src/interfaces/BehaviourOptions.md#modes).
Subclasses gate their handlers on this (or [isEnabled](#isenabled)); only the base
writes it.

#### Inherited from

`ContentLODBehaviour._enabled`

***

### \_options

> `protected` **\_options**: [`ContentLODBehaviourOptions`](../interfaces/ContentLODBehaviourOptions.md)

The construction options, merged in-place by [setOptions](#setoptions). Named
`_options` (not `options`) so subclasses that expose a bespoke
`get options()` snapshot don't collide with it. Subclasses read their live
config from here (or from fields re-synced in [onOptionsChanged](#onoptionschanged)).

#### Inherited from

`ContentLODBehaviour._options`

***

### contentTarget

> `protected` `readonly` **contentTarget**: `ContentLODTarget` = `'nodes'`

The element set this behaviour's band sweeps. `'nodes'` unless a subclass
gates edge content (`EdgeLabelLODBehaviour`).

#### Inherited from

`ContentLODBehaviour.contentTarget`

***

### ctx?

> `protected` `optional` **ctx?**: [`CanvasContext`](../../../canvas/src/interfaces/CanvasContext.md)

#### Inherited from

`ContentLODBehaviour.ctx`

***

### id

> `readonly` **id**: `string`

#### Inherited from

`ContentLODBehaviour.id`

***

### kind

> `readonly` **kind**: `"image-lod"` = `'image-lod'`

Registry kind — also the key of the one-per-layer claim.

#### Overrides

`ContentLODBehaviour.kind`

***

### layer

> `protected` **layer**: [`GraphLayer`](GraphLayer.md) = `null`

Bound target layer — resolved in `onRegister`.

#### Inherited from

`ContentLODBehaviour.layer`

***

### scope

> `readonly` **scope**: `"canvas"` \| `"layer"`

`'layer'` if `targetLayerId` is set, otherwise `'canvas'`. Set automatically
from the constructor — subclasses don't need to re-declare.

#### Inherited from

`ContentLODBehaviour.scope`

***

### shortcuts?

> `readonly` `optional` **shortcuts?**: readonly `string`[]

#### Inherited from

`ContentLODBehaviour.shortcuts`

***

### targetLayerId?

> `readonly` `optional` **targetLayerId?**: `string`

#### Inherited from

`ContentLODBehaviour.targetLayerId`

## Accessors

### enabled

#### Get Signature

> **get** **enabled**(): `boolean`

The developer's enable flag. A behaviour suspended by its `modes` still reports `true`.

##### Returns

`boolean`

#### Inherited from

`ContentLODBehaviour.enabled`

***

### hasGestureClaim

#### Get Signature

> **get** `protected` **hasGestureClaim**(): `boolean`

Does this behaviour currently hold the gesture?

##### Returns

`boolean`

#### Inherited from

`ContentLODBehaviour.hasGestureClaim`

***

### isEnabled

#### Get Signature

> **get** `protected` **isEnabled**(): `boolean`

Convenience `if (!enabled) return;` for use inside event handlers
(without rebinding `this` cost). `false` while suspended by `modes`.

##### Returns

`boolean`

#### Inherited from

`ContentLODBehaviour.isEnabled`

***

### isRegistered

#### Get Signature

> **get** **isRegistered**(): `boolean`

`true` once `register(ctx)` has run. Lets the registry skip already-wired behaviours.

##### Returns

`boolean`

#### Inherited from

`ContentLODBehaviour.isRegistered`

## Methods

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

`ContentLODBehaviour.claimGesture`

***

### destroy()

> **destroy**(): `void`

Called by `BehaviourRegistry.unregister(id)`. Drops subscriptions.

#### Returns

`void`

#### Inherited from

`ContentLODBehaviour.destroy`

***

### disable()

> **disable**(): `void`

#### Returns

`void`

#### Inherited from

`ContentLODBehaviour.disable`

***

### enable()

> **enable**(): `void`

#### Returns

`void`

#### Inherited from

`ContentLODBehaviour.enable`

***

### getOptions()

> **getOptions**(): `Readonly`\<`TOptions`\>

Snapshot of the current (merged) options — seeds a settings editor.

#### Returns

`Readonly`\<`TOptions`\>

#### Inherited from

`ContentLODBehaviour.getOptions`

***

### isExempt()

> `protected` **isExempt**(`_id`): `boolean`

Override hook — elements whose content stays visible **even when the band
would hide it** (e.g. always-show the most central nodes' labels). Default:
no exemptions. Consulted only while the band is hiding, so it never
over-hides.

#### Parameters

##### \_id

`string`

#### Returns

`boolean`

#### Inherited from

`ContentLODBehaviour.isExempt`

***

### onDestroy()

> `protected` **onDestroy**(): `void`

Cleanup on destroy. Default no-op.

#### Returns

`void`

#### Inherited from

`ContentLODBehaviour.onDestroy`

***

### onDisable()

> `protected` **onDisable**(): `void`

Hook fired on disable.

#### Returns

`void`

#### Inherited from

`ContentLODBehaviour.onDisable`

***

### onEnable()

> `protected` **onEnable**(): `void`

Hook fired when the developer enables the behaviour.

#### Returns

`void`

#### Inherited from

`ContentLODBehaviour.onEnable`

***

### onFullReconcile()

> `protected` **onFullReconcile**(): `void`

Override hook — runs on every **full** reconcile (register / enable / data
change / option change), after [refreshExemptions](#refreshexemptions). For a subclass that
also pushes layer-wide config to the renderer (a label-size policy): the
renderer may not exist at register time, and a data change can mean a
remounted one, so re-pushing here keeps it current. Default no-op.

#### Returns

`void`

#### Inherited from

`ContentLODBehaviour.onFullReconcile`

***

### onOptionsChanged()

> `protected` **onOptionsChanged**(): `void`

A live option patch (band, exemption knobs) re-applies with a full sweep.
`enabled` is handled by the base `setOptions` before this runs.

#### Returns

`void`

#### Inherited from

`ContentLODBehaviour.onOptionsChanged`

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

`ContentLODBehaviour.onRegister`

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

`ContentLODBehaviour.reArm`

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

`ContentLODBehaviour.recordOptions`

***

### refreshExemptions()

> `protected` **refreshExemptions**(): `void`

Override hook — recompute the exemption set. Called before every **full**
sweep (data change / enable / `setOptions`), so an exemption derived from
topology (degree centrality) stays current, while zoom-only reflows skip it.

#### Returns

`void`

#### Inherited from

`ContentLODBehaviour.refreshExemptions`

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

`ContentLODBehaviour.register`

***

### releaseGesture()

> `protected` **releaseGesture**(): `void`

End this behaviour's gesture claim. Safe to call any number of times and
when no claim is held — the arbiter identifies claims by token, so a stale
release can never evict a later owner.

#### Returns

`void`

#### Inherited from

`ContentLODBehaviour.releaseGesture`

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

`ContentLODBehaviour.serializeDefinition`

***

### setContentVisible()

> `protected` **setContentVisible**(`renderer`, `id`, `visible`): `void`

Show / hide this behaviour's content kind on one element (a node or an
edge, per [contentTarget](#contenttarget)). Subclasses route to the matching renderer
toggle (`setShapeTextVisible` / `setConnectorTextVisible` / `…Icon…` / …).

#### Parameters

##### renderer

[`IElementRenderer`](../../../canvas/src/interfaces/IElementRenderer.md)

##### id

`string`

##### visible

`boolean`

#### Returns

`void`

#### Overrides

`ContentLODBehaviour.setContentVisible`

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

`ContentLODBehaviour.setModes`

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

`ContentLODBehaviour.setOptions`
