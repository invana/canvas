# Function: readableLabel()

> **readableLabel**(`node`, `keys?`): `string`

A node's readable label: the first non-empty `data` value among `keys`;
else its id when the id reads as a name ([isReadableId](isReadableId.md)); else its
type; else its id. The fallback a board draws when no label key is set for
the node's type.

## Parameters

### node

[`GraphNode`](../interfaces/GraphNode.md)

### keys?

readonly `string`[] = `READABLE_LABEL_KEYS`

## Returns

`string`

## Example

```ts
readableLabel({ id: '4:a:1', type: 'Airline', data: { name: 'Qantas' } }); // 'Qantas'
readableLabel({ id: 'Valjean', type: 'character' });                       // 'Valjean'
readableLabel({ id: '4:a:2', type: 'Airline' });                           // 'Airline'
```
