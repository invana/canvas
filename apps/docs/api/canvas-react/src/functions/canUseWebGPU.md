# Function: canUseWebGPU()

> **canUseWebGPU**(): `boolean`

Whether WebGPU can be used for rendering here. Currently equivalent to
[hasWebGPUApi](hasWebGPUApi.md). This is the gate consumers should hang a "use WebGPU"
toggle on, so any future browser-specific exclusion lands here once and every
consumer and [resolveRenderPreference](resolveRenderPreference.md) pick it up.

## Returns

`boolean`
