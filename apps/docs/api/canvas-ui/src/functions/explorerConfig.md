# Function: explorerConfig()

> **explorerConfig**(`colorFor`): [`CanvasConfig`](../../../canvas-react/src/interfaces/CanvasConfig.md)

The board's config — keyed by [EXPLORER\_IDS](../variables/EXPLORER_IDS.md), deep-merged under a host's.

The force is tuned for hub-and-spoke results linked into a larger graph:
`charge.distanceMax` caps repulsion to a local radius so distant clusters are
not shoved to opposite corners; `collide.radius` is each node's drawn size
plus room for its label, so a hub sized by its connections keeps clear
space; `alphaDecay` / `alphaMin` give ~150 ticks, enough to pull ~1,000 nodes
apart. `animate: false` solves off-screen and draws once, settled.

Colour, label and edge colour are resolvers over `colorFor` — the host's type
palette — and readableLabel; the Styling panel's per-type choices sit
over them.

## Parameters

### colorFor

(`type`, `kind`) => `number`

## Returns

[`CanvasConfig`](../../../canvas-react/src/interfaces/CanvasConfig.md)
