# Interface: ElkLayoutFields

Flat form-field shape. `defaultNodeSize: { width, height }` is split into
`defaultNodeWidth` / `defaultNodeHeight` (see `mapping.ts`); everything else
matches [ElkLayoutOptions](ElkLayoutOptions.md) 1:1.

## Properties

### algorithm?

> `optional` **algorithm?**: `ElkAlgorithm`

***

### defaultNodeHeight?

> `optional` **defaultNodeHeight?**: `number`

***

### defaultNodeWidth?

> `optional` **defaultNodeWidth?**: `number`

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

***

### layerSpacing?

> `optional` **layerSpacing?**: `number`

***

### nodeSpacing?

> `optional` **nodeSpacing?**: `number`

***

### packAspectRatio?

> `optional` **packAspectRatio?**: `number`

***

### packGroups?

> `optional` **packGroups?**: `boolean`

***

### packSpacing?

> `optional` **packSpacing?**: `number`

***

### packToViewport?

> `optional` **packToViewport?**: `boolean`

***

### padding?

> `optional` **padding?**: `number`

***

### partitionBy?

> `optional` **partitionBy?**: `string`

Dotted path the column is read from (`data.lane`).

***

### partitionOrder?

> `optional` **partitionOrder?**: `string`

The values in column order, comma-separated (`source, step, sink`).

***

### transition?

> `optional` **transition?**: `boolean`

***

### transitionEase?

> `optional` **transitionEase?**: `string`
