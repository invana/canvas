# Function: useClearGraph()

> **useClearGraph**(`layerId`, `canvas?`): [`UseClearGraphResult`](../interfaces/UseClearGraphResult.md)

Clear-graph action for a specific layer on the resolved canvas.

The clear is one undoable `'clear'` entry in `canvas.history` — Undo
restores the whole graph and Redo clears it again.

Shares its logic with the `graph.clear` command (`clearGraphLayer` in `@invana/graph`).

## Parameters

### layerId

`string`

Target layer id (e.g. `'graph'`).

### canvas?

`Canvas`

Optional explicit instance; defaults to the context canvas.

## Returns

[`UseClearGraphResult`](../interfaces/UseClearGraphResult.md)
