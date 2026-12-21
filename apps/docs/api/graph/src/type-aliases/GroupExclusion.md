# Type Alias: GroupExclusion

> **GroupExclusion** = `"expanded"` \| `"always"` \| `"never"`

Which group frames a pointer behaviour declines to act on, keyed on what a
frame *is* rather than on what its `GraphNode.type` is called.

- `'expanded'` — **the default.** An expanded frame is scenery: it is drawn,
  it is picked (drag / resize / collapse all need that), but hover and
  click-select pass it by. A *collapsed* frame stays interactive — it is the
  only visible stand-in for the members it hides, so making it inert would
  leave a collapsed group with no interaction at all.
- `'always'` — every frame, open or closed.
- `'never'` — no structural exclusion; a frame hovers and selects like any
  other node. This is the pre-2026-09-22 behaviour, and what a graph that
  *uses* frame interaction (e.g. hovering a frame to raise its contents)
  asks for.

Resolved through [GraphLayer.getGroupRole](../classes/GraphLayer.md#getgrouprole), so it needs nothing from
the data: a group is a node whose resolved style carries `group`.

Orthogonal to [HoverActivateBehaviourOptions.excludeNodeTypes](../interfaces/HoverActivateBehaviourOptions.md#excludenodetypes), which
stays the answer for scenery that isn't a group — either list vetoes.
