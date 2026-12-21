# Interface: EngineCommandMap

The engine's commands and their `args` — the command map (`CommandMap`) that types
`canvas.commands` (`canvas.commands.run('camera.fit', { padding: 40 })` is
checked; any other name still takes `unknown`). Keys match the table above;
the built-in registrations below are checked against it.

## Properties

### background.grid

> **background.grid**: `object`

#### layerId?

> `optional` **layerId?**: `string`

#### patternType?

> `optional` **patternType?**: `"dots"` \| `"grid"` \| `"lines"`

***

### behaviour.toggle

> **behaviour.toggle**: `object`

#### id

> **id**: `string`

***

### camera.fit

> **camera.fit**: `object`

#### layerId?

> `optional` **layerId?**: `string`

#### padding?

> `optional` **padding?**: `number`

***

### camera.pan

> **camera.pan**: `object`

#### dx?

> `optional` **dx?**: `number`

#### dy?

> `optional` **dy?**: `number`

***

### camera.reset

> **camera.reset**: `undefined`

***

### camera.zoomIn

> **camera.zoomIn**: `object`

#### factor?

> `optional` **factor?**: `number`

***

### camera.zoomOut

> **camera.zoomOut**: `object`

#### factor?

> `optional` **factor?**: `number`

***

### camera.zoomTo

> **camera.zoomTo**: `object`

A picker hands `value` back as a string; a fixed-level button passes a number.

#### levels?

> `optional` **levels?**: `number`[]

#### value?

> `optional` **value?**: `string` \| `number`

***

### history.redo

> **history.redo**: `undefined`

***

### history.undo

> **history.undo**: `undefined`

***

### layer.visible

> **layer.visible**: `object`

#### id

> **id**: `string`

***

### layout.activate

> **layout.activate**: `object`

#### value?

> `optional` **value?**: `string`

***

### layout.run

> **layout.run**: `object`

#### id?

> `optional` **id?**: `string`

***

### layout.stop

> **layout.stop**: `undefined`

***

### layout.toggle

> **layout.toggle**: `object`

#### id?

> `optional` **id?**: `string`

***

### view.lock

> **view.lock**: `object`

#### behaviourIds?

> `optional` **behaviourIds?**: `string`[]
