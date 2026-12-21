# Function: hasWebGL()

> **hasWebGL**(): `boolean`

Whether a WebGL (`webgl2`/`webgl`) context can be created — the floor for
rendering. If this is false and WebGPU is unusable too, the canvas can't
initialise on this browser at all.

**Probed once, and the probe's context is released.** Answering means creating
a real context, and browsers cap live contexts (~16 in Chrome) by evicting the
oldest — a live canvas's own among them. A consumer calling this from a React
render (a capability notice) used to create one per render. The answer cannot
change within a page, so it is memoised.

## Returns

`boolean`
