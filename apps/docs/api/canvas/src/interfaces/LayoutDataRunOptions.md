# Interface: LayoutDataRunOptions

How an **active** layout re-runs when its target layer's data changes
(nodes added / removed / hidden / shown). Read by the facade that wires the
active layout (`GraphCanvas`) each time it re-runs, so assigning
[Layout.onData](../classes/Layout.md#ondata) takes effect on the next change.

## Properties

### preserveCamera?

> `optional` **preserveCamera?**: `boolean`

Leave the camera alone on data-triggered runs
([LayoutRunOptions.preserveCamera](LayoutRunOptions.md#preservecamera)) — the view doesn't re-frame each
time the data changes. Default `false`.

***

### throttleMs?

> `optional` **throttleMs?**: `number`

At most one data-triggered run per this many ms: the first change runs at
once, later ones inside the window collapse into one run at its end — so
a feed writing every tick doesn't restart the layout every tick. Default
`0` (every change runs).
