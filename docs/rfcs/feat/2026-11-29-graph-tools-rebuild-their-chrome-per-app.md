---
id: feat-2026-11-29-graph-tools-rebuild-their-chrome-per-app
type: feat
title: Graph tools are standard apps over one shell, customised by one JSON item shape
status: accepted
opened: 2026-11-29
decided: 2026-11-29
landed: null
packages: [pkg:@invana/canvas-core, pkg:@invana/canvas, pkg:@invana/graph, pkg:@invana/canvas-react, pkg:@invana/canvas-ui, pkg:@invana/canvas-designer]
design_of_record: doc:docs/graph-canvas-apps-plan.md
relations:
  - { predicate: relates-to, object: rfc:feat-2026-09-27-no-floating-controls-inside-the-canvas }
  - { predicate: relates-to, object: rfc:feat-2026-09-28-the-modeller-tool-lives-outside-the-canvas }
  - { predicate: relates-to, object: rfc:feat-2026-10-20-the-board-shows-every-tool-at-once }
---

# Graph tools are standard apps over one shell

| | |
|---|---|
| **Motivation** | Each tool (`sym:GraphBoard`, `sym:SchemaBoard`, `sym:LayeredDagBoard`, the `canvas-demos/tools/*` stories) builds its own chrome; a host cannot hide, disable, add or move one control without copying a whole list or a function |
| **Design** | `doc:docs/graph-canvas-apps-plan.md` — one shell (`sym:GraphCanvasApp`: `framed` · `floating` · `custom`), standard `*App` components that are only JSON defaults, one item shape for toolbars, rails and menus merged by `key`, a catalog every app picks from |
| **Breaking** | Yes, on purpose: `GraphBoard`, `SchemaBoard`, `LayeredDagBoard`, `BoardMenuExtras`, `BoardPanelSpec.render`, `GraphNode.pinned` are replaced, not aliased |
| **Row status** | proposed 0 · accepted 16 · implemented 2 · landed 0 · deferred 0 · rejected 0 |
| **Open decisions** | none — D2–D8 accepted with the recommendations |

## 1. Motivation

| ID | Observation | Where | Evidence |
|---|---|---|---|
| M1 | Two shells for the same job: the floating board is not built on the app shell | `file:packages/canvas-ui/src/board/GraphBoard.tsx` (685 lines) vs `file:packages/canvas-ui/src/apps/GraphCanvasApp.tsx` | `GraphBoard` mounts `GraphCanvasRoot` and its own `ControlPanels` |
| M2 | A host cannot change one default toolbar item | `file:packages/canvas/src/engine/CanvasConfig.ts#L147-L158` | `deepMerge` replaces arrays whole; to drop one item the host copies `items` |
| M3 | Items cannot be disabled with a reason, hidden by a value, or be a link | `file:packages/canvas-core/src/state/view/controlPanels.ts` | `ControlItemBase` holds only `key` and `modes`; no `link` type |
| M4 | Rail panels cannot be set from JSON | `file:packages/canvas-ui/src/board/BoardPanels.tsx#L10-L34` | `BoardPanelSpec.render` is a function; `GraphBoard.panels` is `(defaults) => specs` |
| M5 | Menus are append-only closures | `file:packages/canvas-ui/src/board/boardMenus.ts#L75-L78` | `withExtra` appends after a separator; no hide, no reorder, `onClick` closures |
| M6 | A canvas in a small board panel shows the full floating chrome | `file:packages/canvas-ui/src/boards/panels/CanvasPanel.tsx` | `CanvasPanel` renders the whole `GraphBoard` |
| M7 | The same ability exists as several components | `file:packages/canvas-ui/src/view-panels/` · `editor-panels/` | `element`+`selection`+`hover-preview-card`; `styling`+`node-styling`+`node-style`+`node-structure`; `legend`+`graph-types`+`tree-filter`+`canvas-filters`; `history`+`changes` |
| M8 | Stories re-implement chrome | `story:canvas-demos/tools/GraphModeller`, about 22 inline theme toggles, about 18 pasted header/footer recipes | 465-line story, ~300 lines bespoke |
| M9 | "Pinned" means a position lock today, so a pinned *set* of nodes has no name | `file:packages/graph/src/store/types.ts#L64` | `GraphNode.pinned` is read by `D3ForceLayout` as `fx/fy` |

### Ruled out

| ID | Hypothesis | Verdict | Evidence |
|---|---|---|---|
| X1 | Keep the tools as story arrangements of one app (the old plan) | Rejected | The arrangements drifted into `GraphBoard` / `SchemaBoard`; hosts need importable components |
| X2 | Subclass a base app per tool | Rejected | A second code path per tool; identity would not be JSON |
| X3 | Rewrite the control-panel spec | Rejected | `sym:ControlPanelSpec` already has position, placement, orientation, surface, collapsible, modes; the gaps are additive |

## 2. Design

| Step | Mechanism | Evidence | Consequence |
|---|---|---|---|
| 1 | One item shape gains `hidden` · `when` · `hiddenWhen` · `disabled` · `disabledReason` · `disabledWhen` · `shortcut` · `density` · `before` · `after`, and the `link` and `panel` types | M3 | Every control is customisable by JSON |
| 2 | Items merge by `key`, not by array replacement | M2 | One item changes without copying the list |
| 3 | `GraphCanvasApp` takes `layout` and a `regions` JSON, adds a `left-section`, and draws the rail and its panels | M1 | The floating board is the shell's `floating` layout |
| 4 | Panels, commands and icons come from registries; `component` + `options` replace `render` | M4 | Panels are JSON; code is registered once by name |
| 5 | Menus are item lists merged by key | M5 | Hide, reorder, add, from JSON |
| 6 | `defineCanvasApp(defaults)` makes each standard app; the old boards become apps | M1, M8 | One code path; tools are imports |
| 7 | `CanvasPanel` renders the named app at a density (`quiet` · `hover` · `on` · `full`) | M6 | Small board panels show the graph, not the chrome |
| 8 | The catalog merges duplicates; new element states and Pinned are added | M7, M9 | Each ability exists once |

## 3. Prior art

| Doc | Relation | Status | What survives |
|---|---|---|---|
| `doc:docs/graph-canvas-apps-plan.md` | design of record | rewritten 2026-11-29 | Shell-owned layout, fill-parent sizing, scoped theme, widget risks |
| `rfc:feat-2026-09-27-no-floating-controls-inside-the-canvas` | relates-to | landed | `ControlPanelSpec` as pure JSON in the view; the command registry; placements |
| `rfc:feat-2026-09-28-the-modeller-tool-lives-outside-the-canvas` | relates-to | accepted | Tool state in `view.interaction`; behaviours gate on `modes` — `ModellerApp` builds on it |
| `rfc:feat-2026-10-20-the-board-shows-every-tool-at-once` | relates-to | accepted | The board's tools and panels — become `ExplorerApp`'s defaults |

## 4. The change

| ID | Kind | Status | File/target | Change | Effect | Risk | Depends on |
|---|---|---|---|---|---|---|---|
| F1 | defect | implemented | `file:packages/canvas-core/src/state/view/controlPanels.ts` · `file:api/canvas-core.surface.txt` | Item fields of step 1; `link` and `panel` item types; region `align` · `display` · `size` · `rail` | Items can be hidden, disabled with a reason, linked, gated by a value | Medium: public type surface, saved view state | — |
| F2 | defect | accepted | `pkg:@invana/canvas-core` (new `mergeItems`) · `sym:deepMerge` callers for control panels | Merge by `key` with `before`/`after`; `hidden` removes | One item changes without copying a list | Medium: changes how saved `controlPanels` combine with defaults | F1 |
| F3 | defect | accepted | `file:packages/canvas-ui/src/control-panels/` | Draw disabled (muted, tooltip, `aria-disabled`), link (external mark), panel (pressed while open), any region vertical, `align` / `display` / `size` | The states are visible | Medium: every toolbar's look | F1 |
| F4 | defect | accepted | `file:packages/canvas-ui/src/apps/GraphCanvasApp.tsx` | `layout` (`framed` · `floating` · `custom`), `regions` JSON, `left-section`, the rail with one open panel, props `overrides` · `commands` · `panels` · `icons` | One shell for every tool | High: the shell's whole surface | F1–F3, F5 |
| F5 | defect | accepted | `pkg:@invana/canvas-ui` (registries) · `file:packages/canvas-ui/src/board/BoardPanels.tsx` | Panel, command and icon registries; `BoardPanelSpec.render` → `component` + `options` | Panels are JSON | Medium | F1 |
| F6 | defect | accepted | `file:packages/canvas-ui/src/board/boardMenus.ts` · `file:packages/canvas-ui/src/menus/BoardContextMenus.tsx` | Menus become item lists merged by key; `BoardMenuExtras` removed | Hide, reorder, add menu items | Medium | F2, F5 |
| F7 | defect | accepted | `pkg:@invana/canvas-ui` (`defineCanvasApp`) | Defaults + `<GraphCanvasApp>`; `extends` one level | Apps are JSON | Low | F4 |
| F8 | defect | accepted | `file:packages/canvas-ui/src/board/GraphBoard.tsx` → `ExplorerApp` | `GraphBoard`'s behaviour moves into the shell and catalog, one behaviour per commit; `ExplorerApp` is defaults; `GraphBoard` export removed | One code path for Explore | **High**: Studio Explore, 32 story files | F4–F7 |
| F9 | defect | accepted | `file:packages/canvas-ui/src/boards/panels/CanvasPanel.tsx` · `sym:CanvasPanelOptions` | `app` option; densities `quiet` · `hover` · `on` · `full` (Maximise); narrow panels stay quiet | Board canvases show the graph first | Medium: every Studio board | F8 |
| F10 | defect | accepted | `file:packages/graph/src/store/types.ts#L64` and the 37 files that read it · new pinned set in the view · Pinned panel · `camera.fitPinned` (⇧2) | `GraphNode.pinned` → `locked`; a pinned set with a pin state, panel and *Show all pinned* | Pinned nodes are a first-class set | **High**: serialised data, `D3ForceLayout`, the log types | F5 |
| F11 | defect | accepted | `file:packages/canvas-ui/src/board/schema/` → `ModellerApp` · `file:packages/canvas-ui/src/board/dag/` → `VisualiserApp` (Flow) | `SchemaBoard` and `LayeredDagBoard` exports removed | One code path for Model | High: Studio's three Model pages, 12 + 11 story files | F7, F8 |
| F12 | defect | accepted | `VisualiserApp` · `DesignerApp` (`pkg:@invana/canvas-designer`) | The two remaining standard apps of the first release | Visualiser and template designer as imports | Low | F7 |
| F13 | defect | accepted | `pkg:@invana/graph` | Element states: proposed · staged · added · pinned · hidden · masked · drift · refused | One state vocabulary | Medium: how nodes look | — |
| F14 | defect | accepted | `file:packages/canvas-ui/src/view-panels/` · `editor-panels/` | Element card (3 sizes); Styling; Template editor; Legend; Filter; Changes (with session undo) | Each ability once | High: many panels and their stories | F5 |
| F15 | dressing | accepted | `apps/storybook/stories/` | `canvas-ui/shell/*`, `canvas-ui/apps/*`; demos become `<XApp data overrides/>`; `canvas-demos/tools/*` deleted; inline theme toggles removed; `Conncepts` → `concepts` | Stories teach the apps | Medium: story titles change | F7–F12 |
| F16 | defect | accepted | `DiagramApp` · `WhiteboardApp` (+ pen behaviour into `pkg:@invana/graph`) | The last two standard apps | — | Low | F7 |
| F17 | defect | accepted | every new component, behaviour and state | One story per state, per rule 11 | — | Low | each row |
| F18 | defect | implemented | `file:packages/canvas-ui/src/editor-panels/control-panels/` (`types.ts` · `mapping.ts` · `fields.ts`) | The control-panels editor edits `link` and `panel` items, the shared item fields (step 1) and the region `align` · `display` · `size` · `rail`; a toggle keeps its `badge` | Editing a panel no longer turns a new item into a divider or drops its fields | Low: one editor | F1 |

## 5. Blast radius

### Upstream

| ID | Dependency | Why it matters | Risk if it moves |
|---|---|---|---|
| U1 | `sym:CommandRegistry` | Items run commands by name | Low: unchanged |
| U2 | `pkg:@invana/boards` (design kit) | `CanvasPanel` sits in its `Board` | Low: the panel contract is unchanged |
| U3 | `sym:D3ForceLayout` | Reads `GraphNode.pinned` as `fx/fy` | Must read `locked` after F10 |

### Downstream

| ID | Consumer | Kind | Impact | Action required |
|---|---|---|---|---|
| W1 | Studio Explore (`invana` repo, `@invana/canvas-ui/boards`) | runtime | `canvas` panels render `ExplorerApp` at `quiet` | Playwright pass on Explore after F8, F9 |
| W2 | Studio Model pages: `ModelPage`, `GlobalModelPage`, `WorldPage` | runtime + import | `SchemaBoard` import removed | Move to `ModellerApp` in the same release (F11) |
| W3 | Studio e2e (board locators: `Mode · X` button, menus by text) | test | Labels and menus change | Update the specs with F8 / F9 |
| W4 | Saved view state (`definition.controlPanels`) | serialised | Merge rule changes (F2) | Not in production; no migration |
| W5 | Saved graph data with `pinned: true` | serialised | Renamed to `locked` (F10) | Demo datasets regenerated; no migration |
| W6 | `file:api/canvas-core.surface.txt` (and `canvas.surface.txt` if re-exported) | API snapshot | Surface grows | Regenerate in the same change |
| W7 | Stories: `GraphBoard` 32 files · `SchemaBoard` 12 · `LayeredDagBoard` 11 · `canvas-demos/tools` 7 · case studies 43 | stories | Imports and titles change | F15 |
| W8 | `pkg:@invana/canvas-designer` | import | `DesignerApp` lives here | F12 |
| W9 | `apps/docs` concept pages naming `GraphBoard` | docs | Names change | Rename in F15 |
| W10 | `sym:ControlPanelsEditorPanel` | editor | Its round-trip drops item kinds and fields it does not know | F18 |

## 6. Verification

| ID | Status | Check | Target | Expected | Covers |
|---|---|---|---|---|---|
| V1 | pass | `pnpm check-types` | repo | Green | all |
| V2 | pass | `pnpm lint` (incl. `check-api-surface`, `check-boundaries`) | repo | Green, snapshots regenerated in the same change | F1, F2, F5 |
| V3 | pending | Unit tests for `mergeItems` | `pkg:@invana/canvas-core` | Override, hide, add with `before`/`after`, unknown key, string entry | F2 |
| V4 | pending | Stories per state | `story:canvas-ui/controls/*` | normal · active · disabled (tooltip) · badge · link · hidden; horizontal and vertical | F1, F3 |
| V5 | pending | Stories per layout | `story:canvas-ui/shell/GraphCanvasApp/*` | Framed, Floating, Floating + footer, host footer, custom regions | F4 |
| V6 | pending | Stories per app | `story:canvas-ui/apps/*` | Default, Framed, Floating, Customised, On a board (each density) | F7–F12 |
| V7 | pass | `pnpm --filter @canvas/storybook build` | storybook | Builds | F15 |
| V8 | pending | **Control:** Studio Explore board with Expand, Hide, Undo and the story | `invana` Playwright | Works as today | F8, F9 |
| V9 | pending | Studio Model, Global model, World pages | `invana` Playwright | Edit, connect, stitch, publish as today | F11 |
| V10 | pending | `D3ForceLayout` keeps a locked node fixed | `story:graph/Behaviours/DragNode` | No drift | F10 |
| V11 | pending | *Show all pinned* fits the camera | `story:canvas-ui/panels/Pinned` | All pinned in view | F10 |
| V12 | pass | Editor stories round-trip the new kinds and fields | `story:canvas-ui/editors/ControlPanelsEditorPanel/RailPanelAndLinkItems` · `story:canvas-ui/editors/ControlPanelsEditorPanel/ItemStates` | Apply writes back what was loaded | F18 |

## 7. Decisions

| ID | Question | Options | Recommendation | Status |
|---|---|---|---|---|
| D1 | Branch | `feat/canvas-apps` · other | `feat/canvas-apps` off `main` | accepted |
| D2 | Name of the position lock | keep `pinned` · `locked` | `locked`, so "pinned" means the set | accepted |
| D3 | Where the pinned set lives | view state · graph data | View state (`view.pinned`), saved with the board's view | accepted |
| D4 | `history` panel | merge into Changes · keep | Merge: one panel, two sources | accepted |
| D5 | First landing | F1–F17 at once · F1–F11 + F13 first | F1–F11, F13, F15, F17 first; F12, F14 next; F16 after | accepted |
| D6 | `GraphBoard`'s internals | move now (F8) · keep and wrap | Move now, one behaviour per commit, each with its story | accepted |
| D7 | The control-panels editor and the new item shape | full support · carry through · defer | Full support (F18): rule 12, the editor exposes the state | accepted |
| D8 | `key` required on every item | required · optional | Optional: keyless items (dividers) merge by type and index in F2 | accepted |

## 8. History

| Date | Event | Status | Note |
|---|---|---|---|
| 2026-11-29 | Opened | proposed | Design agreed on the *Canvas tools* design page (CT-0 … CT-S1); breaking changes approved by the maintainer |
| 2026-11-29 | Approved whole by the maintainer | accepted | F1–F17 and D2–D6 accepted as recommended |
| 2026-11-29 | F1, F18 implemented | accepted | Item fields, `link` · `panel` items, region `align` · `display` · `size` · `rail`, surface snapshots regenerated; the editor edits them; V1, V2, V7 re-run at every row |
