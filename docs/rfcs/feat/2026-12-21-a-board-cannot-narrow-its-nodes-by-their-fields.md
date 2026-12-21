---
id: feat-2026-12-21-a-board-cannot-narrow-its-nodes-by-their-fields
type: feat
title: A board narrows its nodes by rules on their fields, dimming or hiding the rest
status: landed
opened: 2026-12-21
decided: 2026-12-21
landed: 2026-12-21
packages: [pkg:@invana/graph, pkg:@invana/canvas-ui]
design_of_record: doc:docs/graph-canvas-apps-plan.md
relations:
  - { predicate: depends-on, object: rfc:feat-2026-11-29-graph-tools-rebuild-their-chrome-per-app }
  - { predicate: relates-to, object: "rfc:feat-2026-11-29-graph-tools-rebuild-their-chrome-per-app#F14 (lands its Filter part)" }
  - { predicate: relates-to, object: "rfc:feat-2026-11-29-graph-tools-rebuild-their-chrome-per-app#F13 (state vocabulary; dimmed is canonical)" }
  - { predicate: relates-to, object: rfc:feat-2026-12-21-pinning-a-node-also-freezes-it }
  - { predicate: relates-to, object: "canvas invana-2026.11-new › Canvas apps · Proposal: ctp4 (Legend and Filter)" }
---

# A board cannot narrow its nodes by their fields

| | |
|---|---|
| **What's missing** | Board `ctp4` draws a Filter panel of rules on fields (`airport.routes > 40`, `country.iso = IE`), *Add rule*, a *Dim \| Hide* switch and "4 of 10 match · the others dimmed". Nothing in the repo evaluates a rule; the catalog's `filter` panel is a list of hand-hidden elements, and Explorer's rail has no Filter |
| **Design of record** | `doc:docs/graph-canvas-apps-plan.md` §4 *Filter — rules, dim or hide* (one panel replacing `canvas-filters` · `tree-filter`), §5 Explorer rail; `rfc:feat-2026-11-29-graph-tools-rebuild-their-chrome-per-app` F14 (deferred), F13 |
| **This RFC** | scopes the landing of F14's Filter, and settles what the plan left open: where rules live, their JSON shape, how dim and hide compose with every other dimmer and hider, and what happens to the two panels the plan says it replaces |
| **Found on the way** | `dimmed` is one bit per node shared by four writers: whichever clears last wins (§2.1). The filter cannot be built safely on it as is; F1–F2 fix that for everyone |
| **Rows** | F1–F3 store: dims and hides that don't clobber · F4–F7 the filter in `pkg:@invana/graph` · F8–F10 the panel and the rail · F11–F14 retire / rename, stories, docs, API |
| **Row status** | proposed 0 · accepted 0 · implemented 0 · landed 14 · deferred 0 · rejected 0 |
| **Open decisions** | none: D1–D16 accepted as recommended |

## 1. Motivation

| ID | Observation | Where | Evidence |
|---|---|---|---|
| M1 | The board's Filter panel (rules, *Add rule*, *Dim \| Hide*, a match count) is not built; its badge reads *Partly built* (the Legend half is) | board `ctp4` | no rule evaluator anywhere in `pkg:@invana/graph` or `pkg:@invana/canvas-ui` |
| M2 | The catalog's `filter` panel is `sym:CanvasFiltersViewPanel`: a list of elements *you* hid by hand, with focus / eye / remove per row. It filters nothing | `file:packages/canvas-ui/src/view-panels/canvas-filters/CanvasFiltersViewPanel.tsx#L1-L24` · `file:packages/canvas-ui/src/registry/panelCatalog.tsx#L98-L100` · `#L128` | the name says filter; the body is a hidden list |
| M3 | Explorer's rail has no Filter; the plan lists it after Legend | `file:packages/canvas-ui/src/apps/explorer/defaultExplorerPanels.tsx#L42-L100` · `doc:docs/graph-canvas-apps-plan.md` §5 | Legend · Styling · History · Element · Pinned · Annotations · Changes · Export |
| M4 | `sym:TreeFilterPanel` hides nodes by a host-built tree of ids (Product → Feature → Story), with bridge edges across the gaps. It is a filter, but by membership the host supplies, not by field values | `file:packages/canvas-ui/src/view-panels/tree-filter/model.ts#L1-L4` · `#L60-L71` | `hiddenNodeIds(groups, unticked)`; writes the explicit hidden flag unrecorded |
| M5 | The Legend hides whole types through the layer option `hiddenTypes` (one undoable `edit:type-visibility` step, saved, re-applied to arriving nodes) | `file:packages/graph/src/canvas/graphCommands.ts#L499-L522` · `file:packages/graph/src/layer/types.ts#L1661-L1668` | the precedent a field filter should follow |

| ID | Hypothesis | Verdict | Evidence |
|---|---|---|---|
| R1 | Extending `CanvasFiltersViewPanel` gives the rules panel | ruled out | it holds no predicate; its state is a local parked set reconciled from the explicit hidden flag (`#L73-L101`). Nothing of it is a rule |
| R2 | `TreeFilterPanel` is the rules panel with a different UI | ruled out | its input is host id lists, its output the explicit hidden flag; rules need field paths, operators and dim. Folding them gives one panel with two unrelated halves (D9) |
| R3 | The filter can dim with the `dimmed` state, tracking what it dimmed like `applyOnlyPinned` | **ruled out** | tracking tells the filter what *it* set; it does not stop another writer clearing the same bit (§2.1) |
| R4 | The filter can hide with the store's explicit hidden flag | ruled out | `graph.showAll` and the hidden chip would bring filter-hidden nodes back, and clearing the filter would un-hide nodes a person hid (`file:packages/graph/src/canvas/graphCommands.ts#L678-L693`) |
| R5 | Studio uses the `filter` panel or `CanvasFiltersViewPanel` | ruled out | no reference under `invana/studio/apps/web/src` |

## 2. Design

| Step | Mechanism | Evidence | Consequence |
|---|---|---|---|
| 1 | The filter is a **`GraphLayer` option `filter`**: `{ mode: 'dim' \| 'hide', match: 'all' \| 'any', rules: FilterRule[] }`, written through `canvas.update({ layers: { [id]: { filter } } }, 'edit:filter')` | the `hiddenTypes` path, `file:packages/graph/src/layer/GraphLayer.ts#L1335-L1337` | saved with the board in `view.definition`, undoable as one step, exported, captured by a walkthrough step (D1) |
| 2 | A rule is plain JSON: `{ id, type?, field, op, value }`. `type` scopes it to one node type; `field` is a dot path into the node's `data`; `op` ∈ `=` `≠` `>` `≥` `<` `≤` `contains` `in` | board `ctp4`: `airport.routes > 40` | serialisable; the panel shows `type.field op value` (D2–D4) |
| 3 | A node **matches** when it passes the rules that apply to its type (all of them, or any, per `match`); a type no rule names passes | the board's two rules name two types; AND across types would match nothing | adding an airport rule never dims the countries (D2) |
| 4 | Rules compile once to predicates; the layer evaluates every node on an option change and on `data:changed`, coalesced to one pass per frame, then writes only the **difference** from the last pass | `applyOnlyPinned`'s want / had diff, `file:packages/graph/src/canvas/graphCommands.ts#L216-L229` | O(nodes × rules) per pass, O(changed) writes; 100k nodes × 3 rules is a few ms |
| 5 | **Dim**: the layer adds `dimmed` to each non-matching node, and to each edge with a non-matching end, as owner `filter` (F1) | `dimmed` is canonical (`file:packages/graph/src/layer/types.ts#L206-L207`, style `#L1582`, `#L1647`) | a host's `state.dimmed` style applies; no new look (D5, D10) |
| 6 | **Hide**: the layer hands the non-matching ids to a store-derived set, `setFilterHidden`, read by `isNodeVisible` / `isEdgeVisible` beside type and collapse hides (F3) | `file:packages/graph/src/store/GraphStore.ts#L1024-L1031` · `#L1042-L1064` | never the explicit flag: *Show all*, the hidden chip and a person's own hides are untouched (D6) |
| 7 | The layer keeps `filterResult: { matched, total }`; `total` counts nodes visible apart from the filter (not hand-hidden, not type-hidden, not collapsed) | — | "4 of 10 match" agrees with what the Legend leaves on the board (D11) |
| 8 | Commands: `graph.filter` (replace or patch the filter, one `edit:filter` step), `graph.filterMode` (choice dim · hide), `graph.filterCount` (value: `"4 of 10"`, `null` with no rules), `graph.filterClear`. `GraphCanvas` invalidates commands when `filterResult` moves | the `graph.pinnedCount` bridge, `file:packages/graph/src/canvas/GraphCanvas.ts#L241-L270` | toolbars, the rail badge and the status line read one value |
| 9 | Field discovery: `filterFields(layer)` returns per type the `data` keys seen, each with a kind (`number` · `string` · `boolean` · `mixed`) and up to 20 distinct values. A host may pass `fields` instead (Studio knows its model) | — | the rule picker offers what is there; the operator list follows the kind (D14) |
| 10 | `FilterViewPanel` draws the board: rule rows (`type.field` · op · value · ×), *Add rule*, *Dim \| Hide*, the status line. Edits commit on select, Enter or blur, so typing `40` is one undo step, not two | board `ctp4` | |
| 11 | Explorer's rail shows Filter after Legend, its count the match count while a rule exists | `doc:docs/graph-canvas-apps-plan.md` §5 | (D13) |

### 2.1 Why `dimmed` needs owners (found while reading)

| Step | Mechanism | Evidence | Consequence |
|---|---|---|---|
| 1 | A node's runtime states are one `Set<string>`; `setNodeState(id, 'dimmed', false)` deletes the name whoever added it | `file:packages/graph/src/store/GraphStore.ts#L1656-L1692` | one bit, many writers |
| 2 | Four writers own `dimmed` today, each tracking only its own ids: `graph.onlyPinned`, `FocusBehaviour` (`dimState`), `HoverActivateBehaviour` (`inactiveState`), `DrawEdgeBehaviour` (`dimState`) | `file:packages/graph/src/canvas/graphCommands.ts#L224-L225` · `file:packages/graph/src/behaviours/FocusBehaviour.ts#L228` · `#L244` · `file:packages/graph/src/behaviours/HoverActivateBehaviour.ts#L563-L568` · `file:packages/graph/src/behaviours/DrawEdgeBehaviour.ts#L467` | |
| 3 | *Only pinned* on, then a focus that dims and ends: `FocusBehaviour.clearAll` removes `dimmed` from every node it marked, which includes the unpinned nodes *Only pinned* dimmed | step 1 + step 2 | *Only pinned* reads active but nothing is dimmed: a defect today |
| 4 | A filter on the same bit would be cleared the same way, by hover's `inactiveState` on every pointer-leave in a board that sets it | step 1 | the filter needs owners, not more tracking |

| Test | Action | Result | Inference |
|---|---|---|---|
| T1 | vitest, `pkg:@invana/graph`: *Only pinned* on; focus a node with `dim`; clear focus | without owners (F2 reverted in place): 8 of 9 dims lost (`expected [ 'LHR' ] to have a length of 9`); with F1–F2: all 9 kept | the §2.1 clobber is real and F1–F2 remove it |

## 3. Prior art

| Doc | Relation | Status | What survives |
|---|---|---|---|
| `doc:docs/graph-canvas-apps-plan.md` §3.2 · §4 · §5 | design of record | accepted | one Filter panel, rules, dim or hide; `options` carry "Filter's operators"; Explorer lists it after Legend. **Departs** on "replaces `tree-filter`" (D9) |
| `rfc:feat-2026-11-29-graph-tools-rebuild-their-chrome-per-app` F14 | landed in part by this RFC | deferred | its Filter; Element card, Styling, Template editor, Changes stay deferred |
| `rfc:feat-2026-11-29-graph-tools-rebuild-their-chrome-per-app` F13 | relates | deferred | `dimmed` stays the dim; no new state name (D5) |
| `rfc:feat-2026-12-21-pinning-a-node-also-freezes-it` D1 | model | accepted | "saved with the board" ⇒ `view.definition`; here via the layer's slice of it, as `hiddenTypes` |
| `sym:LegendViewPanel` · `graph.typeVisible` · `hiddenTypes` | reused | built | type hides stay the Legend's; the filter counts what they leave |
| `sym:CanvasFiltersViewPanel` | renamed (F11) | built | its body, as the `hidden` panel |
| `sym:TreeFilterPanel` | kept | built | untouched (D9) |

## 4. The fix

| ID | Kind | Status | File/target | Change | Effect | Risk | Depends on |
|---|---|---|---|---|---|---|---|
| F1 | defect | landed | `file:packages/graph/src/store/GraphStore.ts` runtime states (`add/remove/setNodeState`, edge twins, `internal.*`, `nodeStatesOf`, `hasNodeState`, `nodesWithState`) | runtime states become owner-keyed: `opts.owner` (default `''`); a name is active while any owner holds it; reads unchanged | two writers of one state no longer clear each other | **High**: the state hot path every behaviour writes through (17 files); the default owner keeps every existing caller's behaviour | — |
| F2 | defect | landed | `graphCommands.ts` `applyOnlyPinned` · `FocusBehaviour` · `HoverActivateBehaviour` (`inactiveState`) · `DrawEdgeBehaviour` | each dimmer writes as its own owner (`'only-pinned'`, the behaviour's id) | the §2.1 clobber is gone | Medium: a dim that used to vanish now stays, which is the point, but stories may look different | F1 |
| F3 | defect | landed | `GraphStore`: `setFilterHidden(ids)` · `isNodeVisible` · `isEdgeVisible` | a derived hidden input like collapse and type: replaced whole, never serialised, emits `node:visibility` for the flips, not counted by `hiddenNodes()` | hide without touching anyone's own hides | Medium: visibility is read by layouts, picking, minimap | — |
| F4 | defect | landed | new `packages/graph/src/filter/` (`types.ts`, `compile.ts`, `evaluate.ts`) · `GraphLayerOptions.filter` | `GraphFilter` / `FilterRule` / `FilterOp` types; pure `compileFilter` → predicate; TSDoc | the rule language, testable without a canvas | Low | — |
| F5 | defect | landed | `pkg:@invana/graph` `GraphLayer` (`setOptions`, a frame-coalesced projector on `data:changed`, `filterResult`) | project the option: dim via owner `filter` (nodes + edges with a non-matching end) or `setFilterHidden`; diff-write; switching mode clears the other | the board dims or hides by rule | **Not low**: how nodes look on any board with a filter | F1, F3, F4 |
| F6 | defect | landed | `file:packages/graph/src/canvas/graphCommands.ts` · `GraphCanvas` invalidate bridge | `graph.filter` · `graph.filterMode` · `graph.filterCount` · `graph.filterClear` | toolbars, rail badge, status line | Low | F5 |
| F7 | defect | landed | `packages/graph/src/filter/fields.ts` | `filterFields(store)`: per type, keys · kind · ≤20 distinct values | the rule picker's choices | Low | — |
| F8 | defect | landed | new `packages/canvas-ui/src/view-panels/filter/FilterViewPanel.tsx` | the board's panel, kit chrome only (rule 13); `fields` prop override; commits on select / Enter / blur | the Filter panel exists | Medium: new public component | F6, F7 |
| F9 | defect | landed | `file:packages/canvas-ui/src/registry/panelCatalog.tsx` | catalog `filter` → `FilterViewPanel` | `{ component: 'filter' }` means rules | Medium: `story:canvas-ui/apps/Showcase/Visualiser` changes what its Filter shows | F8 |
| F10 | defect | landed | `file:packages/canvas-ui/src/apps/explorer/defaultExplorerPanels.tsx` · `ExplorerApp.tsx#L17` doc | `filter` after `legend`, `count: 'graph.filterCount'` | Explorer's rail matches the plan | Medium: every Explorer story gains a rail icon | F9 |
| F11 | defect | landed | `view-panels/canvas-filters/` → `view-panels/hidden/HiddenViewPanel.tsx`; catalog key `hidden`; `useSidePanels.ts#L67` doc; `story:…/AppLayoutV2`; its story file | rename, no alias (D8) | the name says what it lists | Medium: public rename | F9 |
| F12 | dressing | landed | stories under `apps/storybook/stories/canvas-ui/view-panels/FilterViewPanel/`: `Empty`, `DimByRule`, `HideByRule`, `TwoTypes` (the board's two rules), `NoMatch`, `WithLegendTypeHidden`, `WithOnlyPinned`; `ExplorerApp/Filter` | one story per state (rule 11) | Low | F5–F10 |
| F13 | dressing | landed | TSDoc · `doc:docs/graph-canvas-apps-plan.md` §4 (Filter row: landed; `tree-filter` kept) · 11-29 history line | docs say what the code does | Low | F1–F11 |
| F14 | dressing | landed | `api/*.surface.txt` | regenerate | `pnpm check-api-surface` passes | Low | F4–F11 |

## 5. Blast radius

| ID | Dependency | Why it matters | Risk if it moves |
|---|---|---|---|
| U1 | `sym:GraphStore` runtime-state compartment | F1 changes its storage under every state read the renderer makes | medium: V1, V7 |
| U2 | `view.definition.layers[id]` reconcile → `GraphLayer.setOptions` | carries `filter` the way it carries `hiddenTypes`; undo replays it | low: V3 |
| U3 | `exportCanvasState` / import | the filter rides the layer slice | low: V3 |
| U4 | `isNodeVisible` readers: layouts, picking, `MiniMapLayer`, `useLegendTally` | filter-hidden nodes leave layouts and picking like type-hidden ones | medium: V6 |

| ID | Consumer | Kind | Impact | Action required |
|---|---|---|---|---|
| W1 | 17 runtime-state writers (`ClickSelect`, `Lasso`, `Brush`, `Hover`, `Focus`, `DrawEdge`, `CollapseExpand`, `ZoomState`, `Tracking`, `UnsavedChanges`, `ContextMenu`, `AreaQueryBehaviour` in `pkg:@invana/graph-layer-maplibre`, `canvas-ui/src/expand/controller.ts`, `GraphLayer`, graph commands) | code | none with the default owner | F2 for the four dimmers only |
| W2 | `story:canvas-ui/apps/Showcase/Visualiser` (`component: 'filter'`) | story | shows rules, not the hidden list | F9; add `hidden` beside it if wanted |
| W3 | `story:canvas-ui/apps/AppLayoutV2`, `CanvasFiltersViewPanel.stories.tsx`, `useSidePanels` TSDoc | story / doc | renamed import | F11 |
| W4 | Every `ExplorerApp` story | story | one more rail icon | F10 |
| W5 | Stories that dim (`graph/Behaviours/Focus*`, `HoverActivate*` with `inactiveState`, `ExplorerApp/Pinned/*`) | story | dims that used to vanish under another dimmer now hold | V7 |
| W6 | Published `@invana/graph` · `@invana/canvas-ui` | API | additive (`filter`, commands, `FilterViewPanel`, `filterFields`) + one rename (`CanvasFiltersViewPanel` → `HiddenViewPanel`) | release notes |
| W7 | Studio (`invana`) | host | none today; it can pass `fields` from its model later | — |
| W8 | `sym:TreeFilterPanel`, `sym:LegendViewPanel`, `HiddenStatus` chip | code | unchanged | — |

## 6. Verification

| ID | Status | Check | Target | Expected | Covers |
|---|---|---|---|---|---|
| V1 | pass | vitest `pkg:@invana/graph` store: two owners add `dimmed`, one removes → still dimmed; T1 | F1 | owner-keyed; T1 fails before, passes after | F1, F2 |
| V2 | pass | vitest `filter/`: each op on number / string / missing / mixed; type scope; `all` vs `any`; unscoped type passes | rule language | table of cases | F4 |
| V3 | pass | vitest `graphCommands`: `graph.filter` → one undo step; undo restores; export → import keeps the filter; `graph.filterCount` = `"4 of 10"` on a 10-node fixture | commands | as stated | F5, F6 |
| V4 | pass | vitest: dim mode with *Only pinned* on, then clear the filter → *Only pinned*'s dims stay; hide mode then `graph.showAll` → filter-hidden stay hidden, hand-hidden return | composition | no clobber either way | F2, F3, F5 |
| V5 | pass | vitest `filterFields` on a fixture cut from `dataset:airports` (air-routes) | discovery | keys per type, kinds, ≤20 values | F7 |
| V6 | pass | vitest: hide mode → layout node list and picking exclude filter-hidden; edges to them hidden | visibility | as type-hidden | F3, F5 |
| V7 | pass | Storybook dark, 1920×1080: F12 stories; Focus and HoverActivate `inactiveState` stories | look | board's panel; dims hold; **control**: a board with no filter looks pixel-identical | F2, F5, F8–F12 |
| V8 | pass | Storybook: `ExplorerApp` rail order Legend · Filter …; badge shows matches; Legend type hide changes "of N" | rail | as stated | F10 |
| V9 | pass | perf: 100k-node synthetic, 3 rules, one pass | evaluate + diff-write | < 16 ms evaluate; one flush. **Measured** (warm, 3 rules incl. `contains`): evaluate 11–14 ms; whole pass (evaluate + id sets + diff-write) 25–33 ms; first apply 65 ms (writes ~50k dims) | F5 |
| V10 | pass | `pnpm build` · `check-types` · `lint` (boundaries, API surface, type icons) · `check-release-deps` · vitest per touched package | repo | all pass | F1–F14 |

## 7. Decisions

| ID | Question | Options | Recommendation | Status |
|---|---|---|---|---|
| D1 | Where the rules live | a `GraphLayer` option in `view.definition.layers[id]` · a new `definition.filter` key in `pkg:@invana/canvas-core` · `interaction` (per person) | **layer option**: same half as `definition.pinned` (saved, shared, undoable), but rules name graph fields, so they belong to the graph layer like `hiddenTypes`, not to the domain-free core | accepted |
| D2 | How rules combine | per type: all (or any, `match`) of that type's rules; unnamed types pass · all rules on every node · unnamed types fail | **per type, unnamed pass**: the board's two rules name two types; AND across types matches nothing; the Legend is the tool for dropping whole types | accepted |
| D3 | Operators | `= ≠ > ≥ < ≤ contains in` · plus `exists` · plus `between` | the eight; a missing field matches no operator, `≠` included | accepted |
| D4 | Value typing | stored as typed JSON (`string` · `number` · `boolean` · array for `in`) · always a string | **typed**: numeric ops compare `Number()` both sides (NaN ⇒ no match); `=` `≠` `in` compare as strings; `contains` case-insensitive | accepted |
| D5 | Dim mechanism | owner-keyed `dimmed` (F1) · a new state `filtered` styled like `dimmed` · the shared bit with tracking (as `onlyPinned`) | **owner-keyed `dimmed`**: tracking cannot prevent the §2.1 clobber; a new name splits the look a host styles; owners also fix *Only pinned* | accepted |
| D6 | Hide mechanism | a derived `setFilterHidden` set · the explicit hidden flag · `hiddenTypes`-like option | **derived set**: *Show all*, the hidden chip and hand hides stay a person's own | accepted |
| D7 | Behaviour, or option + commands + panel | a `FilterBehaviour` (rule 12 ⇒ an editor) · layer option + commands + panel | **option + commands + panel**: nothing is a gesture; an option on an existing layer, whose editor is the panel itself | accepted |
| D8 | `CanvasFiltersViewPanel` | rename to `HiddenViewPanel`, catalog key `hidden` · delete · keep under `filter` | **rename**: per-element focus / show / drop has no other home (a hidden node cannot be right-clicked); no alias | accepted |
| D9 | `TreeFilterPanel` | keep separate · fold into Filter | **keep**: host membership trees with bridges are a different ability; the plan's "replaces `tree-filter`" is amended (F13) | accepted |
| D10 | Edges in dim mode | dim when either end does not match · when both don't · never | **either end**: the matching subgraph reads alone | accepted |
| D11 | The count's "of N" | nodes visible apart from the filter · all nodes in the data | **visible apart from the filter**: agrees with the Legend's ticks and hand hides | accepted |
| D12 | Pinned nodes | filtered like any · exempt | **filtered like any**: predictable; *Only pinned* is the pin lens | accepted |
| D13 | Explorer's rail | add Filter after Legend, count = matches · not in the default rail | **add it**, as the plan's §5 says | accepted |
| D14 | Field discovery | scan per type, host `fields` override · host-only · scan only | **scan + override**: scan runs while the panel is mounted, frame-coalesced on `data:changed`; ≤20 distinct values per key | accepted |
| D15 | Rules on edges | nodes only now · nodes and edges | **nodes only**: the board draws node rules; edges follow their ends (D10) | accepted |
| D16 | A per-rule on/off switch | yes · no | **no**: the board doesn't draw it; × and undo cover it | accepted |

## 8. History

| Date | Event | Status | Note |
|---|---|---|---|
| 2026-12-21 | opened from board `ctp4` (*Partly built*): Legend built, Filter not | proposed | branch `feat/filter-rules` off `main` @ `96a65842`; §2.1 clobber found while reading `applyOnlyPinned` |
| 2026-12-21 | approved whole: F1–F14, D1–D16 as recommended | accepted | |
| 2026-12-21 | F1–F14 built; V1–V10 pass | implemented | graph vitest 64 files / 571 tests (`tests/filter/*` 27, `tests/canvas/filter.test.ts` 16), graph-layer-maplibre 119, canvas-store 124, canvas-core 188; `pnpm build` · `check-types` · `lint` (boundaries, API surface, type icons; no new warnings) · `check-release-deps` pass. Storybook dark 1920×1080, `FilterViewPanel/*` + `ExplorerApp/Filter`: TwoTypes "4 of 10 match · the others dimmed" (MAN SNN ORK GB FR NL dimmed); HideByRule hides MAN SNN ORK, `hiddenNodes()` empty; WithLegendTypeHidden "3 of 6"; WithOnlyPinned: *Clear* leaves *Only pinned*'s 8 dims; Hide → Dim → × → undo restores two rules in Dim; Empty: *Add rule* → `airport.routes` → `40` ⏎ saves one undoable rule; Explorer rail: Filter second, title "4 of 10"; control `LegendViewPanel`: 0 dimmed; no page errors |

**What the build taught (2026-12-21)**

| ID | Learned | Where it landed |
|---|---|---|
| L1 | The history merges consecutive undoable edits **of the same action** within 600 ms (`EDIT_MERGE_MS`, `file:packages/canvas/src/engine/Canvas.ts#L214`), so a single `edit:filter` folded *Hide*, *Dim* and a rule removal into one step. The writes are named per kind: `edit:filter:rules` · `edit:filter:mode` · `edit:filter:clear` | `file:packages/graph/src/canvas/graphCommands.ts` (`writeFilter`); regression test in `tests/canvas/filter.test.ts` |
| L2 | `GraphStore.nodes()` builds a `GraphNode` copy per id (11–20 ms over 100k before any rule runs). The pass uses two new copy-free reads, `forEachNodeRecord` and `forEachEdgeEnds`, and puts a held dim back only on elements shown again (hiding drops runtime states), not on every pass | `file:packages/graph/src/store/GraphStore.ts` · `GraphLayer.applyFilter` |
| L3 | A view panel in a `right` region renders with `canvas: null` first, and `useCommandStates` throws on `null` outside a `<Canvas>`. `FilterViewPanel` guards in an outer component and mounts its hooks in an inner body. `PinnedViewPanel` has the same latent flaw (it only ever ran inside the rail); not fixed here, the `WithOnlyPinned` story mounts it once the canvas exists | `file:packages/canvas-ui/src/view-panels/filter/FilterViewPanel.tsx` |
| L4 | The rail draws an unknown icon name as a clipped text label: `filter` had to be registered in the toolbar icon map | `file:packages/canvas-ui/src/toolbar/icons.ts` |
| L5 | `api/*.surface.txt` pins only canvas-core, canvas-store and canvas; the graph and canvas-ui additions need no snapshot, so F14 regenerates nothing (as in the pinning RFC's L5) | — |
| L6 | The operators are ASCII in the JSON (`!=` `>=` `<=`), drawn as `≠ ≥ ≤`; §2 step 2 wrote the glyphs | `file:packages/graph/src/filter/types.ts` (`FilterOp`) |
| L7 | `DrawEdgeBehaviour` skipped marking a node that already wore its dim state, so it kept no claim and a dim could vanish mid-draw when the other writer let go. With owners the guard is unneeded and was removed | `file:packages/graph/src/behaviours/DrawEdgeBehaviour.ts` (`mark`) |
| L8 | The tracked TypeDoc pages under `apps/docs/api/` were last regenerated 2026-10-05 (they still name `pinOnRelease`); left as they are, regenerated with the docs build | — |
| 2026-12-21 | squash-merged to `main` with every check passing | landed | F1–F14 landed |
