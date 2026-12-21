---
id: feat-2026-12-21-pinning-a-node-also-freezes-it
type: feat
title: Pinned is a set of nodes saved with the board; the position lock is renamed locked
status: landed
opened: 2026-12-21
decided: 2026-12-21
landed: 2026-12-21
packages: [pkg:@invana/canvas-core, pkg:@invana/canvas-store, pkg:@invana/graph, pkg:@invana/graph-layout-d3-force, pkg:@invana/canvas-react, pkg:@invana/canvas-ui]
design_of_record: doc:docs/graph-canvas-apps-plan.md
relations:
  - { predicate: depends-on, object: rfc:feat-2026-11-29-graph-tools-rebuild-their-chrome-per-app }
  - { predicate: supersedes, object: "rfc:feat-2026-11-29-graph-tools-rebuild-their-chrome-per-app#F10 (lands it)" }
  - { predicate: relates-to, object: "canvas invana-2026.11-new › Canvas apps: ctp6 (Pinned), cts1 (Element states)" }
---

# Pinning a node also freezes it

| | |
|---|---|
| **What's wrong** | "Pinned" means one thing in the store, a position lock (`FLAG_PINNED`), and every pin surface reads it: pinning a node to keep track of it also stops the force layout moving it, and nothing marks a pinned node on the canvas |
| **Design of record** | `doc:docs/graph-canvas-apps-plan.md` §4 *Pinned*; `rfc:feat-2026-11-29-graph-tools-rebuild-their-chrome-per-app` F10 (deferred), D2 (`locked`), D3 (the set lives in the view); boards `ctp6`, `cts1` |
| **This RFC** | scopes the landing of that F10, and settles what D3 left open (which half of the view, what happens to ids that leave the data) |
| **Rows** | F1–F3 separate the two meanings · F4–F8 make the set first-class · F9–F11 stories, docs, API snapshot |
| **Row status** | proposed 0 · accepted 0 · implemented 0 · landed 12 · deferred 0 · rejected 0 |
| **Open decisions** | none: D1–D5 accepted as recommended |

## 1. Motivation

| ID | Observation | Where | Evidence |
|---|---|---|---|
| M1 | The Pinned panel, *Show all pinned* (⇧2), *Only pinned* and the `pin` menu item all read and write the store's position-lock bit | `file:packages/canvas-ui/src/view-panels/pinned/PinnedViewPanel.tsx#L3-L7` · `file:packages/graph/src/canvas/graphCommands.ts#L26-L29` | the panel lists `store.pinnedIds()`; `graph.pin` calls `store.setPinned` |
| M2 | That bit is what `D3ForceLayout` freezes as `fx/fy` | `file:packages/graph-layout-d3-force/src/D3ForceLayout.ts#L80-L83` | `pinnedIds` "permanent pins … fixed" |
| M3 | So pinning DUB to keep it in a list stops it moving in a force layout, and locking a node's place (a drag with `pinOnRelease`, a node made on the canvas) puts it in the Pinned panel | `file:packages/graph/src/behaviours/DragNodeBehaviour.ts#L58-L61` · `file:packages/canvas-ui/src/menus/elementCommands.ts#L71` · `file:packages/canvas-ui/src/apps/explorer/ExplorerApp.tsx#L612` | both meanings share one flag |
| M4 | Nothing on the canvas marks a pinned node; the board draws a pin on each | `story:canvas-ui/apps/ExplorerApp/Pinned` vs board `ctp6` | no `pinned` state or badge in `pkg:@invana/graph` |
| M5 | The board says "Pinned with the board: every viewer sees them, and a Refresh keeps them"; today the set is a per-node bit in graph data, gone when the data is re-read | board `ctp6` | the flag lives in `GraphStore`'s hot `flags` column (`file:packages/graph/src/store/GraphStore.ts#L44`) |
| M6 | The board's *P* shortcut does not exist; `shortcut` on an item is shown in its tooltip only | `file:packages/canvas-ui/src/toolbar/ToolbarItems.tsx#L123` | no key binding for `graph.pin` |

| ID | Hypothesis | Verdict | Evidence |
|---|---|---|---|
| R1 | Studio or the engine reads a node's `pinned` | ruled out | their `pinned` is search pins (`studio/apps/web/src/app/Search.tsx#L206`) and LLM versions; no node reader |
| R2 | The rename changes a published API name | partly | `GraphNode.pinned`, `GraphStore.setPinned/isPinned/pinnedIds`, `DragNodeBehaviour.pinOnRelease`, the log delta `pinned` are public; `api/*.surface.txt` lists exports, not fields: `setPinned` etc. appear only as members |
| R3 | Saved data holding `pinned: true` must migrate | ruled out | 11-29 W5 (accepted): renamed, no migration; no dataset in the repo sets it (`dataset:accessMap` says "pinned" only in prose about lanes) |

## 2. Design

| Step | Mechanism | Evidence | Consequence |
|---|---|---|---|
| 1 | The position lock is renamed **`locked`** everywhere it is a lock: field, flag, store methods, drag option, log delta, layout | 11-29 D2 (accepted) | "pinned" is free to mean the set |
| 2 | The pinned set lives in **`view.definition.pinned`**, `Record<layerId, readonly string[]>`, written through a named action | 11-29 D3 + board `ctp6` ("every viewer sees them") | it is saved by `exportCanvasState`, shared, and converges like the rest of the definition (D1) |
| 3 | The graph layer projects its entry onto each node as the runtime state **`pinned`**, beside selected / hovered / dimmed | `sym:GraphStore.nodeStatesOf` unions runtime states | states combine (selected + pinned), as `cts1` asks |
| 4 | The `pinned` state draws a pin badge at the node's top right, in the default node style | `file:packages/canvas-core/src/specs/badge.ts` | a pinned node is visible on the canvas (D4) |
| 5 | `graph.pin`, `graph.fitPinned`, `graph.pinnedCount`, `graph.onlyPinned` and the Pinned panel read and write the set, never the lock | `file:packages/graph/src/canvas/graphCommands.ts#L26-L29` | pinning never moves or freezes a node |
| 6 | An id in the set whose node is not in the data stays in the set, uncounted and unlisted, and is pinned again when the node comes back | — | re-querying or expanding keeps pins (D2) |
| 7 | *P* toggles pin on the selection, else the hovered node, through the app's tool keys | `file:packages/canvas-react/src/app/AppToolKeys.tsx` | the board's shortcut works (D5) |

## 3. Prior art

| Doc | Relation | Status | What survives |
|---|---|---|---|
| `doc:docs/graph-canvas-apps-plan.md` §4 | design of record | accepted | the set, its panel, ⇧2, the rename |
| `rfc:feat-2026-11-29-graph-tools-rebuild-their-chrome-per-app` F10 · D2 · D3 · W5 · U3 · V11 | landed by this RFC | F10 deferred | all four decisions; F10's row moves to `superseded` by this RFC when it lands |
| Pinned panel, `graph.fitPinned`, `graph.onlyPinned` (Phase 1) | reused | built | their UI and commands; only their source of truth changes |

## 4. The fix

| ID | Kind | Status | File/target | Change | Effect | Risk | Depends on |
|---|---|---|---|---|---|---|---|
| F1 | defect | landed | `file:packages/graph/src/store/types.ts#L64` · `file:packages/graph/src/store/GraphStore.ts` (`FLAG_PINNED`, `setPinned`, `isPinned`, `pinnedIds`, `applyDelta` step 8, snapshot) | `GraphNode.pinned` → `locked`; `FLAG_LOCKED`, `setLocked`, `isLocked`, `lockedIds`; no alias | the store has one meaning per name | **High**: public type and store API; ~27 source files, 5 test files | — |
| F2 | defect | landed | `file:packages/canvas-core/src/state/log/types.ts#L129-L132` · `file:packages/canvas-store/src/log/historyView.ts#L37` | the log delta `pinned` → `locked` (same shape) | playbooks and history name the lock | **High**: serialised playbooks and logs; no migration (11-29 W5) | F1 |
| F3 | defect | landed | `file:packages/graph-layout-d3-force/src/D3ForceLayout.ts` · `forceSolver.ts` · `file:packages/graph/src/behaviours/DragNodeBehaviour.ts` (`pinOnRelease` → `lockOnRelease`) and its editor field · `elementCommands.ts#L71` · `ExplorerApp.tsx#L612` · the stories that set it | every reader of the lock reads `locked` | layouts behave exactly as today | Medium: a behaviour option rename shows in its editor | F1 |
| F4 | defect | landed | `file:packages/canvas-core/src/state/view/CanvasView.ts` (`definition.pinned`) · `file:packages/canvas-core/src/state/view/createActions.ts` (`pin`, `unpin`, `setPinned`) | the pinned set in the view's definition, one action per change, named for the operation log | saved, shared, undoable as one step | Medium: a new definition key in a public type | — |
| F5 | defect | landed | `pkg:@invana/graph` `GraphLayer` | project `definition.pinned[layerId]` onto runtime state `pinned`; ids absent from the data are kept and skipped | the state exists and combines | Medium | F4 |
| F6 | defect | landed | `file:packages/graph/src/canvas/graphCommands.ts` · `file:packages/canvas-ui/src/view-panels/pinned/PinnedViewPanel.tsx` | `graph.pin` / `fitPinned` / `pinnedCount` / `onlyPinned` and the panel use the set; the panel subscribes to the view, not to `node:update` | pinning no longer moves or freezes anything | Medium: what existing pin stories show | F4, F5 |
| F7 | defect | landed | default node style in `pkg:@invana/graph` (state style `pinned`) | a pin badge, top right, kit `pin` icon in the primary colour | pinned nodes carry a pin, as `ctp6` draws | **Not low**: how nodes look in every app that pins | F5 |
| F8 | defect | landed | `file:packages/canvas-react/src/app/AppToolKeys.tsx` · Explorer's preset | *P* runs `graph.pin` (selection, else hovered); the `pin` item shows *P* | the board's shortcut | Low | F6 |
| F9 | dressing | landed | `story:canvas-ui/apps/ExplorerApp/Pinned` and new stories beside it: `Empty`, `PinnedNotLocked` (force layout keeps moving a pinned node), `Locked` (a locked node stays, not in the panel), `SavedWithTheBoard` (export → import keeps pins), `PinnedAndSelected` (states combine) | one story per state (rule 11) | Low | F6, F7 |
| F10 | dressing | landed | TSDoc on every renamed and new symbol · `doc:docs/graph-canvas-apps-plan.md` §4 · `rfc:feat-2026-11-29-graph-tools-rebuild-their-chrome-per-app` F10 → `superseded` | the docs say what the code does | Low | F1–F8 |
| F11 | dressing | landed | `api/*.surface.txt` | regenerate (`pnpm build && node scripts/check-api-surface.mjs --write`) | `pnpm check-api-surface` passes | Low | F1–F8 |
| F12 | dressing | landed | `file:packages/canvas-ui/src/apps/explorer/presets.ts` (`EXPLORER_SHORTCUTS`) | *⇧2* runs `graph.fitPinned`, beside *P*; the dock item already showed ⇧2 in its tooltip | the board's second shortcut works | Low | F6, F8 |

## 5. Blast radius

| ID | Dependency | Why it matters | Risk if it moves |
|---|---|---|---|
| U1 | `sym:GraphStore` hot `flags` column | the lock stays a bit there; only its name changes | low |
| U2 | `view.definition` reconciler and the operation log | the set must round-trip through `canvas.update` and undo as one step | medium: verify V3 |
| U3 | `exportCanvasState` / import | the set is saved because it sits in the definition | low |

| ID | Consumer | Kind | Impact | Action required |
|---|---|---|---|---|
| W1 | `pkg:@invana/canvas-ui` Explorer, Pinned panel, catalog items `pin` · `fit-pinned` · `only-pinned` | code | same UI, new source of truth | F6 |
| W2 | `sym:D3ForceLayout`, `sym:DragNodeBehaviour` | code | read `locked` | F3 |
| W3 | ~51 stories mentioning pinned (most mean other things: toolbars, background) | stories | the ones setting a node's lock change name | F3, F9 |
| W5 | Saved graphs and playbook logs outside the repo with `pinned` | serialised | read as unlocked after the rename; no migration (11-29 W5) | none; noted |
| W6 | Studio (`invana`) | host | no reader of node `pinned`; Studio does not save a board's canvas view yet, so in Studio pins last until reload | separate invana work to save `view.definition` with a board (out of scope) |
| W7 | Published packages | API | breaking rename, by design | next release notes |

## 6. Verification

| ID | Status | Check | Target | Expected | Covers |
|---|---|---|---|---|---|
| V1 | pass | vitest `pkg:@invana/graph` (store, applyDelta, pinned, editState, unsavedChanges tests renamed to the lock) | the lock | same results under the new names | F1–F3 |
| V2 | pass | `pkg:@invana/graph-layout-d3-force` has no test files: checked in Storybook instead (V5) | **control**: a locked node keeps its place in a force run | unchanged | F3 |
| V3 | pass | vitest `pkg:@invana/canvas-core` / `canvas-store` | `pin` / `unpin` | one log entry each; undo restores; export → import keeps the set | F4 |
| V4 | pass | vitest `pkg:@invana/graph` `graphCommands` | pin a node, run a force tick | the node moves; panel count 1; *Only pinned* dims the rest; ⇧2 fits it | F5, F6 |
| V5 | pass | Storybook, dark: the F9 stories | each state | pin badge drawn; panel lists only present pinned nodes; a pinned id whose node leaves and returns is pinned again | F5–F9 |
| V6 | pass | Storybook: *P* on a selection and on a hovered node; *⇧2* | `ExplorerApp/Pinned` | toggles pin; ⇧2 fits the pinned nodes | F8, F12 |
| V7 | pass | `pnpm check-types` · `pnpm build` · `pnpm lint` (boundaries, API surface, type icons) · `pnpm check-release-deps` · vitest per package | repo | all pass | F1–F11 |
| V8 | pass | **control**: `ModellerApp`, `AppPanels/Density`, `LaneMapApp` stories | unchanged look | no pin badges where nothing is pinned | F7 |

## 7. Decisions

| ID | Question | Options | Recommendation | Status |
|---|---|---|---|---|
| D1 | Which half of the view holds the set | `definition` (saved, shared, converges) · `interaction` (per person, live) | `definition`: the board says every viewer sees them and a Refresh keeps them | accepted |
| D2 | An id whose node leaves the data | keep it (pinned again when the node returns) · drop it | keep, skip it in counts and lists: expanding and re-querying should not lose pins | accepted |
| D3 | Does Explorer's node menu offer *Lock position* too | yes, a `lock` item · no, the lock stays an API and drag option | no: the board does not draw it; add a `lock` command to the catalog only | accepted |
| D4 | How a pinned node looks | a pin badge top right · a ring · both | a pin badge, kit `pin` icon, primary colour; selected and pinned combine | accepted |
| D5 | What *P* acts on | the selection, else the hovered node · the hovered node only | selection, else hovered, as `graph.pin` already targets | accepted |

## 8. History

| Date | Event | Status | Note |
|---|---|---|---|
| 2026-12-21 | opened from the Canvas apps re-badge: `ctp6` and `cts1` partly built | proposed | lands 11-29 F10 with its D2 · D3 · W5; branch `feat/pinned-first-class` off `main` @ `5a0d6871` |
| 2026-12-21 | approved whole: F1–F11, D1–D5 as recommended | accepted | |
| 2026-12-21 | F1–F11 built; V1–V8 pass | implemented | graph vitest 61 files / 528 tests (7 in `pinned.test.ts`); canvas-core 188, canvas-store 124; `pnpm build` · `check-types` · `lint` (boundaries, API surface, type icons) · `check-release-deps` pass. Storybook dark, `ExplorerApp/Pinned/*`: Panel 3 rows + badges, ⇧2 fits, *Only pinned* dims 34, unpin then undo restores; Empty: *P* on the hovered node pins, again unpins; PinnedNotLocked: moved to (3000, 3000), `layout.run` pulls it back to (45, 71); Locked: stays at (3000, 3000), panel empty; PinnedAndSelected: Javert `pinned` + `selected`; SavedWithTheBoard: clear then import restores set and badges; controls Modeller, Density: 0 pinned states; no page errors |

**What the build taught (2026-12-21)**

| ID | Learned | Where it landed |
|---|---|---|
| L1 | A view change is undoable only when its action starts with `edit:` (`file:packages/canvas/src/engine/Canvas.ts#L228`), so the set's actions are `edit:pinned:pin` · `edit:pinned:unpin` · `edit:pinned:set`, not `view:pinned:*` as §2 implied | `file:packages/canvas-core/src/state/view/createActions.ts` |
| L2 | Two readers named the lock field as a *string*, which a symbol search misses: `UnsavedChangesBehaviour`'s not-content set and `GraphLayer`'s no-repaint check (a lock flip must not rebuild a shape mid-drag) | both now say `'locked'` |
| L3 | `pkg:@invana/canvas-ui` may import `@invana/graph` for types only, so the Pinned panel reads `canvas.store.view` and unpins through `graph.pin` rather than calling a graph helper | `file:packages/canvas-ui/src/view-panels/pinned/PinnedViewPanel.tsx` |
| L4 | `story:graph/Etc/Custom` used `'pinned'` as its *new* state name; now canonical, it would also draw the pin badge. Renamed to `'flagged'` | `apps/storybook/stories/graph/Etc/Custom.stories.ts` |
| L5 | The API snapshots list barrel exports, not members, so F11 regenerates nothing: `check-api-surface` passes unchanged | — |
| L6 | `ExplorerApp/Pinned` became a folder (`Pinned/Panel` + five state stories); a running Storybook picked the move up without a restart | `apps/storybook/stories/canvas-ui/apps/ExplorerApp/Pinned/` |
| 2026-12-21 | F12 added at the maintainer's request (bind ⇧2 to `graph.fitPinned`); built | implemented | |
| 2026-12-21 | squash-merged to `main` with every check passing | landed | F1–F12 landed |
