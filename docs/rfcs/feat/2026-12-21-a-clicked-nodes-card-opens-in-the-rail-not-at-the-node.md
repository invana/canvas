---
id: feat-2026-12-21-a-clicked-nodes-card-opens-in-the-rail-not-at-the-node
type: feat
title: A clicked node's card opens at the node, as a popover that follows it
status: landed
opened: 2026-12-21
decided: 2026-12-21
landed: 2026-12-21
packages: [pkg:@invana/canvas-ui]
design_of_record: doc:docs/graph-canvas-apps-plan.md
relations:
  - { predicate: depends-on, object: rfc:feat-2026-11-29-graph-tools-rebuild-their-chrome-per-app }
  - { predicate: relates-to, object: "rfc:feat-2026-11-29-graph-tools-rebuild-their-chrome-per-app#F14 (element card, one of its three sizes)" }
  - { predicate: relates-to, object: rfc:feat-2026-10-20-the-board-shows-every-tool-at-once }
  - { predicate: relates-to, object: "canvas invana-2026.11-new › Canvas apps: ctp1 (Element card), ctd1 (densities)" }
---

# A clicked node's card opens in the rail, not at the node

| | |
|---|---|
| **What's missing** | `ElementCard` already draws three sizes, but only *hover* and *panel* are wired: a click in Explorer opens the rail's Element panel, never the *popover* at the node the boards draw |
| **Design of record** | boards `ctp1` (1 hover: who it is · 2 popover: the card at the node · 3 panel: the same card from the rail) and `ctd1` (on a board, "a node opens its card at the node"); `doc:docs/graph-canvas-apps-plan.md` §4 *Element card — hover, popover, panel* |
| **This RFC** | wires the popover: where it opens, follows, closes, and what a click does in each mode and density |
| **Rows** | F1–F4 the popover · F5 what a click opens · F6–F7 boards and dismissal · F8–F9 stories, docs |
| **Row status** | proposed 0 · accepted 0 · implemented 0 · landed 9 · deferred 0 · rejected 0 |
| **Open decisions** | none: D1–D6 accepted as recommended |

## 1. Motivation

| ID | Observation | Where | Evidence |
|---|---|---|---|
| M1 | The popover size exists and is drawn by no app | `file:packages/canvas-ui/src/view-panels/element/ElementCard.tsx#L6` | `size: 'popover'` renders properties, *Connects to*, *Expand* · *Centre* · *Hide*, an optional ✕; no caller passes it |
| M2 | A click on an element opens the rail's Element panel | `file:packages/canvas-ui/src/apps/explorer/ExplorerApp.tsx#L651-L663` | `openElementOnInspect` → `openAppPanel(canvas, 'element')` on `inspect:change` |
| M3 | The hover card says "click for the card", and the click sends the eye to the far edge of the screen | board `ctp1` vs `story:canvas-ui/apps/ExplorerApp/ExplorerApp` | the rail opens at the right; the node may be anywhere |
| M4 | On a board panel in the quiet density there is no rail, so a click shows nothing | `file:packages/canvas-ui/src/apps/panel/AppCanvasPanel.tsx#L63` | `ctd1` draws the card at the node instead |
| M5 | Placing DOM over a node, live with pan / zoom / layout, already exists | `file:packages/canvas-react/src/hooks/useElementScreenRect.ts` | the Modeller's name field uses it (`file:packages/canvas-ui/src/apps/modeller/ModellerApp.tsx#L1221`) |

| ID | Hypothesis | Verdict | Evidence |
|---|---|---|---|
| R1 | Studio depends on a click opening the Element panel | ruled out | Studio imports `ModellerApp`, `LaneMapApp`, the panel app; not `ExplorerApp` or `ElementCard` |
| R2 | The popover needs an engine change | ruled out | headless pieces exist: `ClickInspectBehaviour` (`inspect:change`), `useElementScreenRect`; this is canvas-ui only |
| R3 | An edge can anchor the same way | partly | `useElementScreenRect` reads *shape* bounds (`getShapeWorldBounds`); an edge has none (D3) |

## 2. Design

| Step | Mechanism | Evidence | Consequence |
|---|---|---|---|
| 1 | A click on a node in Explore (the read mode) sets the inspected element as today (`ClickInspectBehaviour`) | M2 | nothing new in the engine |
| 2 | Explorer draws `ElementCard size="popover"` in an overlay over the canvas, placed from `useElementScreenRect(inspected)` | M5 | the card sits at the node and follows pan, zoom and layout |
| 3 | Placement: right of the node, vertically centred on it; flipped to the left when it would leave the canvas; clamped inside it; hidden while the node is off screen | `useElementScreenRect` returns `null` off screen | the card is never clipped or stranded |
| 4 | The card's header gains *Open in panel* (opens the rail's Element panel on the same element, closing the popover) | board `ctp1` size 3 | the popover and the panel are one element, two sizes |
| 5 | It closes on ✕, Esc, a click on empty canvas, hiding or removing the node, or leaving Explore; a click on another node moves it there | `inspect:change` → `null` | one popover at a time |
| 6 | While it is open, the hover card does not show for that node | `ExplorerHoverCard` | no card on top of the card |
| 7 | In Edit, a click opens the rail's Element panel as today: editing needs the editable panel | `ElementViewPanel` `editable` | Explore reads, Edit edits |

## 3. Prior art

| Doc | Relation | Status | What survives |
|---|---|---|---|
| `doc:docs/graph-canvas-apps-plan.md` §4 | design of record | accepted | one component, three sizes |
| `rfc:feat-2026-11-29-graph-tools-rebuild-their-chrome-per-app` F14 | partly landed by this RFC | deferred | the element card's popover size; the rest of F14 (Styling, Template, Legend, Filter, Changes) stays deferred |
| `rfc:feat-2026-10-20-the-board-shows-every-tool-at-once` F23 | kept | landed | one Element panel for view and edit; the popover's *Open in panel* lands there |
| `sym:ElementCard` | reused | built | all three sizes; only the popover's wiring and one action are new |

## 4. The fix

| ID | Kind | Status | File/target | Change | Effect | Risk | Depends on |
|---|---|---|---|---|---|---|---|
| F1 | defect | landed | new `file:packages/canvas-ui/src/view-panels/element/ElementPopover.tsx` (`sym:ElementPopover`) | an overlay that draws `ElementCard size="popover"` for one node id, placed from `useElementScreenRect` (right, flip, clamp, hide off screen) | a card at any node, for any host | Medium: a new public component | — |
| F2 | defect | landed | `file:packages/canvas-ui/src/view-panels/element/ElementCard.tsx` | popover: *Open in panel* beside ✕ (`onOpenPanel`), drawn only when given | the popover promotes to the rail | Low | — |
| F3 | defect | landed | `ExplorerApp` (`ExplorerHoverCard` and a new `ExplorerElementPopover`) | mount `ElementPopover` for the inspected node in Explore; suppress the hover card on that node | the board's size 2 in Explorer | Medium: what a click looks like in every Explorer story | F1 |
| F4 | defect | landed | `ElementPopover` | Esc closes; a click on empty canvas, hide / remove of the node, or a mode change clears the inspection | one popover, easy to leave | Low | F1 |
| F5 | defect | landed | `ExplorerPolicies.openElementOnInspect` → `inspect: 'popover' \| 'panel' \| 'none'` (default `'popover'`); Edit always opens the panel | the host picks what a click opens; no alias for the old name (D5) | **Not low**: public option renamed; stories that expect the rail on click | F3 |
| F6 | defect | landed | `file:packages/canvas-ui/src/apps/panel/AppCanvasPanel.tsx` | every density opens the popover (the panel never opens the rail on click); narrow (≤480px) does not (D4) | `ctd1`'s "a node opens its card at the node" | Low | F3, F5 |
| F7 | dressing | landed | `ElementPopover` | width 300px, max height 60% of the canvas with its own scroll; the kit's popover surface (`bg-popover`, border, shadow) | readable over any graph | Low | F1 |
| F8 | dressing | landed | stories: `story:canvas-ui/view-panels/ElementPopover/{AtNode, Flipped, OffScreen}`; `story:canvas-ui/apps/ExplorerApp/ElementPopover/{Explore, Edit, PanelSetting}`; `story:canvas-ui/apps/AppPanels/Density` gains the popover in the hover story | one story per state (rule 11) | Low | F1–F6 |
| F9 | dressing | landed | TSDoc · `doc:docs/graph-canvas-apps-plan.md` §4 · `rfc:feat-2026-11-29-graph-tools-rebuild-their-chrome-per-app` F14 history line | the docs say a click opens the popover | Low | F1–F6 |

## 5. Blast radius

| ID | Dependency | Why it matters | Risk if it moves |
|---|---|---|---|
| U1 | `sym:ClickInspectBehaviour` `inspect:change` | the popover's source of truth | low: read only |
| U2 | `sym:useElementScreenRect` | placement; one bounds read per rendered frame | low |
| U3 | `graph.expand` · `graph.focus` · `graph.hide` commands | the popover's acts | low: unchanged |

| ID | Consumer | Kind | Impact | Action required |
|---|---|---|---|---|
| W1 | `ExplorerApp` stories (`ExplorerApp`, `Panels`, `States`, `Edit`, `Showcase/Whiteboard`) | stories | a click in Explore shows the popover, not the rail | re-read their docblocks; any that teaches "click opens the Element panel" says so for Edit only |
| W2 | `AppPanels/*` stories | stories | a click opens the popover in every density | `Density` gains it |
| W3 | Hosts passing `openElementOnInspect` | API | renamed to `inspect` | none in the repo or in Studio (R1) |
| W4 | Studio | host | none: it uses no `ExplorerApp` | — |
| W5 | Published `@invana/canvas-ui` | API | new `ElementPopover`; renamed policy | next release notes |

## 6. Verification

| ID | Status | Check | Target | Expected | Covers |
|---|---|---|---|---|---|
| V1 | pass | Storybook, dark: `ElementPopover/AtNode` | a node mid-canvas | card right of the node; pan and zoom keep it there | F1, F7 |
| V2 | pass | Storybook: `ElementPopover/Flipped`, `OffScreen` | a node at the right edge; pan it away | flips left; hides off screen, returns with the node | F1 |
| V3 | pass | Storybook: `ExplorerApp/ElementPopover/Explore` | click a node; click another; Esc; click empty canvas; hide it from the card | opens at the node; moves; closes ×3; rail stays shut | F3, F4 |
| V4 | pass | Storybook: *Open in panel* | the popover | rail opens on the same element; popover closes | F2 |
| V5 | pass | Storybook: `ExplorerApp/ElementPopover/Edit`, `PanelSetting` | Edit mode; `inspect: 'panel'` | the rail opens, no popover | F5 |
| V6 | pass | Storybook: `AppPanels/Density` (quiet, hover, on, narrow) | a click on a node | popover in quiet / hover / on; nothing in narrow | F6 |
| V7 | pass | **control**: hover card | hover a node with no popover open | the hover card as today | F3 |
| V8 | pass | `pnpm check-types` · `pnpm build` · `pnpm lint` · `pnpm check-release-deps` | repo | all pass | F1–F9 |

## 7. Decisions

| ID | Question | Options | Recommendation | Status |
|---|---|---|---|---|
| D1 | What a click opens in Explore | popover · the rail panel (today) · both | popover; *Open in panel* reaches the rail | accepted |
| D2 | What a click opens in Edit | popover · panel | panel: editing needs the editable form | accepted |
| D3 | Edges | a popover at the edge's midpoint · the rail panel as today | the rail panel for now: an edge has no shape bounds to anchor to; a midpoint anchor is its own row later | accepted |
| D4 | Board densities | popover in every density but narrow · only in hover | every density but narrow: quiet has no rail, so the popover is the only way to see a node there | accepted |
| D5 | The policy name | rename `openElementOnInspect` → `inspect: 'popover' \| 'panel' \| 'none'` · keep the boolean | rename, no alias (a boolean can't say three things; nothing outside the repo sets it) | accepted |
| D6 | The board's per-relationship *Add* (expand by type) in the popover | now · later | later: it needs `graph.expand` by type and direction from a row, its own row | accepted |

## 8. History

| Date | Event | Status | Note |
|---|---|---|---|
| 2026-12-21 | opened from the Canvas apps re-badge (`ctp1` partly built) | proposed | branch `feat/element-card-popover` off `main` @ `c418cf3f` |
| 2026-12-21 | approved whole: F1–F9, D1–D6 as recommended | accepted | |
| 2026-12-21 | F1–F9 built; V1–V8 pass | implemented | `pnpm build` · `check-types` · `lint` (boundaries, API surface, type icons; no new warnings in the touched files) · `check-release-deps` pass. Storybook dark, scripted: AtNode — card right of Valjean, a pan of 10% of the width moves it with him, Esc closes; Flipped — card left of him near the right edge; OffScreen — none, Fit brings it back; Explore — moves to Javert, closes on empty canvas · Esc · *Hide* · Focus, *Open in panel* → rail `element` on Valjean, an edge → rail, hover card 0 over the open node and 1 after it closes; Edit, PanelSetting — no card, rail `element`; Density quiet · hover · on — card, narrow — none; no page errors |

**What the build taught (2026-12-21)**

| ID | Learned | Where it landed |
|---|---|---|
| L1 | `canvas.behaviours.get(...)` during render can run before the behaviour's own wrapper registers it (it registers in an effect), so a subscription keyed on that value never attached; read it at effect time | `ExplorerElementInspect` |
| L2 | The mode from `useAppMode` lags a mode set in the same tick (`onReady`); the handler reads `app.mode` from the command at event time | `ExplorerElementInspect` |
| L3 | A story that clicks in `onReady` loses to the rail's `defaultPanel`, applied after; the Edit and PanelSetting stories click once the layout settles | the two stories |
| L4 | The popover's *Expand* shows only where `graph.expand` is registered (a host's `expand`); the stories register none, so their cards show *Centre* · *Hide* | — |
| 2026-12-21 | squash-merged to `main` with every check passing | landed | F1–F9 landed |
