# Variable: splinePathStyle

> `const` **splinePathStyle**: [`IPathStyle`](../../../renderer-pixijs/src/type-aliases/IPathStyle.md)

A piecewise cubic Bézier read from its **control points** — the curve a
layout engine computed, drawn as it computed it.

Pair with `router: 'straight'`, which yields
`[sourceAnchor, ...waypoints, targetAnchor]`. The waypoints are read as a
Bézier chain `P0, C1, C2, P1, C1, C2, P2, …, Pn` — `3k + 1` points, every
third one on the curve. That is how ELK's `SPLINES` edge routing reports a
section: start point, bend points (always `3k − 1` of them), end point. The
chain is drawn as is, so the curve keeps the clearance from nodes the engine
routed it for — unlike `smooth`, which interpolates *through* points and can
overshoot.

The anchors join the chain with a straight leg when they don't sit on its
ends. With the default `boundary` anchor aiming at the first / last waypoint,
and ELK's section ends on the node border, the legs are zero-length and are
left out.

Waypoints that don't form a chain (wrong count, or none) are drawn as a
polyline through them — the same as `normal` — so a misconfigured edge stays
visible and connected.
