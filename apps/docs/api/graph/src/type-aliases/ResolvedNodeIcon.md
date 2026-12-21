# Type Alias: ResolvedNodeIcon

> **ResolvedNodeIcon** = `Exclude`\<[`NodeIcon`](NodeIcon.md), \{ `kind`: `"named"`; \}\>

A [NodeIcon](NodeIcon.md) that is already a drawable layer — everything except
`named`, which [GraphLayerOptions.iconSet](../interfaces/GraphLayerOptions.md#iconset) resolves first. What badges
(which do not resolve names) take.
