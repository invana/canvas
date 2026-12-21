# Type Alias: LayoutEvents

> **LayoutEvents** = `object`

Lifecycle events fired by every `Layout`.

Subclass-specific telemetry (e.g. d3-force's `alpha`) belongs on a
subclass-specific event map, not here.

## Properties

### end

> **end**: `object`

#### reason

> **reason**: [`LayoutEndReason`](LayoutEndReason.md)

***

### progress

> **progress**: `object`

An off-screen solve advanced: `done` of `total` iterations are finished.
Emitted by iterative layouts that settle before drawing (d3-force with
`animate: false`), so a UI can say why the canvas is still empty.

Separate from `tick` on purpose: `tick` means "positions were written",
and the graph layer reveals nodes on it — progress writes nothing.

#### done

> **done**: `number`

#### total

> **total**: `number`

***

### start

> **start**: `object`

Run is about to produce positions. Optional run-size / animation metadata
lets a `Canvas.runLayout` bridge forward it onto the canvas bus as
`layout:run:start` without reaching into layer internals. Every field is
optional — a layout that doesn't know (or care) emits `{}`, and the bridge
substitutes `0` / `false`.

 - `nodeCount` / `edgeCount` — size of the run, for progress UIs / telemetry.
 - `animate` — whether the run animates its settle (iterative force sims)
   vs. jumps straight to final positions; render policies branch on it.

#### animate?

> `optional` **animate?**: `boolean`

#### edgeCount?

> `optional` **edgeCount?**: `number`

#### nodeCount?

> `optional` **nodeCount?**: `number`

***

### tick

> **tick**: `Record`\<`string`, `never`\>

***

### transition

> **transition**: `object`

A position **transition** advanced one frame — a one-shot layout gliding
nodes from where they were to where the run put them. `progress` is the
**eased** fraction of the glide, `0..1`, and reaches exactly `1` on the
last frame (before `end`). A run that snaps emits none.

Separate from `tick` on purpose: `tick` means "the layout placed nodes",
and fitters react to it as such; this is per-frame motion, which a
[LayoutRunOptions.fitCamera](../interfaces/LayoutRunOptions.md#fitcamera) run follows with the camera.

#### progress

> **progress**: `number`
