# Interface: DetailTemplates\<L\>

A board's Detail levels: one patch and one label per level, and where it opens.

## Type Parameters

### L

`L` *extends* `string` = `string`

## Properties

### descriptions?

> `optional` **descriptions?**: `Partial`\<`Record`\<`L`, `string`\>\>

One line under a level in the switcher's dropdown and the Detail submenu — what it draws.

***

### initial

> **initial**: `L`

***

### options

> **options**: `Record`\<`L`, `string`\>

The switcher's label per level, in the order it lists them.

***

### templates

> **templates**: `Record`\<`L`, `Partial`\<[`CanvasConfig`](../../../canvas-react/src/interfaces/CanvasConfig.md)\>\>
