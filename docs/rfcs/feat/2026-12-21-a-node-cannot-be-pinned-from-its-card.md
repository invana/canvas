---
id: feat-2026-12-21-a-node-cannot-be-pinned-from-its-card
type: feat
title: The node card offers Pin, as the node menu and P do
status: landed
opened: 2026-12-21
decided: 2026-12-21
landed: 2026-12-21
packages: [pkg:@invana/canvas-ui]
design_of_record: doc:docs/graph-canvas-apps-plan.md
relations:
  - { predicate: depends-on, object: rfc:feat-2026-12-21-pinning-a-node-also-freezes-it }
  - { predicate: relates-to, object: rfc:feat-2026-12-21-a-clicked-nodes-card-opens-in-the-rail-not-at-the-node }
  - { predicate: relates-to, object: "canvas invana-2026.11-new › Canvas apps · Proposal: ctp6 (Pinned), ctp1 (Element card)" }
---

# A node cannot be pinned from its card

| | |
|---|---|
| **What's missing** | Board `ctp6` says a node is pinned "from the node menu (P), the node card or a selection". The menu, *P* and a selection's *Pin all* work; the node card (the popover at the node, and the rail's Element panel) has no Pin |
| **Design of record** | board `ctp6` (Pinned); `rfc:feat-2026-12-21-pinning-a-node-also-freezes-it` (the set, `graph.pin`). Board `ctp1` (the element card) draws *Expand · Centre · Hide* and no Pin: the two boards disagree (D4) |
| **This RFC** | adds the third way in; it is what keeps `ctp6` at *Partly built* |
| **Rows** | F1 the pinned read · F2 popover · F3 panel · F4–F5 stories, docs · F6 re-badge `ctp6` |
| **Row status** | proposed 0 · accepted 0 · implemented 0 · landed 6 · deferred 0 · rejected 1 |
| **Open decisions** | none: D1–D5 accepted as recommended |

## 1. Motivation

| ID | Observation | Where | Evidence |
|---|---|---|---|
| M1 | `ctp6`'s caption names three ways to pin; two exist | board `ctp6` · `file:packages/canvas-ui/src/toolbar/catalog.ts#L124` (`pin`: node menu, *P*) · `file:packages/canvas-ui/src/apps/explorer/presets.ts#L204` (*Pin all*) | no Pin in `file:packages/canvas-ui/src/view-panels/element/` |
| M2 | The popover's acts are `graph.*` commands run with `{ target }`, each drawn when the command is registered | `file:packages/canvas-ui/src/view-panels/element/ElementCard.tsx#L54-L56` · `#L125` · `#L148-L163` | *Expand* · *Centre* · *Hide*; adding `graph.pin` there is one more |
| M3 | The panel size's header holds *Focus* (icon) and a host's `actions`, then *Edit* | `file:packages/canvas-ui/src/view-panels/element/ElementViewPanel.tsx#L642-L647` | room for an icon toggle beside *Focus* |
| M4 | The card does not re-render when a node is pinned: it follows `node:update` / `node:remove`, and pinning writes `view.definition.pinned` and a runtime state | `file:packages/canvas-ui/src/view-panels/element/elementData.ts#L44` | a Pin / Unpin label would go stale without its own read |

| ID | Hypothesis | Verdict | Evidence |
|---|---|---|---|
| R1 | Reading the state through `useCommandStates('graph.pin')` is enough | ruled out | it throws on a `null` canvas outside a `<Canvas>` (`rfc:fix-2026-12-21-the-pinned-panel-crashes-before-its-canvas-is-ready`), and `ElementCard` takes `canvas: Canvas \| null` |
| R2 | A relationship can be pinned too | ruled out | `graph.pin` acts on nodes (the set is node ids); Pin is drawn for nodes only |
| R3 | Pin needs a new command | ruled out | `graph.pin` with `{ target: { kind: 'node', id } }` toggles one node, one undoable step |

## 2. Design

| Step | Mechanism | Evidence | Consequence |
|---|---|---|---|
| 1 | `usePinnedNode(canvas, layerId, nodeId)` reads `definition.pinned[layerId]` and follows `canvas.store.view`; `null` canvas reads `false` | `file:packages/canvas-core/src/state/view/CanvasView.ts` (`definition.pinned`) | the card knows Pin vs Unpin and stays current, with no throwing hook |
| 2 | Popover: *Pin* / *Unpin* after *Centre*, before *Hide*, for a node, when `graph.pin` is registered; it runs `graph.pin` with `{ layerId, target }` | M2 | pin from the card at the node (D1, D3) |
| 3 | Panel: a pin icon toggle beside *Focus* (`aria-pressed`, title *Pin* / *Unpin*), same command | M3 | pin from the rail's card (D1, D2) |
| 4 | Hover size: unchanged | — | hover stays a glance, no acts (D1) |

## 3. Prior art

| Doc | Relation | Status | What survives |
|---|---|---|---|
| `rfc:feat-2026-12-21-pinning-a-node-also-freezes-it` | depends on | landed | `graph.pin`, the set, the badge |
| `rfc:feat-2026-12-21-a-clicked-nodes-card-opens-in-the-rail-not-at-the-node` | the popover | landed | its acts row; this adds one act |
| `rfc:fix-2026-12-21-the-pinned-panel-crashes-before-its-canvas-is-ready` | lesson | landed | no command-state hook on a nullable canvas |

## 4. The fix

| ID | Kind | Status | File/target | Change | Effect | Risk | Depends on |
|---|---|---|---|---|---|---|---|
| F1 | defect | landed | `file:packages/canvas-ui/src/view-panels/element/elementData.ts` | `usePinnedNode`: pinned or not, from the view, null-safe | the card's own read of the set | Low | — |
| F2 | defect | landed | `file:packages/canvas-ui/src/view-panels/element/ElementCard.tsx` | popover acts: *Pin* / *Unpin* (lucide `Pin` / `PinOff`, as the Pinned panel uses) between *Centre* and *Hide*, nodes only, when `graph.pin` is registered | pin from the popover | **Not low**: every popover gains a button (Explorer, board panels) | F1 |
| F3 | defect | landed | `file:packages/canvas-ui/src/view-panels/element/ElementViewPanel.tsx` | header: a pin icon toggle beside *Focus*, nodes only, when `graph.pin` is registered | pin from the rail | **Not low**: the Element panel's header in every app | F1 |
| F4 | dressing | landed | stories: `story:canvas-ui/view-panels/ElementPopover/Pin` (unpinned node; *Pin* pins it and the badge appears) and `…/Unpin` (pinned node; *Unpin*); `story:canvas-ui/apps/ExplorerApp/Pinned/PinFromTheCard` (popover and rail) | one story per state (rule 11) | Low | F2, F3 |
| F5 | dressing | landed | TSDoc on `ElementCard` (its acts table) and `ElementViewPanel`; `doc:docs/graph-canvas-apps-plan.md` §4 Pinned (three ways in) | docs say what the code does | Low | F2, F3 |
| F6 | dressing | landed | board `ctp6`: title *Partly built* → *Built*; the status sticky's counts | the board's badge matches the code | Low | F2, F3 landed |
| F7 | defect | **rejected** | `ElementCard` hover size | a Pin on hover | — | rejected: hover is a glance with no acts (D1) | — |

## 5. Blast radius

| ID | Dependency | Why it matters | Risk if it moves |
|---|---|---|---|
| U1 | `sym:graph.pin` / `view.definition.pinned` | the act and the read | none: unchanged |

| ID | Consumer | Kind | Impact | Action required |
|---|---|---|---|---|
| W1 | `sym:ExplorerApp` popover and rail Element panel | UI | one more act in each | F2, F3 |
| W2 | `sym:ModellerApp`, `sym:VisualiserApp`, board panels (`@invana/canvas-ui/app-panels`) using `ElementViewPanel` / `ElementCard` | UI | the act appears wherever `graph.pin` is registered (every `GraphCanvas`) | V4 |
| W3 | `story:canvas-ui/view-panels/ElementPopover/*` (3), `story:canvas-ui/apps/ExplorerApp/ElementPopover/*` (3), `story:canvas-ui/apps/ExplorerApp/Panels`, `story:canvas-ui/apps/GraphCanvasApp/RightInspector`, `…/FullFeatured`, `story:canvas-ui/view-panels/ElementPanelsWithoutABackend` | story | gain a Pin button | V4 |
| W4 | Studio (`invana`) Element panels | host | gains Pin where it uses the panel on a `GraphCanvas` | release notes |
| W5 | board `ctp1` | design | draws no Pin | D4 |

## 6. Verification

| ID | Status | Check | Target | Expected | Covers |
|---|---|---|---|---|---|
| V1 | pass | Storybook dark: `ElementPopover/Pin` | popover | *Pin* pins the node (badge appears, Pinned count 1); label becomes *Unpin*; ⌘Z unpins | F1, F2 |
| V2 | pass | `ElementPopover/Unpin` | popover | *Unpin* unpins; label becomes *Pin* | F1, F2 |
| V3 | pass | `ExplorerApp/Pinned/PinFromTheCard`: pin from the rail's Element panel | panel | the toggle pins; pressed state follows a pin made with *P* elsewhere | F1, F3 |
| V4 | pass | **control**: a relationship's popover and panel; the hover card; W3 stories | no Pin on edges or hover; nothing else moves | F2, F3 |
| V5 | pass | `pnpm build` · `check-types` · `lint` · `check-release-deps` | repo | pass | F1–F5 |

## 7. Decisions

| ID | Question | Options | Recommendation | Status |
|---|---|---|---|---|
| D1 | Which card sizes offer Pin | popover and panel · popover only · all three | **popover and panel**: both are "the node card"; hover has no acts (F7 rejected) | accepted |
| D2 | How Pin looks | popover: an outline button with a label, like its other acts; panel: an icon toggle beside *Focus* · labelled buttons in both | **as each size's other acts**: labelled in the popover, an icon toggle (`aria-pressed`) in the panel header | accepted |
| D3 | Where in the popover's row | Expand · Centre · **Pin** · Hide · first · last | **before Hide**: Hide stays last, the act that takes the node away | accepted |
| D4 | Board `ctp1` draws no Pin | update `ctp1` to draw it (your call, the design is the source of truth) · drop "the node card" from `ctp6`'s caption instead | **update `ctp1`** once this lands, with your OK: `ctp6` already promises it, and the card is where a person reading one node decides to keep it | accepted |
| D5 | How the card knows Pin vs Unpin | its own read of the view (`usePinnedNode`) · `useCommandStates('graph.pin')` | **its own read**: the command-state hook throws on a `null` canvas (R1) | accepted |

## 8. History

| Date | Event | Status | Note |
|---|---|---|---|
| 2026-12-21 | opened from the request to re-badge `ctp6` as Built: the node card was the one missing way in | proposed | branch `feat/pin-from-node-card` off `main` @ `c34a127c` |
| 2026-12-21 | approved whole: F1–F6, F7 rejected, D1–D5 as recommended (D4: update `ctp1` after landing) | accepted | |
| 2026-12-21 | F1–F5 built; V1–V5 pass; F6 waits for the landing | implemented | Storybook dark 1920×1080. `ElementPopover/Pin`: acts *Centre · Pin · Hide* (no *Expand*: the story registers no `graph.expand`); *Pin* → set `[Valjean]`, badge on, button *Unpin* pressed; ⌘Z → set empty, *Pin*. `ElementPopover/Unpin`: *Unpin* → empty; a `graph.pin` run elsewhere turns it back to *Unpin*. `ExplorerApp/Pinned/PinFromTheCard`: a click on Javert opens the popover; *Pin* lists him in the Pinned panel; *Open in panel* shows the toggle pressed beside *Focus*; it unpins. Control: a relationship (Valjean → Labarre) in the Element panel shows *Focus* only; no page errors. The hover size is unchanged code, not driven. `pnpm build` · `check-types` · `lint` (no new warnings) · `check-release-deps` pass |
| 2026-12-21 | F6 and D4 done on the design canvas: `ctp6` re-badged *Built* (the status sticky now counts Built 9, Partly built 13); `ctp1` draws *Pin* between *Centre* and *Hide* in both its card rows (popover and panel) | landed | |
| 2026-12-21 | squash-merged to `main` with every check passing | landed | F1–F6 landed; F7 rejected |
