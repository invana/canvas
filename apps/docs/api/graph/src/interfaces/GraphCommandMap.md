# Interface: GraphCommandMap

The graph commands and their `args` — the command map `GraphCanvas.commands`
is typed with (over [GraphCanvasCommandMap](../type-aliases/GraphCanvasCommandMap.md)). Keys match the table above.

## Properties

### clipboard.copy

> **clipboard.copy**: `object`

#### clickSelectId?

> `optional` **clickSelectId?**: `string`

#### layerId?

> `optional` **layerId?**: `string`

***

### clipboard.cut

> **clipboard.cut**: `object`

#### clickSelectId?

> `optional` **clickSelectId?**: `string`

#### layerId?

> `optional` **layerId?**: `string`

***

### clipboard.delete

> **clipboard.delete**: `object`

#### clickSelectId?

> `optional` **clickSelectId?**: `string`

#### layerId?

> `optional` **layerId?**: `string`

***

### clipboard.paste

> **clipboard.paste**: `object`

#### clickSelectId?

> `optional` **clickSelectId?**: `string`

#### layerId?

> `optional` **layerId?**: `string`

***

### graph.clear

> **graph.clear**: `object`

#### layerId?

> `optional` **layerId?**: `string`

***

### graph.collapseAll

> **graph.collapseAll**: `object`

#### layerId?

> `optional` **layerId?**: `string`

***

### graph.copyId

> **graph.copyId**: `object`

#### clickSelectId?

> `optional` **clickSelectId?**: `string`

#### layerId?

> `optional` **layerId?**: `string`

#### target?

> `optional` **target?**: [`CommandTarget`](CommandTarget.md)

***

### graph.edgeType

> **graph.edgeType**: `object`

#### layerId?

> `optional` **layerId?**: `string`

#### types?

> `optional` **types?**: `string`[]

#### value?

> `optional` **value?**: `string`

***

### graph.erase

> **graph.erase**: `object`

#### clickSelectId?

> `optional` **clickSelectId?**: `string`

#### layerId?

> `optional` **layerId?**: `string`

***

### graph.expandAll

> **graph.expandAll**: `object`

#### layerId?

> `optional` **layerId?**: `string`

***

### graph.filter

> **graph.filter**: `object`

#### filter?

> `optional` **filter?**: [`GraphFilter`](GraphFilter.md)

#### layerId?

> `optional` **layerId?**: `string`

#### match?

> `optional` **match?**: `"all"` \| `"any"`

#### mode?

> `optional` **mode?**: [`FilterMode`](../type-aliases/FilterMode.md)

#### rules?

> `optional` **rules?**: readonly [`FilterRule`](FilterRule.md)[]

***

### graph.filterClear

> **graph.filterClear**: `object`

#### layerId?

> `optional` **layerId?**: `string`

***

### graph.filterCount

> **graph.filterCount**: `object`

#### layerId?

> `optional` **layerId?**: `string`

***

### graph.filterMode

> **graph.filterMode**: `object`

#### layerId?

> `optional` **layerId?**: `string`

#### value?

> `optional` **value?**: [`FilterMode`](../type-aliases/FilterMode.md)

***

### graph.fitPinned

> **graph.fitPinned**: `object`

#### layerId?

> `optional` **layerId?**: `string`

#### padding?

> `optional` **padding?**: `number`

***

### graph.focus

> **graph.focus**: `object` & `object`

#### Type Declaration

##### clickSelectId?

> `optional` **clickSelectId?**: `string`

##### layerId?

> `optional` **layerId?**: `string`

##### target?

> `optional` **target?**: [`CommandTarget`](CommandTarget.md)

#### Type Declaration

##### zoom?

> `optional` **zoom?**: `number`

***

### graph.hiddenCount

> **graph.hiddenCount**: `object`

#### layerId?

> `optional` **layerId?**: `string`

***

### graph.hide

> **graph.hide**: `object`

#### clickSelectId?

> `optional` **clickSelectId?**: `string`

#### layerId?

> `optional` **layerId?**: `string`

#### target?

> `optional` **target?**: [`CommandTarget`](CommandTarget.md)

***

### graph.hideType

> **graph.hideType**: `object`

#### clickSelectId?

> `optional` **clickSelectId?**: `string`

#### layerId?

> `optional` **layerId?**: `string`

#### target?

> `optional` **target?**: [`CommandTarget`](CommandTarget.md)

***

### graph.onlyPinned

> **graph.onlyPinned**: `object`

#### layerId?

> `optional` **layerId?**: `string`

***

### graph.pin

> **graph.pin**: `object`

#### clickSelectId?

> `optional` **clickSelectId?**: `string`

#### layerId?

> `optional` **layerId?**: `string`

#### target?

> `optional` **target?**: [`CommandTarget`](CommandTarget.md)

***

### graph.pinnedCount

> **graph.pinnedCount**: `object`

#### layerId?

> `optional` **layerId?**: `string`

***

### graph.redraw

> **graph.redraw**: `object`

#### layerId?

> `optional` **layerId?**: `string`

***

### graph.selectEnds

> **graph.selectEnds**: `object`

#### clickSelectId?

> `optional` **clickSelectId?**: `string`

#### layerId?

> `optional` **layerId?**: `string`

#### target?

> `optional` **target?**: [`CommandTarget`](CommandTarget.md)

***

### graph.showAll

> **graph.showAll**: `object`

#### layerId?

> `optional` **layerId?**: `string`

***

### graph.typeVisible

> **graph.typeVisible**: `object`

#### kind

> **kind**: `"node"` \| `"edge"`

#### layerId?

> `optional` **layerId?**: `string`

#### type

> **type**: `string`

***

### layout.activate

> **layout.activate**: `object`

#### value?

> `optional` **value?**: `string`

***

### layout.preset

> **layout.preset**: `object`

#### overrides?

> `optional` **overrides?**: `Record`\<`string`, `string`\>

#### value?

> `optional` **value?**: `string`

***

### layout.presetRun

> **layout.presetRun**: `undefined`

***

### select.clear

> **select.clear**: `object`

#### clickSelectId?

> `optional` **clickSelectId?**: `string`

***

### select.mode

> **select.mode**: `object`

#### labels?

> `optional` **labels?**: `Record`\<`string`, `string`\>

#### modes?

> `optional` **modes?**: `Record`\<`string`, `string`\>

#### value?

> `optional` **value?**: `string`

***

### tool.active

> **tool.active**: `object`

#### tools?

> `optional` **tools?**: `string`[]

#### value?

> `optional` **value?**: `string`

***

### tool.nodeKind

> **tool.nodeKind**: `object`

#### kinds?

> `optional` **kinds?**: `Record`\<`string`, `string`\>

#### value?

> `optional` **value?**: `string`
