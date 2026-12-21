# Interface: ElkLayoutOptions

The subset of `ElkLayoutOptions` this editor produces — a serialisable patch.
`padding` is modelled as a single symmetric number (the per-side object form
is out of scope); `defaultNodeSize` is flattened into `defaultNodeWidth` /
`defaultNodeHeight`. Function options (`nodeSize`, `workerFactory`), the
free-form `layoutOptions` bag, and registry wiring (`id` / `targetLayerId`)
are out of scope; the tunable scalars round-trip. `transition` /
`transitionEase` come from the shared one-shot layout base.

## Properties

### algorithm?

> `optional` **algorithm?**: `ElkAlgorithm`

***

### defaultNodeSize?

> `optional` **defaultNodeSize?**: `object`

#### height?

> `optional` **height?**: `number`

#### width?

> `optional` **width?**: `number`

***

### direction?

> `optional` **direction?**: `ElkDirection`

***

### edgeNodeSpacing?

> `optional` **edgeNodeSpacing?**: `number`

***

### edgeRouting?

> `optional` **edgeRouting?**: `ElkEdgeRouting`

***

### edgeSpacing?

> `optional` **edgeSpacing?**: `number`

***

### includeGroups?

> `optional` **includeGroups?**: `boolean`

Lay out `parentId` groups as nested containers (compound layout).

***

### layerSpacing?

> `optional` **layerSpacing?**: `number`

***

### nodeSpacing?

> `optional` **nodeSpacing?**: `number`

***

### packAspectRatio?

> `optional` **packAspectRatio?**: `number`

The packed block's target width : height.

***

### packGroups?

> `optional` **packGroups?**: `boolean`

Pack the group frames in a block (`rectpacking`) instead of one layered problem.

***

### packSpacing?

> `optional` **packSpacing?**: `number`

The gap between packed frames, px.

***

### packToViewport?

> `optional` **packToViewport?**: `boolean`

Take the block's width : height from the canvas viewport.

***

### padding?

> `optional` **padding?**: `number`

`elk.padding` — symmetric graph padding (per-side object form omitted).

***

### partition?

> `optional` **partition?**: `object`

Pins each node to a column: the value at `bind`, looked up in `map`
(value → column). Mirrors the layout's `ValueLookup<number>`; the editor
round-trips `bind` and `map` only.

#### bind?

> `optional` **bind?**: `string`

#### map?

> `optional` **map?**: `Readonly`\<`Record`\<`string`, `number`\>\>

***

### transition?

> `optional` **transition?**: `boolean`

***

### transitionEase?

> `optional` **transitionEase?**: `string`
