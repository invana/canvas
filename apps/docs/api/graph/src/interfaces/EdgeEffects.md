# Interface: EdgeEffects

Connector-side sibling of [NodeEffects](NodeEffects.md) — host-modulation effects on
an edge. Identical dict semantics (one spec per kind, key = renderer slot,
`null` removes, merged across layer template → per-edge → active states).

The registered connector effects are `'breathing-connector'` and
`'fade-in-connector'`; a shape-only kind such as `'shake'` throws when the
host is a connector.

## Example

```ts
edge: { style: { effects: { 'fade-in-connector': { durationMs: 320 } } } }
```

## Indexable

> \[`kind`: `string`\]: `unknown`

## Properties

### breathing-connector?

> `readonly` `optional` **breathing-connector?**: `unknown`

***

### fade-in-connector?

> `readonly` `optional` **fade-in-connector?**: `unknown`
