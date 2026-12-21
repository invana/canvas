---
id: feat-2026-12-21-a-viewer-cannot-see-or-take-back-what-they-changed-on-a-board
type: feat
title: Changes lists what was done on the board as steps, each one taken back on its own
status: landed
opened: 2026-12-21
decided: 2026-12-21
landed: 2026-12-21
packages: [pkg:@invana/canvas-core, pkg:@invana/canvas-store, pkg:@invana/graph, pkg:@invana/canvas-ui]
design_of_record: doc:docs/graph-canvas-apps-plan.md
relations:
  - { predicate: relates-to, object: "canvas invana-2026.11-new › Canvas apps · Proposal: ctp5 (Find in canvas and Changes) — the Changes half" }
  - { predicate: relates-to, object: rfc:feat-2026-12-21-finding-a-node-takes-a-form-not-a-word }
  - { predicate: relates-to, object: rfc:feat-2026-09-28-an-analysis-cannot-be-recorded-or-replayed }
  - { predicate: blocked-by, object: "board ctp2 (Styling saved with the board) — for the styling rows, F9" }
---

# A viewer cannot see or take back what they changed on a board

| | |
|---|---|
| **What's missing** | Board `ctp5` draws a Changes panel of **steps**: an icon, what was done ("Added type Terminal", "Renamed elev → elevation"), the time, a *Revert* on each, *Review and publish* below; and says "on an Explore board the same panel lists what the viewer changed on it (expands, hides, styling, pins)". Today Explorer's Changes lists unsaved *content* per element and ignores pins, hides and expansions; its History panel lists raw entries (`edit:pinned:pin`, *Data change*) with Undo / Redo only; and Modeller's Changes is whatever the host draws |
| **Design of record** | `doc:docs/graph-canvas-apps-plan.md` §4 *Changes — draft steps, board changes, session undo* (`changes` · `history` → one panel); board `ctp5` |
| **This RFC** | the canvas's half of `ctp5`'s Changes: board steps for Explore, a steps panel a host can fill for Modeller's draft, and taking back one step. Studio's draft (staged steps, publish) stays the host's |
| **Rows** | F1 take back one step · F2–F3 steps that read · F4 the panel · F5–F6 Explorer · F7–F8 stories, docs · F9–F10 deferred · F11 re-badge |
| **Row status** | proposed 0 · accepted 0 · implemented 0 · landed 9 · deferred 2 · rejected 1 |
| **Open decisions** | none: D1–D8 accepted as recommended |

## 1. Motivation

| ID | Observation | Where | Evidence |
|---|---|---|---|
| M1 | Explorer's Changes is the unsaved-content diff: new / edited / deleted elements, a ↺ per element, *Save* | `file:packages/canvas-ui/src/view-panels/changes/ChangesViewPanel.tsx#L1-L28` | content only |
| M2 | Pins, hides and expansions never count as unsaved: position, pin and hidden writes are skipped, and expansions are written as actor `engine` | `file:packages/graph/src/behaviours/UnsavedChangesBehaviour.ts#L18-L21` | a viewer's board changes are invisible there, by design (they are not content) |
| M3 | Explorer also has a *Canvas history* panel: every entry, labelled `title ?? action ?? 'Data change'`, with Undo / Redo | `file:packages/canvas-ui/src/view-panels/history/HistoryViewPanel.tsx#L155` · `file:packages/canvas-ui/src/apps/explorer/defaultExplorerPanels.tsx#L71` | a pin reads `edit:pinned:pin`; a hide reads *Data change* |
| M4 | Only expansions carry a title (`expand DUB`); `graph.hide`, `graph.hideType`, `graph.showAll`, `graph.typeVisible`, `graph.pin`, `graph.filter*` write untitled entries | `file:packages/canvas-ui/src/expand/controller.ts#L225` · `file:packages/graph/src/canvas/graphCommands.ts#L541` · `#L612` · `#L630` · `#L720` | nothing to show a person but an action name |
| M5 | The log takes back from the top only: `undo()`, or `revertTo(entryId)` which reverts **every** entry after it | `file:packages/canvas-core/src/state/log/types.ts#L253-L262` · `file:packages/canvas-store/src/log/createOperationLog.ts#L286` (`revertEntry`, internal to undo) | the board's *Revert* on an older row has no API |
| M6 | An entry's time is `performance.now()` ms, not a clock time | `file:packages/canvas-core/src/state/log/types.ts#L66-L67` | "10:41" is `performance.timeOrigin + at`, display only |
| M7 | Explorer's styling is applied straight to the layer (`setNodeDefaults`), never written to the history or saved with the board | `file:packages/canvas-ui/src/view-panels/styling/useApplyTypeStyling.ts#L120` | the board's "styling" row cannot be listed until styling is saved with the board (`ctp2`) |
| M8 | Modeller's Changes is a host slot; Studio fills it with its drafts (`{model} · v{n} · k staged`, kind · where, *Review*) from its backend | `file:packages/canvas-ui/src/apps/modeller/ModellerApp.tsx#L394-L397` · `invana/studio/apps/web/src/model/ChangesPanel.tsx` | the draft and its publish are Studio's; the canvas can offer the panel to draw them |

| ID | Hypothesis | Verdict | Evidence |
|---|---|---|---|
| R1 | Extend `UnsavedChangesBehaviour` to count pins and hides | ruled out | "unsaved" means content the host saves; a pin is saved with the board, a hide is a view. Mixing them would make *Save* send views |
| R2 | `revertTo` is enough for a row's *Revert* | ruled out | it takes back the row **and every later step**; the board's *Revert* is per row |
| R3 | The canvas can draw Modeller's "Draft v2 · 3 staged" itself | ruled out | drafts, versions and publish live in Studio's backend (M8); the canvas never sees them |

## 2. Design

| Step | Mechanism | Evidence | Consequence |
|---|---|---|---|
| 1 | `OperationLog.takeBack(entryId)` writes the inverse of one applied entry as a **new** entry ("Took back: Hid Dubai"), view parts and data parts; undoable like any other | M5; the log already inverts entries for undo (`revertEntry`) | a row's *Revert* takes back that step alone, like `git revert`, and can itself be undone (D1) |
| 2 | Board writes carry a sentence: `graph.hide` "Hid Dubai" / "Hid 3 elements", `graph.hideType` "Hid every airport", `graph.showAll` "Showed 4 hidden", `graph.typeVisible` "Hid type airport" / "Showed …", `graph.pin` "Pinned DUB" / "Unpinned …", `graph.filter*` "Filter: airport.routes > 40", expand "Expanded Dublin Airport (+12)" — through `history.group({ title }, fn)` or the write's own `title` | M4 | every step reads as what a person did (D3) |
| 3 | `boardSteps(log)` in `pkg:@invana/canvas-store`: the applied entries a person made on the board (users and expansions; not streamed feeds, not layout runs), newest first, each `{ id, title, at (clock ms), kind, canTakeBack }`; untitled entries get a plain summary ("Moved 2 nodes", "Changed the board") | M3, M6 | one tested reading of the log |
| 4 | `ChangeStepsViewPanel` in `pkg:@invana/canvas-ui`: the kit's `DiffList` / `DiffRow` — op sign by kind, the sentence, the time as its description, a *Revert* act — under an optional heading, with an optional footer action. Presentational: steps in, `onRevert(id)` out | kit `DiffRow` (`actions`, `description`) | the board's panel, drawable by Explorer and by a host (D4) |
| 5 | Explorer: in *Explore*, Changes is `ChangeStepsViewPanel` over `boardSteps`, *Revert* = `takeBack`; in *Edit* it stays the unsaved-content diff with *Save* (`ChangesViewPanel`). The separate *Canvas history* rail item goes | plan §4 (one panel) | one Changes per mode; History folds in (D5, D6) |

## 3. Prior art

| Doc | Relation | Status | What survives |
|---|---|---|---|
| `doc:docs/graph-canvas-apps-plan.md` §4 | design of record | accepted | one Changes panel: draft steps, board changes, session undo |
| `rfc:feat-2026-09-28-an-analysis-cannot-be-recorded-or-replayed` | the log | landed | entries, actors, titles, `group`, `historyView`; this adds `takeBack` and a reading for people |
| `sym:ChangesViewPanel` · `sym:UnsavedChangesBehaviour` | kept | built | Edit mode's unsaved diff and *Save*, untouched |
| `sym:HistoryViewPanel` | kept as a component | built | off Explorer's rail (D6); still exported for hosts and debugging |

## 4. The fix

| ID | Kind | Status | File/target | Change | Effect | Risk | Depends on |
|---|---|---|---|---|---|---|---|
| F1 | defect | landed | `file:packages/canvas-core/src/state/log/types.ts` (`OperationLog.takeBack`) · `file:packages/canvas-store/src/log/createOperationLog.ts` + vitest | write one applied entry's inverse (view patches and data ops) as a new undoable entry titled "Took back: …"; refuse an entry that is not applied or is a streamed merge | a step taken back on its own | **High**: a new write path in the log every undo, playbook and replay goes through; a later step that touched the same thing is overwritten for that field (as `git revert`) | — |
| F2 | defect | landed | `file:packages/graph/src/canvas/graphCommands.ts` (`graph.hide` · `hideType` · `showAll` · `typeVisible` · `pin` · `filter*`) · `file:packages/canvas-ui/src/expand/controller.ts` | each write titled as a sentence (step 2), by element name, counts past three | steps read as people speak | Medium: entry titles show in History and playbooks too | — |
| F3 | defect | landed | `file:packages/canvas-store/src/log/boardSteps.ts` + vitest | `boardSteps(log, opts)` (step 3) | one reading of the log for people | Low | F2 |
| F4 | defect | landed | new `file:packages/canvas-ui/src/view-panels/change-steps/ChangeStepsViewPanel.tsx` | presentational steps panel on the kit's `DiffList` (step 4): `steps`, `heading`, `onRevert`, `footer` | the board's panel, for Explorer and hosts | Medium: new public component | — |
| F5 | defect | landed | `file:packages/canvas-ui/src/apps/explorer/defaultExplorerPanels.tsx` · `file:packages/canvas-ui/src/registry/panelCatalog.tsx` | Changes in *Explore* = board steps (catalog `board-changes`); in *Edit* = `ChangesViewPanel`; one rail icon per mode | a viewer sees and takes back their changes | **Not low**: what Explorer's Changes shows in Explore | F1, F3, F4 |
| F6 | defect | landed | `file:packages/canvas-ui/src/apps/explorer/defaultExplorerPanels.tsx` | *Canvas history* leaves the rail | one panel for changes (plan §4) | Medium: a rail item goes | F5 |
| F7 | dressing | landed | stories: `story:canvas-ui/view-panels/ChangeStepsViewPanel/{Empty, Steps, WithFooter}` (the board's Modeller draft, host-filled), `story:canvas-ui/apps/ExplorerApp/Changes/{BoardSteps, TakeBack, EditMode}` | one story per state (rule 11) | Low | F4, F5 |
| F8 | dressing | landed | TSDoc · `doc:docs/graph-canvas-apps-plan.md` §4 (Changes) | docs say what the code does | Low | F1–F6 |
| F9 | defect | deferred | styling as steps | styling written to the history and saved with the board | the board's "styling" rows | unblocked by `ctp2` (Styling saved with the board) | — |
| F10 | defect | deferred | `invana` Studio `model/ChangesPanel.tsx` | draw Modeller drafts with `ChangeStepsViewPanel` (times, per-step revert, *Review and publish*) | Modeller matches the board | Studio's draft API must give each staged step a time and a revert; separate work in the invana repo | F4 |
| F11 | dressing | landed | board `ctp5` | *Partly built* → *Built* and the status sticky, once F1–F8 land | the badge says what the canvas offers | Low: the badge reads "against canvas-ui"; F9 and F10 noted on the board's note | F1–F8 |
| F12 | defect | **rejected** | `sym:UnsavedChangesBehaviour` | count pins and hides as unsaved | — | rejected: *Save* would send views (R1) | — |

## 5. Blast radius

| ID | Dependency | Why it matters | Risk if it moves |
|---|---|---|---|
| U1 | the operation log's inverse ops (data adapters, view patches) | `takeBack` reuses what undo applies | high: V1, V2 |
| U2 | `history.group` | titles F2's writes | low |

| ID | Consumer | Kind | Impact | Action required |
|---|---|---|---|---|
| W1 | `OperationLog` implementations | API | a new method on a core interface; `createOperationLog` is the only implementation in the repo | F1 |
| W2 | `sym:HistoryViewPanel`, playbook stepper, `history.sinceLastStep` | code | entry titles become sentences where they were empty | V4 |
| W3 | Explorer rail (`story:canvas-ui/apps/ExplorerApp/*`) | story | *Canvas history* icon goes; Changes in Explore shows steps | F5, F6 |
| W4 | Studio | host | none until F10; `ModellerApp`'s `changes` slot is unchanged | — |
| W5 | Published `@invana/canvas-store` / `-core` / `-ui` | API | additive: `takeBack`, `boardSteps`, `ChangeStepsViewPanel` | release notes |

## 6. Verification

| ID | Status | Check | Target | Expected | Covers |
|---|---|---|---|---|---|
| V1 | pass | vitest `pkg:@invana/canvas-store`: hide A, pin B, expand C; `takeBack(hide)` | log | A shown, B still pinned, C still there; one new entry; undo of it hides A again | F1 |
| V2 | pass | vitest: `takeBack` of a pending or streamed entry; of a view entry whose field a later step changed | refusals, overwrite | refused; the field takes the old value, documented | F1 |
| V3 | pass | vitest `boardSteps`: titles, clock times, newest first, feeds and layout runs left out | reading | as stated | F2, F3 |
| V4 | pass | vitest `pkg:@invana/graph` commands: titles for hide (1 and 4 elements), pin, filter, show all | titles | sentences | F2 |
| V5 | pass | Storybook dark: `ExplorerApp/Changes/BoardSteps` after expand · hide · pin; `TakeBack` reverts the middle step | panel | three rows with times; the middle one taken back, the others stay; ⌘Z restores it | F1, F3–F5 |
| V6 | pass | **control**: `ExplorerApp/Changes/EditMode` and `ExplorerApp/Edit` | Edit | the unsaved diff and *Save* as today | F5 |
| V7 | pass | `pnpm build` · `check-types` · `lint` (API surface) · `check-release-deps` · vitest per package | repo | pass | F1–F8 |

## 7. Decisions

| ID | Question | Options | Recommendation | Status |
|---|---|---|---|---|
| D1 | What a row's *Revert* does | take back that step alone, as a new entry (`takeBack`) · revert to before it (`revertTo`: it and every later step) · only the newest row is revertible | **take back alone**: the board draws *Revert* on every row; losing later steps would surprise; it is itself undoable | accepted |
| D2 | A later step changed the same thing | the take-back writes the old value over it · refuse | **write it**, as `git revert` does, and say so in the TSDoc; refusing would leave most real rows unrevertible | accepted |
| D3 | Where a step's sentence comes from | written with the change (a `title`) · derived from patches when shown | **written with the change**: the command knows the names; patches don't | accepted |
| D4 | Modeller's draft panel | the canvas offers `ChangeStepsViewPanel`, Studio fills it (F10) · the canvas reads Studio's draft | **offer the panel**: drafts are Studio's (R3) | accepted |
| D5 | Explorer's Changes per mode | Explore = board steps, Edit = unsaved diff · one list for both | **per mode**: unsaved content and its *Save* are Edit's; a viewer in Explore has nothing to save | accepted |
| D6 | The *Canvas history* rail item | fold into Changes (off the rail) · keep both | **fold**, as plan §4 says; the component stays exported | accepted |
| D7 | Which entries are steps | users' and expansions'; not streamed feeds, layout runs or camera · every entry | **people's and expansions'** | accepted |
| D8 | Re-badge `ctp5` | after F1–F8, with F9–F10 noted · only after Studio's F10 | **after F1–F8**: the badges are checked "against canvas-ui"; the board's note names what the host still owes | accepted |

## 8. History

| Date | Event | Status | Note |
|---|---|---|---|
| 2026-12-21 | opened from `ctp5`'s Changes half, after the Find half landed | proposed | branch `feat/changes-as-steps` off `main` @ `36fea1b8` |
| 2026-12-21 | approved whole: F1–F8 and F11; F9–F10 deferred; F12 rejected; D1–D8 as recommended | accepted | |
| 2026-12-21 | F1–F8 built; V1–V7 pass; F11 (re-badge) waits for the landing | implemented | vitest: canvas-store 17 files / 131 (`takeBack` 4, `boardSteps` 3), graph 66 / 578 (`boardSteps` on a canvas 2), canvas-core 188, maplibre 119; `pnpm build` · `check-types` · `lint` (boundaries; API surface regenerated: +5 exports each in canvas-store and canvas; type icons; no new warnings) · `check-release-deps` pass. Storybook dark 1920×1080: `ExplorerApp/Changes/BoardSteps` lists *Filter: airport.code in DUB, LHR, CDG* · *Pinned Dublin Airport* · *Hid Dubai*, newest first with times; *Revert* on the pin takes back only it (filter and hide stay), ⌘Z restores; `TakeBack` shows Dubai drawn again, *Hid Dubai* struck "taken back", *Took back: Hid Dubai* first; `EditMode` shows the unsaved diff, no steps; one Changes rail icon per mode; no *Canvas history*; `ChangeStepsViewPanel/{Empty, Steps, WithFooter}` as drawn; no page errors |

**What the build taught (2026-12-21)**

| ID | Learned | Where it landed |
|---|---|---|
| L1 | A take-back is not built from computed inverse ops: the old entry is replayed backwards **with recording on**, inside `history.group`, so the source records what it really does (a node removed with the edges a later step gave it). That needed `DataOpAdapter.applyOps(…, { record })` and `recordsReplay`; a source without it (the maplibre `GeoFeaturesLayer`) is refused rather than changed unrecorded | `file:packages/canvas-core/src/state/log/types.ts` · `file:packages/graph/src/store/GraphStore.ts` (`replayOps`) |
| L2 | Positions are never recorded on their own, so a recorded replay of a drag journals its `moveNode` explicitly; otherwise the take-back of a move could not be undone | `GraphStore.applyInverse` |
| L3 | The canvas pushes a history write of `definition` to its instances only for `undo:edit:` / `redo:edit:`; a take-back writes `edit:take-back:…` and the reconciler now matches it too (a filter or a hidden type taken back reaches the layer) | `file:packages/canvas/src/engine/Canvas.ts` (`HISTORY_EDIT_ACTION`) |
| L4 | View writes (`canvas.update`, store actions) carry no title, so `HistoryView` gained `group` and the commands wrap their writes in `history.group({ title })` | `sym:HistoryView.group` |
| L5 | A grouped entry is never merged with its neighbour (the 600 ms same-action merge applies to lone view writes only), so quick successive filter edits are now separate steps | — |
| L6 | Expansion titles changed from `expand X` to `Expanded X (+n)`, `Collapsed X`, `Undid the expansion`; nothing read the old strings | `file:packages/canvas-ui/src/expand/controller.ts` |
| L7 | A take-back row offers *Revert* too: taking back a take-back re-applies the original. Left so: it is the honest inverse, and undo does the same | — |
| 2026-12-21 | rebased onto `origin/main` @ `072dad84` (4 upstream commits, among them a Dependabot bump: vitest 3 → 4, happy-dom 20 → 21, storybook 10.4 → 10.6.2); re-run on the new versions | implemented | `pnpm install`; every package builds; `check-types` · `lint` (boundaries, API surface, type icons) · `check-release-deps` pass; vitest 4.1.11: graph 578, canvas-core 188, canvas-store 131, maplibre 119. **`@canvas/storybook build` fails, upstream of this change:** the bump moved `storybook` to 10.6.2 but left `@storybook/react-vite` / `@storybook/addon-docs` at 10.4.0 (`apps/storybook/package.json`); this change touches no manifest. V7 stands for every package this RFC changes |
| 2026-12-21 | F11 done on the design canvas: `ctp5` re-badged *Built*; the status sticky counts Built 10, Partly built 12, and names what the host still owes (Studio's Modeller draft panel, F10) and the styling steps (F9, after `ctp2`) | landed | |
| 2026-12-21 | squash-merged to `main` | landed | F1–F8, F11 landed; F9–F10 deferred; F12 rejected |
