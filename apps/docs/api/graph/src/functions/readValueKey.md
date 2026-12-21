# Function: readValueKey()

> **readValueKey**(`root`, `path`): `unknown`

Walk a root-relative dot path over `root`, returning `undefined` on any
missing segment (never throwing). Pure and synchronous.

## Parameters

### root

`unknown`

The record to address — a `GraphNode`, `GraphEdge`, or any object.

### path

`string`

Dot path, e.g. `'id'`, `'type'`, `'data.meta.tier'`.

## Returns

`unknown`

The addressed value, or `undefined` if any segment is absent.

## Example

```ts
readValueKey(node, 'type');        // → 'Person'
readValueKey(node, 'data.name');   // → 'Ada'
readValueKey(node, 'data.absent'); // → undefined
```
