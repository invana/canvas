# Function: useEdgeType()

> **useEdgeType**(`options?`, `canvas?`): [`UseEdgeTypeResult`](../interfaces/UseEdgeTypeResult.md)

Layer-wide edge routing switch. Patches the `GraphLayer` edge template
(`options.edge.style.shape.pathType`) via GraphLayer.setEdgeDefaults,
which re-renders every edge and becomes the default for edges added later —
the engine-side `pathType` shorthand resolves to the right router + pathStyle
pair (e.g. `'orth'`, `'bezier'`, `'rounded'`).

The rule is `@invana/graph`'s `edgePathType` / `setEdgePathType` — the same
functions the `graph.edgeType` command calls — so on any canvas (a
`GraphCanvas` or a plain `Canvas` holding a `GraphLayer`) this picker and a
saved panel agree. `edgeType` is the layer's actual path type, re-read on the
layer's `style:changed`, so it follows every writer; `initial` (then the
first of `types`) only fills in while the layer sets none.

## Parameters

### options?

[`UseEdgeTypeOptions`](../interfaces/UseEdgeTypeOptions.md) = `{}`

### canvas?

`Canvas`

## Returns

[`UseEdgeTypeResult`](../interfaces/UseEdgeTypeResult.md)
