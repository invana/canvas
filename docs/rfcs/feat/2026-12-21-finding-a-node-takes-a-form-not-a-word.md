---
id: feat-2026-12-21-finding-a-node-takes-a-form-not-a-word
type: feat
title: Explorer's Find tool finds a node by typing part of its name, and steps through the matches
status: landed
opened: 2026-12-21
decided: 2026-12-21
landed: 2026-12-21
packages: [pkg:@invana/graph, pkg:@invana/canvas-core, pkg:@invana/canvas-ui]
design_of_record: doc:docs/graph-canvas-apps-plan.md
relations:
  - { predicate: relates-to, object: "canvas invana-2026.11-new › Canvas apps · Proposal: ctp5 (Find in canvas and Changes) — the Find half" }
  - { predicate: relates-to, object: rfc:feat-2026-12-21-a-board-cannot-narrow-its-nodes-by-their-fields }
---

# Finding a node takes a form, not a word

| | |
|---|---|
| **What's missing** | Board `ctp5` draws a *Find* tool in Explorer's top-left row that opens a small panel: one search box, a count ("2 of 10"), the matches (name · code, type), ↵ centres on the next, Esc closes, and a match the board doesn't draw reads "not on this board". Today `FindInCanvasViewPanel` is a form of field filters (field · *contains*/*equals* · value, AND-combined) with paged results, and Explorer offers no Find at all |
| **Design of record** | `doc:docs/graph-canvas-apps-plan.md` §4 (*Find in canvas*: `find-in-canvas`, kept) and §5 (Explorer's tools: Select ▾ · Pan · **Find** · Annotate); board `ctp5` |
| **This RFC** | the Find half of `ctp5`. The Changes half stays *Partly built*, so `ctp5` keeps its badge after this lands |
| **Rows** | F1 the match (graph, tested) · F2 the panel · F3–F4 the tool and its place · F5–F6 stories, docs |
| **Row status** | proposed 0 · accepted 0 · implemented 0 · landed 6 · deferred 0 · rejected 2 |
| **Open decisions** | none: D1–D8 accepted as recommended |

## 1. Motivation

| ID | Observation | Where | Evidence |
|---|---|---|---|
| M1 | The Find panel is a form: one row per filter (field · operator · value), AND-combined, results paged 25 a page | `file:packages/canvas-ui/src/view-panels/find-in-canvas/FindInCanvasViewPanel.tsx#L1-L18` · `#L169-L170` · `#L559` | to find "dub" a person types into a value field after picking *any* and *contains* |
| M2 | No next-match key, no Esc, no count of matches | same file | a result click centres and selects; nothing steps |
| M3 | Explorer has no Find: no tool in its row, no panel, no key | `file:packages/canvas-ui/src/apps/explorer/presets.ts#L103-L116` (the row) · `#L73` (keys) · `file:packages/canvas-ui/src/apps/explorer/defaultExplorerPanels.tsx` | the plan's §5 lists Find among Explorer's tools |
| M4 | A toolbar item of type `panel` already toggles a panel through `app.panel` | `file:packages/canvas-ui/src/toolbar/ToolbarItems.tsx#L91` · `file:packages/canvas-ui/src/shell/AppPanels.tsx#L23-L44` | a *Find* tool needs no new command |
| M5 | Every panel an app declares becomes a rail item; the board's rail lists no Find | `file:packages/canvas-ui/src/shell/appSpec.ts#L124-L139` · board `ctp5` rail: Node card · Styling · Legend · Filter · Pinned · Annotations · Layers · Changes | a panel opened only by its tool needs a way off the rail |

| ID | Hypothesis | Verdict | Evidence |
|---|---|---|---|
| R1 | The structured form is what the board means by "Find in canvas" | ruled out | the board draws one box and a list; field-specific queries are now the Filter panel's (`airport.routes > 40`), `rfc:feat-2026-12-21-a-board-cannot-narrow-its-nodes-by-their-fields` |
| R2 | Find should search the graph backend | ruled out | the board: "Only what is drawn; the graph's search is the host's" (F8 rejected) |
| R3 | Studio uses `FindInCanvasViewPanel` | ruled out | no reference under `invana/studio/apps/web/src` |

## 2. Design

| Step | Mechanism | Evidence | Consequence |
|---|---|---|---|
| 1 | `findNodes(store, query, opts)` in `pkg:@invana/graph`: nodes whose name, id or any property value holds the query (case ignored); a name that starts with it ranks first; annotations skipped; each match says whether it is drawn (`isNodeVisible`) | M1 | one pure, tested matcher (D2, D8) |
| 2 | `FindInCanvasViewPanel` becomes the board's panel: one box (focused when it opens), the matches as rows (name · id when they differ, type), drawn matches first, the current one marked; "k of n" beside the box; ↵ next, ⇧↵ previous, each centring and selecting; Esc closes | board `ctp5` | find by a word, not a form (D1, D3, D4) |
| 3 | A match the board doesn't draw (hidden by hand, by type, by the filter, under a collapsed group) is listed after the rest, muted, "not on this board", and ↵ skips it | board `ctp5` (Dubai · DXB) | a person learns it exists and why it isn't there (D5) |
| 4 | `PanelSpec.rail` (default `true`); `false` keeps a panel off the rail while `app.panel` still opens it | M5 | a tool-opened panel (D7) |
| 5 | Explorer declares `{ id: 'find', component: 'find', title: 'Find', icon: 'search', rail: false }`, puts a *Find* `panel` item after Select ▾ · Pan in its row, and binds `/` to `app.panel { value: 'find' }` | M3, M4 | the tool and the key (D6) |

## 3. Prior art

| Doc | Relation | Status | What survives |
|---|---|---|---|
| `doc:docs/graph-canvas-apps-plan.md` §4 · §5 | design of record | accepted | the catalog key `find` and the component name; Find as one of Explorer's tools |
| `sym:FindInCanvasViewPanel` | rewritten (D1) | built | its props `canvas` · `layerId` · `focusZoom` · `selectBehaviourId`, the click that centres and selects |
| `rfc:feat-2026-12-21-a-board-cannot-narrow-its-nodes-by-their-fields` | relates | landed | field rules live in the Filter panel; Find needs none |

## 4. The fix

| ID | Kind | Status | File/target | Change | Effect | Risk | Depends on |
|---|---|---|---|---|---|---|---|
| F1 | defect | landed | new `packages/graph/src/find/` (`findNodes`, `FindMatch`) + vitest | the matcher: name / id / values, ranked, drawn or not | testable without a canvas | Low | — |
| F2 | defect | landed | `file:packages/canvas-ui/src/view-panels/find-in-canvas/FindInCanvasViewPanel.tsx` | rewritten as the board's panel (step 2–3); props gain `onClose`, `maxResults` (default 50); `pageSize` and the filter form go | find by a word; the form is gone | **High**: a public component's whole face and one prop change; no alias (owner rule) | F1 |
| F3 | defect | landed | `file:packages/canvas-core/src/state/view/panels.ts` (`PanelSpec.rail`) · `file:packages/canvas-ui/src/shell/appSpec.ts` (`railItems`) | `rail?: boolean`, default `true`; `false` leaves the panel out of the rail | a panel only its tool opens | Medium: a new field on a public core type | — |
| F4 | defect | landed | `file:packages/canvas-ui/src/apps/explorer/defaultExplorerPanels.tsx` · `file:packages/canvas-ui/src/apps/explorer/presets.ts` (row, `/`) | the `find` panel off the rail, the *Find* tool in the row, the key | Explorer has Find | Medium: Explorer's row gains a button | F2, F3 |
| F5 | dressing | landed | stories: `story:canvas-ui/view-panels/FindInCanvasViewPanel/Empty`, `…/Matches` ("dub": current row, "1 of n"), `…/NotOnThisBoard` (a hidden match, muted), `…/NoMatch`; `story:canvas-ui/apps/ExplorerApp/Find` (the tool and `/`). The old single-file story goes | one story per state (rule 11) | Low | F2, F4 |
| F6 | dressing | landed | TSDoc · `doc:docs/graph-canvas-apps-plan.md` §4 (Find: one box) · `packages/canvas-ui/CLAUDE.md` if it names the form | docs say what the code does | Low | F2–F4 |
| F7 | defect | **rejected** | — | search the graph backend from Find | — | the host's job, the board says so (R2) | — |
| F8 | dressing | **rejected** | — | re-badge `ctp5` *Built* | — | its Changes half is still missing; the badge would claim too much | — |

## 5. Blast radius

| ID | Dependency | Why it matters | Risk if it moves |
|---|---|---|---|
| U1 | `sym:GraphStore.isNodeVisible`, `displayNameOf` | what "drawn" and "name" mean | low |
| U2 | `app.panel` / `type: 'panel'` items | open the panel from the tool and the key | low: unchanged |

| ID | Consumer | Kind | Impact | Action required |
|---|---|---|---|---|
| W1 | catalog panel `find` (`file:packages/canvas-ui/src/registry/panelCatalog.tsx#L108-L109`) | code | the new face; a host passing `pageSize` in the panel's JSON `options` has it silently ignored | release notes |
| W2 | `story:canvas-ui/view-panels/FindInCanvasViewPanel`, `story:canvas-ui/apps/AppLayoutV2` (`<FindInCanvasViewPanel canvas>`), `useSidePanels` TSDoc example | story / doc | the old story is replaced; AppLayoutV2 keeps compiling (only `canvas` passed) | F5 |
| W3 | Every `ExplorerApp` story | story | one more button in the top-left row | V5 |
| W4 | `PanelSpec` consumers (`ModellerApp`, `VisualiserApp`, hosts' panels) | type | none: `rail` defaults to `true` | — |
| W5 | Published `FindInCanvasViewPanel` | API | breaking: `pageSize` removed, the form gone | release notes |

## 6. Verification

| ID | Status | Check | Target | Expected | Covers |
|---|---|---|---|---|---|
| V1 | pass | vitest `pkg:@invana/graph` `findNodes` | matcher | name / id / value match, case ignored; prefix first; hidden flagged; annotations out; empty query → none | F1 |
| V2 | pass | Storybook dark: `FindInCanvasViewPanel/Matches` | panel | "dub" lists the drawn matches, "1 of n"; ↵ → "2 of n" and centres + selects; ⇧↵ back; Esc closes | F2 |
| V3 | pass | `…/NotOnThisBoard` | hidden match | listed last, muted, "not on this board"; ↵ never stops on it | F1, F2 |
| V4 | pass | `ExplorerApp/Find` | tool | *Find* in the row opens the panel with the box focused; `/` does too; the rail has no Find | F3, F4 |
| V5 | pass | **control**: `ExplorerApp/Pinned/Panel`, `…/Filter`, `ModellerApp` | rails and rows | rails unchanged; Modeller unchanged | F3, F4 |
| V6 | pass | `pnpm build` · `check-types` · `lint` · `check-release-deps` · vitest graph | repo | pass | F1–F6 |

## 7. Decisions

| ID | Question | Options | Recommendation | Status |
|---|---|---|---|---|
| D1 | The structured form | rewrite `FindInCanvasViewPanel` as the board's panel · a new component beside it · the box with the form behind *Advanced* | **rewrite**: the plan keeps the name `find-in-canvas`; field queries are now the Filter's; two Find panels would split one ability | accepted |
| D2 | What a word matches | name, id and every property value · name and id only | **name, id and values**: "dub" should find an airport by its code too | accepted |
| D3 | The count | "k of n" (current of drawn matches) · "n matches" | **"k of n"**, as a browser's find: it says where ↵ is. The board's "2 of 10" over three rows reads as this; hidden matches are not counted | accepted |
| D4 | What ↵ does | centre and select · centre only | **centre and select**, as a result click does today; ⇧↵ steps back | accepted |
| D5 | A match not drawn | listed, muted, "not on this board", not stepped · left out · listed with *Show* | **listed, not stepped**, as the board draws it; bringing it back is the Hidden panel's or the Legend's | accepted |
| D6 | The key | `/` · `⌘F` · none | **`/`**: `⌘F` is the browser's find, which a person may still want on the page | accepted |
| D7 | Find on the rail | off (`rail: false`) · on the rail too | **off**, as the board draws it: Find is a tool, not a view to keep open | accepted |
| D8 | Where matching lives | a pure function in `pkg:@invana/graph`, tested · inside the panel | **graph**: canvas-ui has no tests; the matcher is the part worth testing | accepted |

## 8. History

| Date | Event | Status | Note |
|---|---|---|---|
| 2026-12-21 | opened from the request to re-badge the next *Partly built* board: `ctp5`'s Find half | proposed | branch `feat/quick-find` off `main` @ `0e8e6dfb` |
| 2026-12-21 | approved whole: F1–F6, F7–F8 rejected, D1–D8 as recommended | accepted | |
| 2026-12-21 | F1–F6 built; V1–V6 pass | implemented | graph vitest 65 files / 576 tests (`tests/find` 5), canvas-core 188, canvas-store 124; `pnpm build` · `check-types` · `lint` (boundaries, API surface, type icons; no new warnings) · `check-release-deps` pass. Storybook dark 1920×1080: `Matches` "1 of 3", ↵ selects DXB and centres, ↵ → "2 of 3" DUB, ⇧↵ back; `NotOnThisBoard` "1 of 2", Dubai last "not on this board", 3×↵ never lands on it; `NoMatch` "none"; `Empty` box focused, no rows; `ExplorerApp/Find`: the magnifier sits after the hand, opens the panel beside the rail with the box focused, Esc closes, `/` reopens; the rail lists no Find; no page errors. Control: Explorer's rail otherwise unchanged (screenshot); Modeller declares no `rail: false` panel, so its rail cannot change (by reading) |

**What the build taught (2026-12-21)**

| ID | Learned | Where it landed |
|---|---|---|
| L1 | `readableLabel` falls back to the node's *type* when it has no name and an opaque id, so "air" would have matched every nameless airport. The match reads a real name only (`data` name keys); the display keeps `readableLabel` | `file:packages/graph/src/find/findNodes.ts` (`ownName`) + a test |
| L2 | The old single story was `apps/storybook/CLAUDE.md`'s reference template for view-panel stories, so F5 moved it (`FindInCanvasViewPanel/Docked`, rewritten for the new panel) instead of deleting it, and repointed the three references | `apps/storybook/CLAUDE.md` · `HiddenViewPanel.stories.tsx` · `CanvasSettingsEditorPanel.stories.tsx` |
| L3 | A `defaultQuery` prop was added (not in §4): the state stories need a word in the box, and a host that opens Find from its own search wants the same | `sym:FindInCanvasViewPanel` |
| L4 | Matches of one rank sort by name, so "dub" lists Dubai before Dublin Airport; the board draws Dublin first. Left as is: an order the board shows by example, not a rule | — |
| L5 | `*/*` in a TSDoc (meant as "the `/` key", italic) closes the comment block; written as `` `/` `` | `file:packages/canvas-ui/src/apps/explorer/presets.ts` |
| 2026-12-21 | squash-merged to `main` with every check passing | landed | F1–F6 landed; F7–F8 rejected; `ctp5` stays *Partly built* (its Changes half) |
