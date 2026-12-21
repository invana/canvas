# Interface: TypeStylingPatch

The whole patch — per-type styling keyed by type name, for the node and edge
types on the canvas. Plain JSON by design: a host persists it as it stands and
hands it straight back as [StylingViewPanelProps.value](StylingViewPanelProps.md#value).

## Properties

### edgeTypes?

> `optional` **edgeTypes?**: `Record`\<`string`, [`EdgeTypeStyling`](EdgeTypeStyling.md)\>

***

### nodeTypes?

> `optional` **nodeTypes?**: `Record`\<`string`, [`NodeTypeStyling`](NodeTypeStyling.md)\>
