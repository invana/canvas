# Interface: EraseOptions

The serialisable subset of `EraseBehaviourOptions` this editor produces. The
`onErase` **callback** and the base `targetLayerId` / `enabled` / `shortcuts`
are out of scope; the `target` enum and the `modes` gate round-trip.

## Properties

### modes?

> `optional` **modes?**: `string`[]

Interaction modes the eraser is live in (`BehaviourOptions.modes`); `undefined` = every mode.

***

### target?

> `optional` **target?**: `EraseTargetKind`
