# Interface: GraphLayerOptions

Constructor options for `GraphLayer`.

## Properties

### edge?

> `optional` **edge?**: [`EdgeOption`](EdgeOption.md)

Sibling of [node](#node) for edges.

***

### edgeTypes?

> `optional` **edgeTypes?**: `Readonly`\<`Record`\<`string`, `Partial`\<[`EdgeStyle`](EdgeStyle.md)\>\>\>

Per-edge-**type** styles — `{ read: { strokeColor: 0x2563eb, strokeWidth: 1.25 } }`.
An edge whose `type` is a key here takes that style on top of the layer
template ([edge](#edge)) and under its own `style` and active states:
template → edge type → layout geometry → per-edge `style` → states. `shape`
merges field by field; decorations and badges concatenate, as everywhere else.

Plain data, so a saved visualisation carries it, and `GraphLegendLayer`'s
edge rows draw each type's swatch from it with no second palette. Merged by
`setOptions` — `canvas.update({ layers: { graph: { edgeTypes } } })` adds or
replaces a type live.

***

### exportSkipTypes?

> `optional` **exportSkipTypes?**: readonly `string`[]

Node and edge **types** left out of [GraphLayer.exportData](../classes/GraphLayer.md#exportdata) — scenery
a host draws into the graph that is not data, so a saved state never
carries it. Replaced whole by `setOptions`.

***

### filter?

> `optional` **filter?**: [`GraphFilter`](GraphFilter.md)

The **filter**: rules on node fields; the nodes that do not match are
dimmed (the canonical `dimmed` state, held as owner `'filter'` so no other
dimmer clears it) or hidden (a derived hide, never the explicit `hidden`
flag, so *Show all* and a person's own hides are untouched). A layer
option like [hiddenTypes](#hiddentypes): written through `canvas.update` it is one
undo step (`edit:filter:*`), rides an export and a walkthrough step. Replaced
whole; `undefined` or no rules clears it. The Filter panel and the
`graph.filter*` commands write it. See [GraphFilter](GraphFilter.md).

***

### hiddenTypes?

> `optional` **hiddenTypes?**: `object`

Node and edge **types** drawn hidden — every element of a listed type, and
those that arrive later; an edge whose endpoint's type is hidden goes with
it. A layer option, so hiding a type through `canvas.update` is one undo
step, rides an export and is captured by a walkthrough step. Each list is
replaced whole. The legend and the `graph.typeVisible` command write it.

#### edge?

> `optional` **edge?**: `string`[]

#### node?

> `optional` **node?**: `string`[]

***

### hitFloorPx?

> `optional` **hitFloorPx?**: `number`

Minimum hover/click target in screen pixels, forwarded to the
internal `PrimitivesRenderer`. Default `6`.

Behaves as a *fallback*: exact geometric hits always win; only
when no shape contains the cursor does the dispatcher pick the
closest candidate within `hitFloorPx` screen pixels. See
`PrimitivesRendererOptions.hitFloorPx` for details.

***

### iconSet?

> `optional` **iconSet?**: `Readonly`\<`Record`\<`string`, `string`\>\>

Icons by **name** — `{ waves: '<svg …>…</svg>' }`, name → SVG markup. A
node's `icon: { kind: 'named', name: 'waves' }` (set in a styling template,
the layer template, per node or in a state overlay) is looked up here and
drawn as an `svg-url` inset over a `data:` URL, so it needs no network.

Plain data: a saved visualisation carries its icons. Merged by
`setOptions`, so `canvas.update({ layers: { graph: { iconSet } } })` adds or
replaces icons live. Only the drawing primitives the renderer keeps survive
(`path` · `circle` · `ellipse` · `rect` · `line` · `polyline` · `polygon`),
stroked in the icon's `color` — an outline set such as Lucide fits. An app
builds one from a component library with `iconSetFromLucide` in
`@invana/canvas-ui`.

***

### initData?

> `optional` **initData?**: [`GraphData`](GraphData.md)

Initial graph content (`{ nodes, edges }`), loaded when the layer mounts —
equivalent to calling `setData` right after mount. The *initial* seed only;
the live dataset streams / changes later via `layer.setData(...)` or store
mutations. Content, not style — lives here on the layer, not in the
serialisable canvas config.

***

### node?

> `optional` **node?**: [`NodeOption`](NodeOption.md)

Layer-level node template (G6's `node` field). Carries `style` (base
appearance) and `state` (catalogue of named overlays applied while a
state in `node.states[]` is active). Resolver-aware: every field on
`style` / each `state[name]` may be a static value or a function
`(node: GraphNode) => value` that fires every render.

***

### nodeStructureTemplates?

> `optional` **nodeStructureTemplates?**: [`NodeStructureRegistry`](../type-aliases/NodeStructureRegistry.md)

Reusable node **structure** templates (skeletons: shape / slots / card
rows), keyed by name. Referenced by [nodeTypes](#nodetypes). No colours.

***

### nodeStylingTemplates?

> `optional` **nodeStylingTemplates?**: [`NodeStylingRegistry`](../type-aliases/NodeStylingRegistry.md)

Reusable node **styling** templates (roles + typography), keyed by name.
Referenced by [nodeTypes](#nodetypes). Roles resolve to numbers against the
active theme before the renderer; no hex needed (direct colours allowed).

***

### nodeTypes?

> `optional` **nodeTypes?**: [`NodeTypeRegistry`](../type-aliases/NodeTypeRegistry.md)

Per-node-**type** bindings — each maps a node `type` to a structure +
styling template and binds its slots to dotted data paths. A node whose
`type` has a binding is resolved through it (card → composite shape,
simple → shape + label) on top of the layer-level [node](#node) template.

***

### store?

> `optional` **store?**: [`GraphStore`](../classes/GraphStore.md)

Optional pre-built store. If omitted, the layer creates its own with
default options (`flushMode: 'sync'`, `unknownEndpoint: 'throw'`). Pass
a store you own to share data with other layers / sync code.

***

### useDefaultStates?

> `optional` **useDefaultStates?**: `boolean`

Auto-merge [DEFAULT\_NODE\_STATES](../variables/DEFAULT_NODE_STATES.md) / [DEFAULT\_EDGE\_STATES](../variables/DEFAULT_EDGE_STATES.md)
into `options.node.state` / `options.edge.state` on construction so
every canonical state has a sensible default appearance even when the
consumer supplied no state overlays. Consumer entries win on a
per-name basis (no per-field deep merge here — declare a full
`NodeStyle` if you want to replace a default entry). Default `true`.
