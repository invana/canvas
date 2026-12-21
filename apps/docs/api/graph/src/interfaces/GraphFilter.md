# Interface: GraphFilter

A layer's filter. With no rules it does nothing: every node matches and
nothing is dimmed or hidden.

## Properties

### match?

> `optional` **match?**: `"all"` \| `"any"`

How a type's rules combine: all must pass, or any. Default `'all'`.

***

### mode?

> `optional` **mode?**: [`FilterMode`](../type-aliases/FilterMode.md)

`dim` (the canonical `dimmed` state) or `hide`. Default `'dim'`.

***

### rules

> **rules**: readonly [`FilterRule`](FilterRule.md)[]
