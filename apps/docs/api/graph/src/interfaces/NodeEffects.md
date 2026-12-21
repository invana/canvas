# Interface: NodeEffects

Host-modulation effects on a node (sibling of decorations). Effects don't
add geometry — they modulate the host's transform (`shake`, `breathing`) or
its style channels (tint / alpha, e.g. `'fade-in'`). **One spec per kind**,
so the key *is* the renderer slot: `{ shake: { amplitude: 2 } }` mounts the
registered `'shake'` effect with that style.

### Resolution

The layer merges this dict across every contributing scope, in the same
precedence order it uses for [NodeStyle.decorations](NodeStyle.md#decorations) — layer template
(`NodeOption.style`), then the per-node `style`, then each active state's
overlay. Later scopes win *per kind*, so a state overlay can retune one
effect without disturbing the others.

- `undefined` (key absent) — this scope says nothing; an earlier scope's
  entry survives.
- `null` — **explicit removal**. The effects analogue of a decoration's
  `remove: true`: a higher-precedence scope drops an effect an earlier one
  set. An effect that arrives from a `state` overlay is retired
  automatically when that state clears.

An unregistered `kind`, or one whose registered target is `'connector'`,
throws from the renderer rather than being ignored — the same contract as
a decoration `kind`.

## Example

```ts
// Layer template: every node in the `error` state breathes.
node: { state: { error: { effects: { breathing: { amplitude: 0.2 } } } } }
```

## Indexable

> \[`kind`: `string`\]: `unknown`

## Properties

### breathing?

> `readonly` `optional` **breathing?**: `unknown`

***

### shake?

> `readonly` `optional` **shake?**: `unknown`
