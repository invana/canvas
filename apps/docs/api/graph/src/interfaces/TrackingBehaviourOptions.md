# Interface: TrackingBehaviourOptions

Constructor options for [TrackingBehaviour](../classes/TrackingBehaviour.md). All but the wiring are settings (`config.behaviours.<id>`).

## Extends

- [`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md)

## Properties

### cameraDriver?

> `optional` **cameraDriver?**: [`TrackingCameraDriver`](TrackingCameraDriver.md)

Wiring, not a setting: how follow moves the camera. Default: the canvas camera.

***

### courseEpsilonDeg?

> `optional` **courseEpsilonDeg?**: `number`

Write the heading only when it moved by at least this many degrees. Default `1`.

***

### courseKey?

> `optional` **courseKey?**: `string`

The `data` key the sampled heading is written to, or `null` to write none. Default `'course'`.

***

### enabled?

> `optional` **enabled?**: `boolean`

Default `false` — the developer explicitly enables.

#### Inherited from

[`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md).[`enabled`](../../../canvas/src/interfaces/BehaviourOptions.md#enabled)

***

### follow?

> `optional` **follow?**: `object`

Keep the camera on one object. `targetId: null` (or absent) follows nothing.

#### targetId

> **targetId**: `string`

***

### id

> **id**: `string`

#### Inherited from

[`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md).[`id`](../../../canvas/src/interfaces/BehaviourOptions.md#id)

***

### lostAfterMs?

> `optional` **lostAfterMs?**: `number`

No fix for longer than this → the `lost` state. Default `180000`.

***

### maxExtrapolateMs?

> `optional` **maxExtrapolateMs?**: `number`

Past the newest fix, dead-reckon for at most this long, then hold. Default `30000`.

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

### onFollowReleased?

> `optional` **onFollowReleased?**: (`targetId`) => `void`

Wiring, not a setting: called when the user takes the camera back and the follow is released.

#### Parameters

##### targetId

`string`

#### Returns

`void`

***

### onUnknownFix?

> `optional` **onUnknownFix?**: (`fix`) => `void`

Wiring, not a setting: called for a fix whose id is not a node of the layer (the fix is dropped).

#### Parameters

##### fix

[`Fix`](Fix.md)

#### Returns

`void`

***

### renderDelayMs?

> `optional` **renderDelayMs?**: `number`

Draw objects this far in the past so there are two fixes to interpolate between. Default `1500`.

***

### shortcuts?

> `optional` **shortcuts?**: readonly `string`[]

Gesture identifiers this behaviour claims. Used by `BehaviourRegistry`
for conflict warnings. Format is convention-free (`'shift+drag'`,
`'wheel+ctrl'`, `'rclick'`); registries match strings as-is.

#### Inherited from

[`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md).[`shortcuts`](../../../canvas/src/interfaces/BehaviourOptions.md#shortcuts)

***

### staleAfterMs?

> `optional` **staleAfterMs?**: `number`

No fix for longer than this → the `stale` state. Default `60000`.

***

### stoppedAfterMs?

> `optional` **stoppedAfterMs?**: `number`

How long the speed must stay below `stoppedBelowSpeed` before `stopped`. Default `30000`.

***

### stoppedBelowSpeed?

> `optional` **stoppedBelowSpeed?**: `number`

Speed (world units per second) below which an object counts as stopped. Unset = no `stopped` state.

***

### targetLayerId

> **targetLayerId**: `string`

Required — the `GraphLayer` id whose nodes the fixes move.

#### Overrides

[`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md).[`targetLayerId`](../../../canvas/src/interfaces/BehaviourOptions.md#targetlayerid)
