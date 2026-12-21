# Type Alias: HistoryOp

> **HistoryOp** = \{ `kind`: `"addNode"`; `node`: [`GraphNode`](../interfaces/GraphNode.md); \} \| \{ `kind`: `"addNodes"`; `nodes`: [`GraphNode`](../interfaces/GraphNode.md)[]; \} \| \{ `edges`: [`GraphEdge`](../interfaces/GraphEdge.md)[]; `kind`: `"addEdges"`; \} \| \{ `edges`: [`GraphEdge`](../interfaces/GraphEdge.md)[]; `kind`: `"removeNode"`; `node`: [`GraphNode`](../interfaces/GraphNode.md); `orphanedChildIds?`: `string`[]; \} \| \{ `after`: `Partial`\<[`GraphNode`](../interfaces/GraphNode.md)\>; `before`: `Partial`\<[`GraphNode`](../interfaces/GraphNode.md)\>; `id`: `string`; `kind`: `"updateNode"`; \} \| \{ `after`: [`Vec2`](../interfaces/Vec2.md); `before`: [`Vec2`](../interfaces/Vec2.md); `id`: `string`; `kind`: `"moveNode"`; \} \| \{ `edge`: [`GraphEdge`](../interfaces/GraphEdge.md); `kind`: `"addEdge"`; \} \| \{ `edge`: [`GraphEdge`](../interfaces/GraphEdge.md); `kind`: `"removeEdge"`; \} \| \{ `after`: `Partial`\<[`GraphEdge`](../interfaces/GraphEdge.md)\>; `before`: `Partial`\<[`GraphEdge`](../interfaces/GraphEdge.md)\>; `id`: `string`; `kind`: `"updateEdge"`; \} \| \{ `element`: `"node"` \| `"edge"`; `hidden`: `boolean`; `ids`: `string`[]; `kind`: `"setHidden"`; \} \| \{ `edges`: [`GraphEdge`](../interfaces/GraphEdge.md)[]; `kind`: `"clear"`; `nodes`: [`GraphNode`](../interfaces/GraphNode.md)[]; \}

A single invertible store mutation. `removeNode` carries the cascade-removed
incident `edges` so undo can restore them alongside the node, and the
`orphanedChildIds` whose `parentId` the store cleared when the node went
(removing a group unlinks its surviving members), so undo re-links them. `update*` ops
carry both `before` (for undo) and `after` (for redo) partial states.

## Union Members

### Type Literal

\{ `kind`: `"addNode"`; `node`: [`GraphNode`](../interfaces/GraphNode.md); \}

***

### Type Literal

\{ `kind`: `"addNodes"`; `nodes`: [`GraphNode`](../interfaces/GraphNode.md)[]; \}

Consecutive adds within one batch, collected (the bulk-load path). Inverse removes them, last first.

***

### Type Literal

\{ `edges`: [`GraphEdge`](../interfaces/GraphEdge.md)[]; `kind`: `"addEdges"`; \}

***

### Type Literal

\{ `edges`: [`GraphEdge`](../interfaces/GraphEdge.md)[]; `kind`: `"removeNode"`; `node`: [`GraphNode`](../interfaces/GraphNode.md); `orphanedChildIds?`: `string`[]; \}

***

### Type Literal

\{ `after`: `Partial`\<[`GraphNode`](../interfaces/GraphNode.md)\>; `before`: `Partial`\<[`GraphNode`](../interfaces/GraphNode.md)\>; `id`: `string`; `kind`: `"updateNode"`; \}

***

### Type Literal

\{ `after`: [`Vec2`](../interfaces/Vec2.md); `before`: [`Vec2`](../interfaces/Vec2.md); `id`: `string`; `kind`: `"moveNode"`; \}

***

### Type Literal

\{ `edge`: [`GraphEdge`](../interfaces/GraphEdge.md); `kind`: `"addEdge"`; \}

***

### Type Literal

\{ `edge`: [`GraphEdge`](../interfaces/GraphEdge.md); `kind`: `"removeEdge"`; \}

***

### Type Literal

\{ `after`: `Partial`\<[`GraphEdge`](../interfaces/GraphEdge.md)\>; `before`: `Partial`\<[`GraphEdge`](../interfaces/GraphEdge.md)\>; `id`: `string`; `kind`: `"updateEdge"`; \}

***

### Type Literal

\{ `element`: `"node"` \| `"edge"`; `hidden`: `boolean`; `ids`: `string`[]; `kind`: `"setHidden"`; \}

Explicit hide / show of `ids` (only the ids whose flag actually changed). Inverse flips `hidden`.

***

### Type Literal

\{ `edges`: [`GraphEdge`](../interfaces/GraphEdge.md)[]; `kind`: `"clear"`; `nodes`: [`GraphNode`](../interfaces/GraphNode.md)[]; \}

A whole-store wipe (`GraphStore.clear`), carrying what it removed. Inverse re-adds it.
