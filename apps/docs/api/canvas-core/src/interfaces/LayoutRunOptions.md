# Interface: LayoutRunOptions

How one layout run should behave — passed per call to [Layout.apply](../classes/Layout.md#apply)
(and `Canvas.runLayout`), as opposed to [LayoutOptions](LayoutOptions.md), which are the
layout's standing configuration.

Both fields describe a **re-flow** the user did not ask for directly — e.g.
`CollapseExpandBehaviour` re-running the active layout after a group frame
opens or closes — where the point is to keep the picture steady.

## Properties

### anchorNodeId?

> `optional` **anchorNodeId?**: `string`

Keep this node where it is on screen. The run computes positions as usual,
then shifts the whole result so this node's box centre stays where it was;
everything else re-flows around it. Honoured by layouts that support it
(the one-shot layouts and `D3ForceLayout`); ignored by the rest.

***

### fitCamera?

> `optional` **fitCamera?**: `boolean` \| `object` & [`FitViewOptions`](FitViewOptions.md)

Frame the result, moving the camera **together with** the nodes. While
the run's position transition plays, `Canvas.runLayout` blends the camera
from where it started toward a fit of the content as it is on that frame
(by the transition's eased progress), so the picture stays framed the
whole way and ends exactly fitted — no glide under a stale camera
followed by a snap. A run that snaps (or a layout that reports no
`transition`) gets one fit when it ends. A user pan / zoom mid-run takes
the camera and stops the follow.

`true` fits with the default padding (80 screen px); `{ padding }` sets
it, and `{ maxZoom }` stops the fit zooming in past that scale (`1` keeps
a small graph at its drawn size); `{ minZoom, align }` floor the zoom and
place what no longer fits (see `FitViewOptions`). Fitters that would otherwise frame on `end` (the `fitOnLoad`
auto-fitter, the React layout wrappers' `fitPadding`) skip such a run —
it already owns the camera. Ignored when [preserveCamera](#preservecamera) is set.

***

### preserveCamera?

> `optional` **preserveCamera?**: `boolean`

Leave the camera alone for this run. Fitters that normally re-frame the
view when a layout ends (the `fitOnLoad` auto-fitter, the React layout
wrappers' `fitPadding`) skip a run carrying this flag.

***

### reseed?

> `optional` **reseed?**: `boolean`

Solve from scratch: ignore the nodes' stored positions as starting points
(pinned nodes still hold). For an iterative layout that settles from where
the nodes are, a settled graph otherwise falls straight back into the same
arrangement, and a graph laid out by another layout keeps that layout's
crossings. Honoured by `D3ForceLayout`; a one-shot layout computes from
scratch anyway.
