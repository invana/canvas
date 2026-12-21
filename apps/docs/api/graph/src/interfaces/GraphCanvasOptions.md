# Interface: GraphCanvasOptions

Construction options for [GraphCanvas](../classes/GraphCanvas.md): the engine's, plus the clipboard and the layout presets.

## Extends

- `CanvasOptions`

## Properties

### actor?

> `optional` **actor?**: `string`

The session actor — who `canvas.history` attributes a change to when the
write names nobody (`applyDelta(delta, { actor })` names one). Free text:
`'user'`, `'user:ravi'`, `'engine'`, `'assistant'`. Default `'user'`;
settable later through [Canvas.actor](../classes/GraphCanvas.md#actor).

#### Inherited from

`CanvasOptions.actor`

***

### antialias?

> `optional` **antialias?**: `boolean`

GPU MSAA. Default `true`. Auto-disabled on the Canvas backend.

#### Inherited from

`CanvasOptions.antialias`

***

### autoResize?

> `optional` **autoResize?**: `boolean`

Automatically resize the renderer and camera when the container element
changes size. Covers both window resize and programmatic expand/collapse.
Uses `ResizeObserver` internally. Default `false`.

#### Inherited from

`CanvasOptions.autoResize`

***

### backgroundColor?

> `optional` **backgroundColor?**: `number`

Background colour. Default `0` (black, but only visible when `opaque: true`).

#### Inherited from

`CanvasOptions.backgroundColor`

***

### clipboard?

> `optional` **clipboard?**: `object`

Every `GraphLayer` gets a `GraphClipboard`; `pasteOffset` shifts pasted nodes (default `{ x: 24, y: 24 }`).

#### pasteOffset?

> `optional` **pasteOffset?**: [`Vec2`](Vec2.md)

***

### config?

> `optional` **config?**: [`CanvasConfig`](../../../canvas-react/src/interfaces/CanvasConfig.md)

Serialisable visual config applied at the end of `init()` to the
layers/behaviours already added (by id): each slice is pushed to the
instance's `setOptions`, and behaviours with `enabled: true` are turned on.
The single place to set all settings. Pure JSON — see [CanvasConfig](../../../canvas-react/src/interfaces/CanvasConfig.md).

#### Inherited from

`CanvasOptions.config`

***

### container?

> `optional` **container?**: `HTMLElement`

DOM element pixi mounts its `<canvas>` into. Required by `init()`.

#### Inherited from

`CanvasOptions.container`

***

### height?

> `optional` **height?**: `number`

Viewport height in CSS pixels. Default = `container.clientHeight`.

#### Inherited from

`CanvasOptions.height`

***

### hello?

> `optional` **hello?**: `boolean`

Suppress pixi's "PixiJS X.X.X" startup log. Default `true`.

#### Inherited from

`CanvasOptions.hello`

***

### id?

> `optional` **id?**: `string`

Stable identifier for this Canvas instance. Used as the source id on
envelopes published by the bus's own `emit()`. Default: `'canvas'`.
Override when running multiple Canvas instances in one document.

#### Inherited from

`CanvasOptions.id`

***

### layoutPresets?

> `optional` **layoutPresets?**: readonly [`LayoutPresetSpec`](LayoutPresetSpec.md)[]

The presets `applyLayoutPreset` and the `layout.preset` command offer. Default [DEFAULT\_LAYOUT\_PRESETS](../variables/DEFAULT_LAYOUT_PRESETS.md).

***

### opaque?

> `optional` **opaque?**: `boolean`

`true` → opaque scene, `backgroundAlpha = 1` (skips per-frame blend).

#### Inherited from

`CanvasOptions.opaque`

***

### powerPreference?

> `optional` **powerPreference?**: `"high-performance"` \| `"low-power"`

GPU power preference. Default `'high-performance'`.

#### Inherited from

`CanvasOptions.powerPreference`

***

### preference?

> `optional` **preference?**: [`RenderPreference`](../../../canvas/src/type-aliases/RenderPreference.md)

Preferred backend ([RenderPreference](../../../canvas/src/type-aliases/RenderPreference.md)). Default `'webgpu'`
(WebGPU-first). Passed to the renderer verbatim — `'canvas'` mounts the 2D
backend rather than being folded into `'webgl'`.

PixiJS's WebGPU renderer can crash at *render* time on some browser/driver
combinations (a null bind-group during pipeline setup), which no init-time
guard can catch. When that happens the engine halts its render loop and
emits `'canvas:renderer:fallback'` so the host can degrade to WebGL (the
`@invana/canvas-react` `<Canvas>` does this automatically). Pixi's own
auto-fallback still covers browsers with no WebGPU at all; pass `'webgl'`
explicitly to opt out of WebGPU entirely.

#### Inherited from

`CanvasOptions.preference`

***

### renderer?

> `optional` **renderer?**: [`IRenderer`](../../../canvas/src/interfaces/IRenderer.md)

The drawing backend. Defaults to `@invana/renderer-pixijs` (the PixiJS
backend); supply one to override — a three.js backend, or
`HeadlessRenderer` for a test.

When supplied, `Canvas` calls `mount` on it; you do not mount it yourself.

#### Inherited from

`CanvasOptions.renderer`

***

### resolution?

> `optional` **resolution?**: `number`

Device pixel ratio. Default `window.devicePixelRatio`.

#### Inherited from

`CanvasOptions.resolution`

***

### suppressBrowserContextMenu?

> `optional` **suppressBrowserContextMenu?**: `boolean`

Suppress the browser's native right-click context menu on the canvas
element. Diagram apps typically want to show their own menu UI via the
`shape:contextmenu` / `connector:contextmenu` events. Default `true`.

Set to `false` if the app wants the OS context menu (e.g. for
accessibility / dev tooling on right-click).

#### Inherited from

`CanvasOptions.suppressBrowserContextMenu`

***

### telemetry?

> `optional` **telemetry?**: [`CanvasTelemetryConfig`](../../../canvas/src/interfaces/CanvasTelemetryConfig.md)

Telemetry to emit — independently toggle `traces` / `metrics` / `logging`
(see [CanvasTelemetryConfig](../../../canvas/src/interfaces/CanvasTelemetryConfig.md)). Each stream `true` uses the dep-free
console adapter, so `telemetry: { traces: true, metrics: true }` works with
zero extra installs; inject a real port (or use the opt-in
`@invana/canvas-telemetry-otel` package) to export to OTLP / HyperDX. The
engine + kernel stay vendor-free — the exporter lives outside.

`metrics` covers the per-frame FPS / phase stream the engine emits on
`render:loop:tick` (see frames); `traces` covers view-mutation,
event-bus, and per-gesture interaction spans.

#### Inherited from

`CanvasOptions.telemetry`

***

### width?

> `optional` **width?**: `number`

Viewport width in CSS pixels. Default = `container.clientWidth`.

#### Inherited from

`CanvasOptions.width`
