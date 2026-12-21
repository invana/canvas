# Class: UnsavedChangesBehaviour

What `BehaviourRegistry` sees.

## Extends

- [`Behaviour`](../../../canvas/src/classes/Behaviour.md)\<[`UnsavedChangesBehaviourOptions`](../interfaces/UnsavedChangesBehaviourOptions.md)\>

## Constructors

### Constructor

> **new UnsavedChangesBehaviour**(`opts`): `UnsavedChangesBehaviour`

#### Parameters

##### opts

[`UnsavedChangesBehaviourOptions`](../interfaces/UnsavedChangesBehaviourOptions.md)

#### Returns

`UnsavedChangesBehaviour`

#### Overrides

[`Behaviour`](../../../canvas/src/classes/Behaviour.md).[`constructor`](../../../canvas/src/classes/Behaviour.md#constructor)

## Properties

### \_enabled

> `protected` **\_enabled**: `boolean`

Whether the behaviour is **live**: the developer's flag ([enabled](#enabled))
*and* the current interaction mode being one of [BehaviourOptions.modes](../../../canvas/src/interfaces/BehaviourOptions.md#modes).
Subclasses gate their handlers on this (or [isEnabled](#isenabled)); only the base
writes it.

#### Inherited from

[`Behaviour`](../../../canvas/src/classes/Behaviour.md).[`_enabled`](../../../canvas/src/classes/Behaviour.md#_enabled)

***

### \_options

> `protected` **\_options**: [`UnsavedChangesBehaviourOptions`](../interfaces/UnsavedChangesBehaviourOptions.md)

The construction options, merged in-place by [setOptions](#setoptions). Named
`_options` (not `options`) so subclasses that expose a bespoke
`get options()` snapshot don't collide with it. Subclasses read their live
config from here (or from fields re-synced in [onOptionsChanged](#onoptionschanged)).

#### Inherited from

[`Behaviour`](../../../canvas/src/classes/Behaviour.md).[`_options`](../../../canvas/src/classes/Behaviour.md#_options)

***

### ctx?

> `protected` `optional` **ctx?**: [`CanvasContext`](../../../canvas/src/interfaces/CanvasContext.md)

#### Inherited from

[`Behaviour`](../../../canvas/src/classes/Behaviour.md).[`ctx`](../../../canvas/src/classes/Behaviour.md#ctx)

***

### events

> `readonly` **events**: [`EventEmitter`](../../../canvas/src/classes/EventEmitter.md)\<[`UnsavedChangesEventMap`](../interfaces/UnsavedChangesEventMap.md)\>

***

### id

> `readonly` **id**: `string`

#### Inherited from

[`Behaviour`](../../../canvas/src/classes/Behaviour.md).[`id`](../../../canvas/src/classes/Behaviour.md#id)

***

### kind

> `readonly` **kind**: `"unsaved-changes"` = `'unsaved-changes'`

Stable **class kind** — a minification-safe discriminator matching the
`@invana/canvas-ui` settings-editor registry key (e.g. `'drag-pan'`,
`'wheel-zoom'`). Distinct from [id](../../../graph-layer-maplibre/src/classes/DrawGeoFeatureBehaviour.md#id) (the per-instance key): all
`DragPanBehaviour` instances share `kind: 'drag-pan'`. Concrete behaviours
set it as a class field; left `undefined` on any that haven't, so consumers
fall back (e.g. to the class name). Lets domain-free tooling resolve an
instance's editor without an `instanceof` ladder.

#### Overrides

[`Behaviour`](../../../canvas/src/classes/Behaviour.md).[`kind`](../../../canvas/src/classes/Behaviour.md#kind)

***

### scope

> `readonly` **scope**: `"canvas"` \| `"layer"`

`'layer'` if `targetLayerId` is set, otherwise `'canvas'`. Set automatically
from the constructor — subclasses don't need to re-declare.

#### Inherited from

[`Behaviour`](../../../canvas/src/classes/Behaviour.md).[`scope`](../../../canvas/src/classes/Behaviour.md#scope)

***

### shortcuts?

> `readonly` `optional` **shortcuts?**: readonly `string`[]

#### Inherited from

[`Behaviour`](../../../canvas/src/classes/Behaviour.md).[`shortcuts`](../../../canvas/src/classes/Behaviour.md#shortcuts)

***

### targetLayerId?

> `readonly` `optional` **targetLayerId?**: `string`

#### Inherited from

[`Behaviour`](../../../canvas/src/classes/Behaviour.md).[`targetLayerId`](../../../canvas/src/classes/Behaviour.md#targetlayerid)

## Accessors

### count

#### Get Signature

> **get** **count**(): `number`

How many elements are new, edited or deleted since the mark.

##### Returns

`number`

***

### current

#### Get Signature

> **get** **current**(): [`UnsavedChangesSummary`](../interfaces/UnsavedChangesSummary.md)

What is unsaved now.

##### Returns

[`UnsavedChangesSummary`](../interfaces/UnsavedChangesSummary.md)

***

### enabled

#### Get Signature

> **get** **enabled**(): `boolean`

The developer's enable flag. A behaviour suspended by its `modes` still reports `true`.

##### Returns

`boolean`

#### Inherited from

[`Behaviour`](../../../canvas/src/classes/Behaviour.md).[`enabled`](../../../canvas/src/classes/Behaviour.md#enabled)

***

### hasGestureClaim

#### Get Signature

> **get** `protected` **hasGestureClaim**(): `boolean`

Does this behaviour currently hold the gesture?

##### Returns

`boolean`

#### Inherited from

[`Behaviour`](../../../canvas/src/classes/Behaviour.md).[`hasGestureClaim`](../../../canvas/src/classes/Behaviour.md#hasgestureclaim)

***

### isEnabled

#### Get Signature

> **get** `protected` **isEnabled**(): `boolean`

Convenience `if (!enabled) return;` for use inside event handlers
(without rebinding `this` cost). `false` while suspended by `modes`.

##### Returns

`boolean`

#### Inherited from

[`Behaviour`](../../../canvas/src/classes/Behaviour.md).[`isEnabled`](../../../canvas/src/classes/Behaviour.md#isenabled)

***

### isRegistered

#### Get Signature

> **get** **isRegistered**(): `boolean`

`true` once `register(ctx)` has run. Lets the registry skip already-wired behaviours.

##### Returns

`boolean`

`true` once `register(ctx)` has run. Lets the registry skip already-wired behaviours.

#### Inherited from

[`Behaviour`](../../../canvas/src/classes/Behaviour.md).[`isRegistered`](../../../canvas/src/classes/Behaviour.md#isregistered)

## Methods

### before()

> **before**(`kind`, `id`): `Record`\<`string`, `unknown`\>

An edited element's content at the mark — its changed fields' saved
values, for showing *what* changed. `undefined` when it is not edited.

#### Parameters

##### kind

`"node"` \| `"edge"`

##### id

`string`

#### Returns

`Record`\<`string`, `unknown`\>

***

### changes()

> **changes**(): [`Delta`](../../../canvas/src/interfaces/Delta.md)\<[`GraphNode`](../interfaces/GraphNode.md)\<`unknown`\>, [`GraphEdge`](../interfaces/GraphEdge.md)\<`unknown`\>\>

The unsaved changes as one net `Delta` — what the host sends to its
backend: new elements in full, edited ones as a patch of their changed
content fields at their current values, deleted ones by id.

#### Returns

[`Delta`](../../../canvas/src/interfaces/Delta.md)\<[`GraphNode`](../interfaces/GraphNode.md)\<`unknown`\>, [`GraphEdge`](../interfaces/GraphEdge.md)\<`unknown`\>\>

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

[`Behaviour`](../../../canvas/src/classes/Behaviour.md).[`claimGesture`](../../../canvas/src/classes/Behaviour.md#claimgesture)

***

### destroy()

> **destroy**(): `void`

Called by `BehaviourRegistry.unregister(id)`. Drops subscriptions.

#### Returns

`void`

#### Inherited from

[`Behaviour`](../../../canvas/src/classes/Behaviour.md).[`destroy`](../../../canvas/src/classes/Behaviour.md#destroy)

***

### disable()

> **disable**(): `void`

#### Returns

`void`

#### Inherited from

[`Behaviour`](../../../canvas/src/classes/Behaviour.md).[`disable`](../../../canvas/src/classes/Behaviour.md#disable)

***

### discard()

> **discard**(): `void`

Put the board back at the mark, as one undoable entry (`'discard changes'`):
new elements go, deleted ones come back, edited ones take their saved values.

#### Returns

`void`

***

### enable()

> **enable**(): `void`

#### Returns

`void`

#### Inherited from

[`Behaviour`](../../../canvas/src/classes/Behaviour.md).[`enable`](../../../canvas/src/classes/Behaviour.md#enable)

***

### getOptions()

> **getOptions**(): `Readonly`\<`TOptions`\>

Snapshot of the current (merged) options — seeds a settings editor.

#### Returns

`Readonly`\<`TOptions`\>

#### Inherited from

[`Behaviour`](../../../canvas/src/classes/Behaviour.md).[`getOptions`](../../../canvas/src/classes/Behaviour.md#getoptions)

***

### markSaved()

> **markSaved**(): `void`

The host saved: what the board holds now is the new mark, and every mark clears.

#### Returns

`void`

***

### onDestroy()

> `protected` **onDestroy**(): `void`

Cleanup on destroy. Default no-op.

#### Returns

`void`

#### Overrides

[`Behaviour`](../../../canvas/src/classes/Behaviour.md).[`onDestroy`](../../../canvas/src/classes/Behaviour.md#ondestroy)

***

### onDisable()

> `protected` **onDisable**(): `void`

Hook fired on disable.

#### Returns

`void`

#### Overrides

[`Behaviour`](../../../canvas/src/classes/Behaviour.md).[`onDisable`](../../../canvas/src/classes/Behaviour.md#ondisable)

***

### onEnable()

> `protected` **onEnable**(): `void`

Hook fired when the developer enables the behaviour.

#### Returns

`void`

#### Overrides

[`Behaviour`](../../../canvas/src/classes/Behaviour.md).[`onEnable`](../../../canvas/src/classes/Behaviour.md#onenable)

***

### onOptionsChanged()

> `protected` **onOptionsChanged**(`_changes`): `void`

Hook fired after [setOptions](#setoptions) merges a patch (and after any `enabled`
toggle is applied). Default no-op. Override to apply an option change live:
a behaviour whose effect is wired in [onEnable](#onenable) (a pixi-viewport
plugin, a DOM listener) re-arms here; one that caches option values in
fields re-syncs them from `this._options` here. `changes` is the raw patch;
`this._options` already holds the merged result.

#### Parameters

##### \_changes

`Partial`\<`TOptions`\>

#### Returns

`void`

#### Inherited from

[`Behaviour`](../../../canvas/src/classes/Behaviour.md).[`onOptionsChanged`](../../../canvas/src/classes/Behaviour.md#onoptionschanged)

***

### onRegister()

> `protected` **onRegister**(`ctx`): `void`

Subscribe to events / setup any handler resources.

#### Parameters

##### ctx

[`CanvasContext`](../../../canvas/src/interfaces/CanvasContext.md)

#### Returns

`void`

#### Overrides

[`Behaviour`](../../../canvas/src/classes/Behaviour.md).[`onRegister`](../../../canvas/src/classes/Behaviour.md#onregister)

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

[`Behaviour`](../../../canvas/src/classes/Behaviour.md).[`reArm`](../../../canvas/src/classes/Behaviour.md#rearm)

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

[`Behaviour`](../../../canvas/src/classes/Behaviour.md).[`recordOptions`](../../../canvas/src/classes/Behaviour.md#recordoptions)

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

[`Behaviour`](../../../canvas/src/classes/Behaviour.md).[`register`](../../../canvas/src/classes/Behaviour.md#register)

***

### releaseGesture()

> `protected` **releaseGesture**(): `void`

End this behaviour's gesture claim. Safe to call any number of times and
when no claim is held — the arbiter identifies claims by token, so a stale
release can never evict a later owner.

#### Returns

`void`

#### Inherited from

[`Behaviour`](../../../canvas/src/classes/Behaviour.md).[`releaseGesture`](../../../canvas/src/classes/Behaviour.md#releasegesture)

***

### revert()

> **revert**(`kind`, `id`): `void`

Put one element back at the mark, as one undoable entry (`'revert <id>'`):
a new one goes (a node with the relationships drawn to it), an edited one
takes its saved values, a deleted one comes back (a node with the deleted
relationships that hung on it).

#### Parameters

##### kind

`"node"` \| `"edge"`

##### id

`string`

#### Returns

`void`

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

[`Behaviour`](../../../canvas/src/classes/Behaviour.md).[`serializeDefinition`](../../../canvas/src/classes/Behaviour.md#serializedefinition)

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

[`Behaviour`](../../../canvas/src/classes/Behaviour.md).[`setModes`](../../../canvas/src/classes/Behaviour.md#setmodes)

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

[`Behaviour`](../../../canvas/src/classes/Behaviour.md).[`setOptions`](../../../canvas/src/classes/Behaviour.md#setoptions)
