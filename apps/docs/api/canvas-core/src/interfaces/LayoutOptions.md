# Interface: LayoutOptions

Construction options every layout shares (for the `LayoutRegistry`).

## Properties

### id?

> `optional` **id?**: `string`

Stable id, used to address the layout in a `LayoutRegistry` / config. Default `'layout'`.

***

### onData?

> `optional` **onData?**: [`LayoutDataRunOptions`](LayoutDataRunOptions.md)

How data-triggered re-runs behave while this layout is active. See [LayoutDataRunOptions](LayoutDataRunOptions.md).

***

### targetLayerId?

> `optional` **targetLayerId?**: `string`

The layer this layout is meant to run against. Informational — `apply(layer)` still takes one explicitly.
