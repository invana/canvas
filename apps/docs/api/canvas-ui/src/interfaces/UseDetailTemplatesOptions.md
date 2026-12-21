# Interface: UseDetailTemplatesOptions\<L\>

## Extends

- [`DetailConfigOptions`](DetailConfigOptions.md)

## Type Parameters

### L

`L` *extends* `string`

## Properties

### canvas

> **canvas**: `GraphCanvas`

***

### config

> **config**: [`CanvasConfig`](../../../canvas-react/src/interfaces/CanvasConfig.md)

***

### data

> **data**: `GraphData`

***

### detail

> **detail**: [`DetailTemplates`](DetailTemplates.md)\<`L`\>

***

### fitInsets?

> `optional` **fitInsets?**: [`FitInsets`](../../../canvas/src/interfaces/FitInsets.md)

Screen px the re-run's fit keeps clear on each side: the chrome floating over the board.

***

### fitMaxZoom?

> `optional` **fitMaxZoom?**: `number`

The re-run's fit never zooms in past this.

***

### fitMinZoom?

> `optional` **fitMinZoom?**: `number`

The re-run's fit never zooms out past this: a board too wide to read is
shown at this zoom, its top-left at the padding (`align: 'start'`), the
rest a pan or the minimap away. Default: no floor.

***

### fitPadding?

> `optional` **fitPadding?**: `number`

Screen-px margin of the re-run's fit. Default `60`.

***

### initial?

> `optional` **initial?**: `L`

Opens on this level instead of `detail.initial`.

***

### layerId?

> `optional` **layerId?**: `string`

The graph layer the bindings live on. Default `'graph'`.

#### Inherited from

[`DetailConfigOptions`](DetailConfigOptions.md).[`layerId`](DetailConfigOptions.md#layerid)

***

### layout

> **layout**: `string`

The layout a level change re-runs.

***

### structures?

> `optional` **structures?**: `Record`\<`string`, [`DetailStructureBuilder`](../type-aliases/DetailStructureBuilder.md)\>

Per-type structure builders, by the prefix before `:*`.

#### Inherited from

[`DetailConfigOptions`](DetailConfigOptions.md).[`structures`](DetailConfigOptions.md#structures)

***

### wildcard?

> `optional` **wildcard?**: `string`

The node type that stands for "every other type". Default `'*'`.

#### Inherited from

[`DetailConfigOptions`](DetailConfigOptions.md).[`wildcard`](DetailConfigOptions.md#wildcard)
