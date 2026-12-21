# Function: groupSizeFloor()

> **groupSizeFloor**(`layer`, `node`): [`LayoutNodeSize`](../interfaces/LayoutNodeSize.md)

A group's declared size floor, **as an outer box** — what the frame is
guaranteed to paint at, so a layout can reserve exactly that much room and
no sibling crowds it.

Returns `undefined` when the author declared no floor, which is the signal
to let the layout size the container purely from its children.

### Three things this gets right that are easy to get wrong

**1. It applies under `autoFit` too.** `GroupOptions` documents the declared
`width` / `height` / `radius` as "a **lower bound** in this mode", and
[GraphLayer](../classes/GraphLayer.md) honours it — `projectGroupShape` computes
`max(declared, childrenExtent) + padding`. A layout that ignored the floor
would pack siblings against a frame that then paints wider than the box
reserved for it, and the frames overlap.

This used to bail out on `autoFit`, reasoning that the stored size is last
frame's computed fit and honouring it would ratchet the frame permanently
larger. That reasoning does not apply here: the fit is computed into a
**local** inside `GraphLayer.nodeSpec` and never written back to the record,
so `style.shape` is still the author's declared value. Last frame's fit
lives only in the projected spec and in `node.boundingBox` — and neither is
read below, which is what keeps this ratchet-free.

**2. `GroupOptions` wins over the shape.** `projectGroupShape` reads
`group.width ?? shape.width`, so an author who sets the floor the documented
way — on the group, not on the silhouette — must be visible here too. Read
in the other order (or not at all) and `group: { width: 400 }` is invisible
to every layout.

**3. The floor is the OUTER box, not the content box.** The frame paints
`declared + padding` on each side (plus the header band on top), so a floor
quoted in content terms under-reserves by exactly the insets. Adding
[groupInsets](groupInsets.md) here matches `projectGroupShape`'s arithmetic for all
three frame kinds: a `rect` adds `2 * padding + header`, a `tabbed-rect`
adds `2 * padding` to its body and the tab contributes the header above it —
the same total — and a `circle` grows its radius by `padding`, i.e. the
diameter by `2 * padding`.

## Parameters

### layer

[`GraphLayer`](../classes/GraphLayer.md)

### node

[`GraphNode`](../interfaces/GraphNode.md)

## Returns

[`LayoutNodeSize`](../interfaces/LayoutNodeSize.md)

the outer `width` × `height` the frame will not shrink below, or
  `undefined` when no floor was declared.
