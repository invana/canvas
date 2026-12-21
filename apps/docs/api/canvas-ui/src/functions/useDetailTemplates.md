# Function: useDetailTemplates()

> **useDetailTemplates**\<`L`\>(`__namedParameters`): [`DetailTemplatesState`](../interfaces/DetailTemplatesState.md)\<`L`\>

The current Detail level, applied live: on a level change or new data the
level's patch is written with `canvas.update` and the layout re-runs with
the camera following. Nothing remounts — selection and camera survive.

## Type Parameters

### L

`L` *extends* `string`

## Parameters

### \_\_namedParameters

[`UseDetailTemplatesOptions`](../interfaces/UseDetailTemplatesOptions.md)\<`L`\>

## Returns

[`DetailTemplatesState`](../interfaces/DetailTemplatesState.md)\<`L`\>
