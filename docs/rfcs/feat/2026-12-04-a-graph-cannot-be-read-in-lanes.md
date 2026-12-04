---
id: feat-2026-12-04-a-graph-cannot-be-read-in-lanes
type: feat
title: A graph can be read left to right in titled lanes, each edge drawn by its type
status: accepted
opened: 2026-12-04
decided: 2026-12-04
landed: null
packages: [pkg:@invana/graph-layout-elkjs, pkg:@invana/graph, pkg:@invana/canvas-react, pkg:@invana/canvas-ui, pkg:@invana/graph-datasets]
design_of_record: null
relations:
  - { predicate: relates-to, object: rfc:feat-2026-09-21-per-type-presentation-is-only-expressible-as-callbacks }
---

# A graph cannot be read in lanes

| | |
|---|---|
| **Motivation** | A host (Invana Studio's Access › Overview) needs a map read left to right in fixed lanes — every node in its lane's column, titled bands, edges styled by type, one node's path lit |
| **Gap** | ELK pins only a root; no layer draws lanes; an edge type's look is only expressible as a resolver; no app composes them |
| **Rows** | F1–F6 |
| **Row status** | proposed 0 · accepted 0 · implemented 6 · landed 0 |

## 1. Motivation

| ID | Observation | Where | Evidence |
|---|---|---|---|
| M1 | `layered` columns follow the edges, so a node with no edge into the next lane drifts into another column | `file:packages/graph-layout-elkjs/src/ElkLayout.ts` | `story:graph-layouts/elkjs/Partition` with *Columns off* |
| M2 | No layer paints a titled band per column | `pkg:@invana/graph` | `GroupFramesLayer` frames a set, not a column |
| M3 | An edge's look by its `type` needs a resolver on `edge.style`, which a saved config cannot carry | `sym:GraphLayer.resolveEdgeStyle` | root rule: a story's settings are data |

### Ruled out

| ID | Hypothesis | Verdict | Evidence |
|---|---|---|---|
| R1 | `partition` / `laneOf` as callbacks (the hand-off's first sketch) | rejected | a callback cannot round-trip `CanvasSettingsEditorPanel` (storybook CLAUDE.md › settings are data); both are a `ValueLookup` / dotted path instead |
| R2 | A new highlight behaviour for the path | rejected | `sym:FocusBehaviour` already focuses a set and dims the rest; the app only computes the set |

## 2. Design

| Step | Mechanism | Evidence | Consequence |
|---|---|---|---|
| D1 | `ElkLayoutOptions.partition: ValueLookup<number>` sets `elk.partitioning.activate` and each node's `elk.partitioning.partition`; `elk.separateConnectedComponents: false`, since ELK numbers a component's columns from its own first partition | `file:packages/graph-layout-elkjs/tests/partition.test.ts` | every node in its column, an isolated node included |
| D2 | `GraphLayerOptions.edgeTypes: Record<type, Partial<EdgeStyle>>`, merged template → edge type → layout geometry → per-edge `style` → states; decorations and badges concatenate | `file:packages/graph/tests/layer/edgeTypes.test.ts` | the legend's swatches read it with no change |
| D3 | `LanesLayer` (passive `WorldLayer`, after `GroupFramesLayer`): `lanes`, `laneBy` (dotted path), bands tiled at the midpoint between columns, one shared height, an empty lane `emptyWidth` wide; repaints on a store-version change | `file:packages/graph/tests/layer/lanesLayer.test.ts` | follows layouts and drags |
| D4 | `<LaneMapApp>` (canvas-ui) wires D1–D3, a themed freeform card (`data.hue`: categorical slot or `accent`), `ClickSelect` + `FocusBehaviour` (`focusState: 'on-path'`, a state with no look, so the path keeps its type colours) and a legend strip from `edgeTypes` | `story:canvas-ui/apps/LaneMapApp/Selected` | a host passes lanes, nodes, edges, edge types |

## 4. The fix

| ID | Kind | Status | File/target | Change | Effect | Risk | Depends on |
|---|---|---|---|---|---|---|---|
| F1 | feature | implemented | `file:packages/graph-layout-elkjs/src/ElkLayout.ts` · `types.ts` | `partition` (D1); the `layered` root pin is skipped when set | columns | low — opt-in | — |
| F2 | feature | implemented | `file:packages/graph/src/layer/GraphLayer.ts` · `types.ts` | `edgeTypes` (D2), live through `setOptions` | per-type edge looks as data | medium — public type surface, style precedence | — |
| F3 | feature | implemented | `file:packages/graph/src/layer/LanesLayer.ts` | `LanesLayer` (D3) | lanes | low — new class | — |
| F4 | feature | implemented | `file:packages/canvas-react/src/layers/LanesLayer.tsx` | `<LanesLayer>` null wrapper | canvas-ui mounts it without a value import of graph | low | F3 |
| F5 | feature | implemented | `file:packages/canvas-ui/src/apps/lanemap/` · `editors/layers/lanes-layer/` · `editors/layouts/elk-layout/` | `<LaneMapApp>` (D4); lanes-layer editor + registry row; ELK editor *Columns* fields | root rule 12 | low | F1–F4 |
| F6 | feature | implemented | `file:packages/graph-datasets/src/usecase-demos/access-map/data.ts` | `accessMap`, `accessMapLanes`, `accessMapSettings` — 5 lanes, 24 nodes, every edge type, one blocked path | story fixture | low | — |

## 5. Blast radius

| ID | Consumer | Kind | Impact | Action required |
|---|---|---|---|---|
| B1 | every `GraphLayer` | runtime | `resolveEdgeStyle` reads `edgeTypes` — empty by default, so no change | none |
| B2 | `ElkLayout` users | runtime | unchanged unless `partition` is set | none |
| B3 | Invana Studio Access › Overview | consumer | first user of `<LaneMapApp>` | Studio pins a release |

## 6. Verification

| ID | Status | Check | Target | Expected | Covers |
|---|---|---|---|---|---|
| V1 | pass | vitest | `partition.test.ts` (and a control without `partition`, which fails) | columns hold, an isolated node included | F1 |
| V2 | pass | vitest | `edgeTypes.test.ts` | precedence + live `setOptions` | F2 |
| V3 | pass | vitest | `lanesLayer.test.ts` | tiled, equal height, empty lane, dropped lane | F3 |
| V4 | pass | control | `pkg:@invana/graph` whole suite (470) | unchanged | F2, F3 |
| V5 | pass | build · check-types · eslint (touched files) · check-boundaries · check-api-surface | touched packages | clean | F1–F6 |
| V6 | pass | Storybook render, no console errors | `story:canvas-ui/apps/LaneMapApp/{Overview,Selected,Empty,Restyle}` · `story:graph/Layer/Lanes` · `story:graph/Edges/Types/EdgeTypes` · `story:graph-layouts/elkjs/Partition` · `story:canvas-ui/editors/LanesLayerEditorPanel` | each renders its state | F1–F6 |

## 7. Decisions

| ID | Question | Options | Recommendation | Status |
|---|---|---|---|---|
| Q1 | Card icons | iconify `icon` element · none | none — it fetches `api.iconify.design`, wrong for on-prem hosts | accepted |
| Q2 | Edge colours from theme tokens | host passes numbers · new edge roles | host passes numbers; the app restyles in place on a new `edgeTypes` | accepted |

## 8. History

| Date | Event | Status | Note |
|---|---|---|---|
| 2026-12-04 | opened and approved in the same turn by the maintainer ("go ahead with all steps") | accepted | — |
| 2026-12-04 | F1–F6 written; V1–V6 pass; not released | implemented | first Storybook pass found ELK separating components (fixed in F1) and the `highlighted` state recolouring the path (D4 `focusState`) |
