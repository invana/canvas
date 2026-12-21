# Interface: PositionTransitionOptions

Options for [animatePositions](../functions/animatePositions.md).

Positions are passed as flat `Float32Array`s of length `n * 2` — `x, y`
interleaved per node — the same shape `GraphStore.setPositionsBulk` consumes,
so a layout can hand its result buffer straight through.

## Properties

### duration

> **duration**: `number`

Transition duration in milliseconds. `<= 0` snaps to `to` immediately.

***

### easing?

> `optional` **easing?**: [`Easing`](../type-aliases/Easing.md)

Eased progress curve. Default [easeOutCubic](../variables/easeOutCubic.md).

***

### from

> **from**: `Float32Array`

Start positions (`n * 2`, x/y interleaved). Usually the nodes' current spots.

***

### onComplete?

> `optional` **onComplete?**: () => `void`

Fires once when the transition finishes naturally. NOT called on `cancel()`.

#### Returns

`void`

***

### onFrame

> **onFrame**: (`xy`, `progress`) => `void`

Called once per frame with the interpolated buffer — write it straight to
the store (e.g. `store.setPositionsBulk(ids, xy)`). The SAME buffer is
reused every frame; copy it if you need to retain it.

`progress` is the **eased** fraction of the transition, `0..1` — the same
factor the buffer was interpolated with — and is exactly `1` on the final
frame. Lets a caller move something else in lock-step (e.g. the camera).

#### Parameters

##### xy

`Float32Array`

##### progress

`number`

#### Returns

`void`

***

### to

> **to**: `Float32Array`

Target positions (`n * 2`, x/y interleaved). The computed layout result.
