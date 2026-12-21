# Function: useGraphStore()

> **useGraphStore**(`layerId?`, `canvas?`): `GraphStore`

The `GraphStore` behind a graph layer — the handle for **incremental** data
writes from React (RFC `feat-2026-09-28-an-analysis-cannot-be-recorded-or-replayed`,
F16, M13): `store.applyDelta(delta, { actor, coalesce: true })` for a feed,
instead of replacing the layer's whole `data` prop each tick.

Returns `null` until the layer is added, and re-renders when it is added or
removed (not on data changes — subscribe to those with `useGraphEvent`).

## Parameters

### layerId?

`string` = `'graph'`

The `GraphLayer` id. Default `'graph'`.

### canvas?

`Canvas`

Explicit engine instance; defaults to the nearest `<Canvas>`.

## Returns

`GraphStore`

## Example

```ts
const store = useGraphStore('graph');
useEffect(() => feed.on('tick', (delta) => store?.applyDelta(delta, { actor: 'feed', coalesce: true })), [store]);
```
