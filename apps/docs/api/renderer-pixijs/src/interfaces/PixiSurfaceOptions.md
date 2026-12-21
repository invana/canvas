# Interface: PixiSurfaceOptions

## Properties

### camera

> `readonly` **camera**: [`Camera`](../../../canvas/src/classes/Camera.md)

***

### hitFloorPx?

> `readonly` `optional` **hitFloorPx?**: `number`

***

### id

> `readonly` **id**: `string`

***

### onDestroy?

> `readonly` `optional` **onDestroy?**: (`surface`) => `void`

Called from [PixiSurface.destroy](../classes/PixiSurface.md#destroy), so the renderer can drop this
surface from the canvas-wide `PixiPointerRouter`. A surface that stays
registered after teardown would be picked against a destroyed index.

#### Parameters

##### surface

[`PixiSurface`](../classes/PixiSurface.md)

#### Returns

`void`

***

### parent

> `readonly` **parent**: `Container`

`ctx.world` for world space, `ctx.stage` for screen space.

***

### space

> `readonly` **space**: [`SurfaceSpace`](../../../canvas/src/type-aliases/SurfaceSpace.md)

***

### textureRegistry?

> `readonly` `optional` **textureRegistry?**: [`TextureRegistry`](../classes/TextureRegistry.md)
