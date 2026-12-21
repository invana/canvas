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
| **Breaking** | Yes, on purpose: `GraphBoard`, `SchemaBoard`, `LayeredDagBoard`, `BoardMenuExtras`, `BoardPanelSpec.render`, `GraphNode.pinned` are replaced, not aliased; control panels are renamed toolbars (F19) |
| **Row status** | proposed 0 · accepted 0 · implemented 10 · landed 0 · deferred 10 · rejected 0 · superseded 1 |
| **Open decisions** | none — D2–D33 accepted |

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
| M10 | One thing has three names, and "panel" means two things | `file:packages/canvas-ui/src/control-panels/` · `file:packages/canvas-ui/src/toolbars/` · `file:packages/canvas-ui/src/board/BoardPanels.tsx` | A *control panel* is a saved toolbar, `ToolbarItems` draws it, `*Toolbar` components assemble it; a *board panel* is a side card; `board.*` commands name the design kit's Board |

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
| F2 | defect | implemented | `pkg:@invana/canvas-core` (new `mergeItems`) · `sym:deepMerge` callers for toolbars (new `mergeConfig`, D18) · `file:packages/canvas-ui/src/toolbars/controlSpecs.ts` | Merge by `key` with `before`/`after`; `hidden` removes; one item catalog keyed by name, presets become lists of keys (D9, D16, D17) | One item changes without copying a list | Medium: changes how saved `controlPanels` combine with defaults | F1 |
| F3 | defect | implemented | `file:packages/canvas-ui/src/toolbar/` | Draw disabled (muted, tooltip, `aria-disabled`), link (external mark), panel (pressed while open), any region vertical, `align` / `display` / `size` | The states are visible | Medium: every toolbar's look | F1 |
| F4 | defect | implemented | `file:packages/canvas-ui/src/apps/GraphCanvasApp.tsx` · `sym:useSidePanels` · `sym:BoardPanels` | `layout` (`framed` · `floating` · `custom`), `regions` JSON, `left-section`, the rail with one open panel, props `overrides` · `commands` · `panels` · `icons`; one `region` field replaces `placement` + `position`; `app.panel` is the one panel controller for both layouts; the header / footer ReactNode slots stay until F15, the `slot` item stays (D11, D13, D20) | One shell for every tool | High: the shell's whole surface | F1–F3, F5 |
| F5 | defect | implemented | `pkg:@invana/canvas-ui` (registries) · `file:packages/canvas-ui/src/board/BoardPanels.tsx` | Panel, command and icon registries; `BoardPanelSpec` → `PanelSpec` with `component` + `options` in place of `render`; `defaultBoardPanels` → the panel catalog | Panels are JSON | Medium | F1 |
| F6 | defect | implemented | `file:packages/canvas-ui/src/board/boardMenus.ts` · `file:packages/canvas-ui/src/menus/BoardContextMenus.tsx` | Menus become item lists merged by key in `menus/`; `BoardMenuExtras`, `boardMenus.ts` and `BoardContextMenus` removed | Hide, reorder, add menu items | Medium | F2, F5 |
| F7 | defect | superseded | `file:packages/canvas-ui/src/shell/defineCanvasApp.tsx` | Defaults + `<GraphCanvasApp>`; `extends` one level (D29, D30); `apps/` → `shell/`; the four Board names that outlive F15 renamed (D31) | Apps are JSON | Low | F4 |
| F8 | defect | deferred | `file:packages/canvas-ui/src/board/GraphBoard.tsx` → `ExplorerApp` | `GraphBoard`'s behaviour moves into the shell and catalog, one behaviour per commit; `ExplorerApp` is defaults; `GraphBoard` export removed in F15 (D20) | One code path for Explore | **High**: Studio Explore, 32 story files | F4–F7 |
| F9 | defect | deferred | `file:packages/canvas-ui/src/boards/panels/CanvasPanel.tsx` · `sym:CanvasPanelOptions` | `app` option; densities `quiet` · `hover` · `on` · `full` (Maximise); narrow panels stay quiet | Board canvases show the graph first | Medium: every Studio board | F8 |
| F10 | defect | superseded | `file:packages/graph/src/store/types.ts#L64` and the 37 files that read it · new pinned set in the view · Pinned panel · `camera.fitPinned` (⇧2) | `GraphNode.pinned` → `locked`; a pinned set with a pin state, panel and *Show all pinned* | Pinned nodes are a first-class set | **High**: serialised data, `D3ForceLayout`, the log types | F5 |
| F11 | defect | deferred | `file:packages/canvas-ui/src/board/schema/` → `ModellerApp` · `file:packages/canvas-ui/src/board/dag/` → `VisualiserApp` (Flow) | `ModellerApp` and `VisualiserApp` are defaults; `SchemaBoard` and `LayeredDagBoard` exports removed in F15 (D20) | One code path for Model | High: Studio's three Model pages, 12 + 11 story files | F7, F8 |
| F12 | defect | deferred | `VisualiserApp` · `DesignerApp` (`pkg:@invana/canvas-designer`) | The two remaining standard apps of the first release | Visualiser and template designer as imports | Low | F7 |
| F13 | defect | deferred | `pkg:@invana/graph` | Element states: proposed · staged · added · pinned · hidden · masked · drift · refused | One state vocabulary | Medium: how nodes look | — |
| F14 | defect | deferred | `file:packages/canvas-ui/src/view-panels/` · `editor-panels/` | Element card (3 sizes), taking in `NodeDetailView` · `EdgeDetailView` from `toolbars/`; Styling; Template editor; Legend; Filter; Changes (with session undo) | Each ability once | High: many panels and their stories | F5 |
| F15 | dressing | deferred | `apps/storybook/stories/` | `canvas-ui/shell/*`, `canvas-ui/apps/*`; demos become `<XApp data overrides/>`; `canvas-demos/tools/*` deleted; the `*Toolbar` components become presets and are deleted with `toolbars/` (D9, D10); `ThemeToggle`, `THEME_TOOLBAR_ITEMS`, `theme.toggle` and the inline theme toggles removed; `ToolbarControls` unexported; `Conncepts` → `concepts` | Stories teach the apps | Medium: story titles change | F7–F12 |
| F16 | defect | deferred | `DiagramApp` · `WhiteboardApp` (+ pen behaviour into `pkg:@invana/graph`) | The last two standard apps | — | Low | F7 |
| F17 | defect | deferred | every new component, behaviour and state | One story per state, per rule 11 | — | Low | each row |
| F18 | defect | implemented | `file:packages/canvas-ui/src/editor-panels/control-panels/` (`types.ts` · `mapping.ts` · `fields.ts`) | The control-panels editor edits `link` and `panel` items, the shared item fields (step 1) and the region `align` · `display` · `size` · `rail`; a toggle keeps its `badge` | Editing a panel no longer turns a new item into a divider or drops its fields | Low: one editor | F1 |
| F19 | dressing | implemented | `pkg:@invana/canvas-core` · `pkg:@invana/canvas-store` · `pkg:@invana/canvas` · `pkg:@invana/canvas-react` · `pkg:@invana/canvas-ui` · `apps/storybook/stories/` | Rename by §4.1, before F2: one noun per thing; folders moved with `git mv`; no behaviour change | Each name means one thing | Medium: 166 files, the public surface, saved view state | F1 |
| F20 | dressing | implemented | `file:packages/canvas-ui/src/apps/` · `file:packages/canvas-ui/src/annotations/` · `file:packages/canvas-react/src/app/` · `apps/storybook/stories/canvas-ui/apps/` · Studio `model/` · `explore/` | Rename in place, no behaviour change (D32): `GraphBoard` → `ExplorerApp`, `SchemaBoard` → `ModellerApp`, `LayeredDagBoard` → `VisualiserApp` and their types, `BOARD_*` → `EXPLORER_*`, `SCHEMA_BOARD_CONFIG` → `MODELLER_CONFIG`, `DAG_BOARD_CONFIG` → `VISUALISER_CONFIG`, `BoardPanels` / `BoardPanelSpec` / `defaultBoardPanels` → `ExplorerPanels` / `ExplorerPanelSpec` / `defaultExplorerPanels`, `openBoardPanel` → `openAppPanel`, `BoardToolKeys` → `AppToolKeys`; `board/` → `apps/{explorer,modeller,visualiser}/` + `annotations/` + chrome widgets into `toolbar/`; stories into `canvas-ui/apps/{ExplorerApp,ModellerApp,VisualiserApp}/`; `defineCanvasApp` removed | Each app is named for its use | Medium: public names, story ids, Studio's Model pages | F19 |
| F21 | dressing | implemented | `file:packages/canvas-ui/src/apps/panel/` (was `src/boards/`) · subpath `@invana/canvas-ui/app-panels` (was `/boards`) · Studio `explore/` | The canvas side of the kit's dashboard is the apps as panels (D33): `CanvasPanel` → `AppCanvasPanel` with `app: 'explorer' \| 'modeller' \| 'visualiser'`, `CANVAS_PANELS` → `APP_PANELS`, `CanvasBoardProvider` → `AppPanelsProvider`, `useBoardCanvas` → `usePanelApp`, `BoardStory` → `AppStory`, `CanvasPanelKinds` → `AppPanelKinds`; `CanvasBoard` and the `canvas-inspector` · `canvas-layers` · `canvas-table` kinds deleted (the app's rail has them); stories into `canvas-ui/apps/AppPanels/` + `ThreeApps` | One home for every canvas surface | Medium: Studio Explore's imports, saved specs using the deleted kinds (none in Studio) | F20 |

### 4.1 Names (F19)

| Thing | Name | Replaces |
|---|---|---|
| A clickable thing, pure JSON | **item**: `ToolbarItemSpec`, `Toolbar{Command,Toggle,Choice,Link,Panel,Widget,Divider,Text,Slot}ItemSpec`, `ToolbarItemBase`, `ToolbarChoiceOption` | `ControlItemSpec`, `Control*ItemSpec`, `ControlItemBase`, `ControlChoiceOption` |
| A placed list of items | **toolbar**: `ToolbarSpec` (`kind: 'toolbar'`), `Toolbar{Anchor,Insets,Region}` (F4: `region` replaces `placement` + `position`), saved in `view.definition.toolbars`, `actions.toolbars` | `ControlPanelSpec` (`kind: 'control-panel'`), `ControlPanel*`, `definition.controlPanels` |
| Declaring and drawing toolbars | `<Toolbar>` · `useToolbars` · `useToolbarSlot` (canvas-react); `<Toolbars>` · `<RegionToolbars>` · `<HeaderToolbars>` · `<ToolbarItems>` · `useToolbarItems` · `defineToolbarItems` · `*_TOOLBAR_ITEMS` · `ToolbarWidget` · `DEFAULT_TOOLBAR_ICONS` · `DEFAULT_TOOLBAR_WIDGETS` (canvas-ui) | `<ControlPanel>` · `useControlPanels` · `useControlPanelSlot`; `<ControlPanels>` · `<RegionControlPanels>` · `<HeaderControlPanels>` · `<ControlItems>` · `useControlItems` · `defineControlItems` · `*_CONTROL_ITEMS` · `ControlWidget` · `DEFAULT_CONTROL_*` |
| The closure form React draws | `ToolbarControl`, `ToolbarControls`, `Toolbar{Button,Toggle,Select,Divider,Custom}Control` — unexported in F15 | `ToolbarItem`, `ToolbarItems`, `Toolbar*Item` |
| The toolbar editor | `ToolbarsEditorPanel`, `ToolbarsEditor` | `ControlPanelsEditorPanel`, `ControlPanelsEditor` |
| A side card with content | **panel** | unchanged until F5 (`BoardPanelSpec` → `PanelSpec`) |
| The app's modes and open panel | `app.mode` · `app.panel` · `app.layoutPresets`; `AppModes` · `AppModePicker` · `useAppMode` · `inAppMode` | `board.mode` · `board.panel` · `board.layoutPresets`; `BoardModes` · `BoardModePicker` · `useBoardMode` · `inBoardMode` |
| Folders | `canvas-ui/src/toolbar/` · `canvas-react/src/toolbar/` · `canvas-ui/src/editor-panels/toolbars/` · `story:canvas-react/Toolbar/*` | `control-panels/` (×2) · `editor-panels/control-panels/` · `story:canvas-react/ControlPanel/*` |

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
| W11 | Every import of the §4.1 names (`apps/storybook/stories/`, 65 files) and saved views with `controlPanels` | import + serialised | Renamed; not in production, no migration | F19 |

## 6. Verification

| ID | Status | Check | Target | Expected | Covers |
|---|---|---|---|---|---|
| V1 | pass | `pnpm check-types` | repo | Green | all |
| V2 | pass | `pnpm lint` (incl. `check-api-surface`, `check-boundaries`) | repo | Green, snapshots regenerated in the same change | F1, F2, F5 |
| V3 | pass | Unit tests for `mergeItems` | `pkg:@invana/canvas-core` | Override, hide, add with `before`/`after`, unknown key, string entry, keyless divider | F2 |
| V4 | pass | Stories per state | `story:canvas-ui/apps/GraphCanvasApp/ToolbarStates/*` (D22) | normal · active · disabled (tooltip) · badge · link · hidden; horizontal and vertical | F1, F3 |
| V5 | pass | Stories per layout | `story:canvas-ui/shell/GraphCanvasApp/*` | Framed, Floating, Floating + footer, host footer, custom regions | F4 |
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
| D8 | `key` required on every item | required · optional | Optional: a keyless item matches the keyless item of the same type at the same index among them; unmatched, it is added at `before`/`after`, else the end | accepted |
| D9 | The `*Toolbar` components (boolean props + `extraItems`) and `controlSpecs.ts` | keep · presets | Presets of catalog keys; the components are deleted with `toolbars/` in F15, the catalog lands in F2 | accepted |
| D10 | The closure item form (`ToolbarItem`) | public · internal | Internal: renamed `ToolbarControl` in F19, unexported in F15; hosts register code by name | accepted |
| D11 | `GraphCanvasApp`'s header / footer ReactNode slots | keep · remove | Remove in F15 (D20); the `slot` item carries non-JSON content | accepted |
| D12 | Names for control panels | keep · toolbar · region | Toolbar, by §4.1: "panel" then means only a side card | accepted |
| D13 | `board.*` commands and hooks | keep · `app.*` | `app.*`: "board" is the design kit's dashboard; `app.panel` keeps `board.panel`'s contract (`run({ value })` toggles, `value` is the open id) and becomes the one panel controller in F4 | accepted |
| D14 | The saved discriminator | keep · `kind: 'toolbar'` | `'toolbar'`; no migration | accepted |
| D15 | Folders | keep · rename | `control-panels/` → `toolbar/`; `board/` becomes `shell/` + `apps/` in F4–F8; `toolbars/` goes with D9 | accepted |
| D16 | How a string entry becomes an item | `resolve(key)` passed to `mergeItems` · canvas-core imports a catalog | `resolve`: canvas-core imports nothing; the catalog (`TOOLBAR_ITEM_CATALOG`, `resolveToolbarItem`) lives in canvas-ui | accepted |
| D17 | The `controlSpecs.ts` factories with arguments | keep factories · catalog item + override by key | Catalog item + override by key (`{ key: 'fit', args: { layerId } }`); an entry with no `type` takes its key's catalog item as base; `controlSpecs.ts` deleted | accepted |
| D18 | Where items merge by key | inside `canvas.update` · where defaults meet overrides | Where defaults meet overrides: `mergeConfig(base, override, resolve)` at the app's config; `canvas.update` keeps replacing a toolbar whole, so the editor, history and playbook stay exact | accepted |
| D19 | Order of the remaining rows | RFC row order · three phases with a review | Three phases. **1** toolbars come from config only: F3, F5, F4, plus the catalog items the `*Toolbar` components still lack, and canvas-ui's own code-built toolbars become items. **2** the standard apps: F6, F7, F8, F11, then the apps are reviewed against the *Canvas tools* page. **3** migrate: F15, F9, F10, F14 and Studio | accepted |
| D20 | When the old surfaces go | with the row that replaces them · in F15 | In F15: the header / footer ReactNode slots, `GraphBoard`, `SchemaBoard` and `LayeredDagBoard` stay exported until the migration, so stories and Studio keep working through the review; all are gone before the release | accepted |
| D21 | The apps in the first review | F12's pair · the three that replace boards | `ExplorerApp`, `ModellerApp`, `VisualiserApp`; `DesignerApp` (F12) and F16's apps after the review | accepted |
| D22 | Where the per-state stories live | `canvas-ui/controls/*` · under `apps/` | `canvas-ui/apps/GraphCanvasApp/ToolbarStates/*`: the storybook keeps its three canvas-ui buckets | accepted |
| D23 | How the panel, command and icon registries reach toolbars and panels | React context from the shell · module-level globals | Context: `<GraphCanvasApp panels commands icons>` provides one registry per app, host entries merged by name over the built-in catalogs; two apps on a page never share one | accepted |
| D24 | Who takes `PanelSpec` first | F5 also moves `BoardPanels` / `GraphBoard` · F5 adds registry, `PanelSpec` and catalog only | Registry, `PanelSpec` and the panel catalog only: F4's rail uses them first, `GraphBoard` moves in F8, `BoardPanelSpec` goes in F15 (D20) | accepted |
| D25 | The `icons` / `widgets` props on `Toolbars`, `HeaderToolbars`, `ToolbarItems`, `useToolbarItems` and `GraphCanvasApp.toolbars` | keep and merge · remove | Remove: the registry is the one source; outside an app the built-in catalogs answer, or a provider wraps the toolbar | accepted |
| D26 | How a menu command knows what was right-clicked | `args.target` added by the menu · placeholders in args | `args.target` (`{ kind, id, type, nodeIds, edgeIds, world, screen }`) merged into every command a menu runs; without one a command acts on the selection | accepted |
| D27 | Where the menus' verbs are registered | split by package · all in canvas-ui | Graph verbs (`graph.hide` · `graph.hideType` · `graph.focus` · `graph.selectEnds` · `graph.copyId` · `select.clear`) in `@invana/graph`'s command map; UI verbs (`element.edit` · `element.add`) in canvas-ui | accepted |
| D28 | Labels that name the target | `{type}` in the item's label · a command label function | `{type}` (and `{id}`) in the label, filled from the target | accepted |
| D29 | What `extends` names | an app name (`'explorer'`) · the app itself | The app itself (`extends: ExplorerApp`): no name lookup; its defaults are flattened in at define time; extending an app that already extends throws | accepted |
| D30 | What a defined app takes | the shell's props · a subset | The shell's props less `app` (the defaults are the app), plus `layout` (the same as `overrides.layout`, which wins); `overrides` and `config` merge by key over the defaults, `panels` · `commands` · `icons` · `widgets` by name | accepted |
| D31 | When the Board names become App names | one rename-only row now · with the rows that replace them | With the rows: `GraphBoard`, `SchemaBoard`, `LayeredDagBoard`, `BoardPanels`, `BoardPanelSpec`, `defaultBoardPanels`, `BOARD_*`, `openBoardPanel` are deleted in F15 (D20), so they keep their names; the four that outlive F15 are renamed in F7: `BoardAnnotation` → `Annotation`, `BoardLayoutPopover` → `AppLayoutPopover`, `newBoardElementId` → `newElementId`, widget `board-mode` → `app-mode`. `apps/` (the shell) → `shell/`; `apps/` holds the standard apps from F8 (D15) | accepted |
| D32 | Scope after F6 | finish F7–F17 · rename in place and stop | Rename in place (F20): the three boards become `ExplorerApp`, `ModellerApp`, `VisualiserApp` with their behaviour, templates and toolbar defaults as they are; `defineCanvasApp` (F7) removed, nothing used it; F8–F17 deferred, kept on record; D29–D31 superseded with F7 | accepted |
| D33 | The `boards/` subpath | keep as a second concept · fold into apps | Fold into apps: a kit board holds an app as a panel; canvas keeps no "board" concept of its own, only the `@invana/boards` import; panels that copied the app's rail are deleted | accepted |

## 8. History

| Date | Event | Status | Note |
|---|---|---|---|
| 2026-11-29 | Opened | proposed | Design agreed on the *Canvas tools* design page (CT-0 … CT-S1); breaking changes approved by the maintainer |
| 2026-11-29 | Approved whole by the maintainer | accepted | F1–F17 and D2–D6 accepted as recommended |
| 2026-11-29 | F1, F18 implemented | accepted | Item fields, `link` · `panel` items, region `align` · `display` · `size` · `rail`, surface snapshots regenerated; the editor edits them; V1, V2, V7 re-run at every row |
| 2026-11-29 | F19 and D9–D15 added | accepted | One noun per thing (§4.1); the cleanups land at F2, F4, F5, F6, F14, F15 |
| 2026-11-29 | F19 implemented | accepted | 178 files, no behaviour change; `DEFAULT_CONTROL_PRESETS` → `DEFAULT_TOOLBAR_PRESETS` added to §4.1's set; V1, V2, V7 pass; no old name left; Studio uses none |
| 2026-11-29 | F2 implemented; D16–D18 added | accepted | `mergeItems` (canvas-core) · `mergeConfig` (canvas) at `GraphCanvasAppRoot` and `GraphBoard` · one item catalog; the 18 presets are key lists and resolve to the same items as before; story `canvas-ui/apps/GraphCanvasApp/ToolbarMergeByKey`; V1, V2, V3, V7 pass |
| 2026-11-29 | D19–D22 added | accepted | Three phases with a review of the apps before the migration; old surfaces leave in F15; F3's stories under `apps/GraphCanvasApp/ToolbarStates` |
| 2026-11-29 | F3 implemented | accepted | Items honour `hidden` · `when` · `hiddenWhen` · `disabledWhen` · `shortcut`; disabled is `aria-disabled`, focusable, tooltip = `disabledReason`; `link` and `panel` items draw (external arrow; pressed via `app.panel`); toolbar `size` · `display` · `align`, vertical in a rail; 12 stories under `apps/GraphCanvasApp/ToolbarStates`, screenshot-checked; `density` waits for F9 and region `align` for F4; V1, V2, V4, V7 pass |
| 2026-11-29 | F5 implemented; D23–D25 added | accepted | `PanelSpec` (canvas-core); `registry/`: `AppRegistryProvider` · `useAppRegistry` · `useRegisterCommands` · `AppPanel` · `PANEL_CATALOG` (7 panels); `GraphCanvasApp` takes `panels` · `commands` · `icons` · `widgets`, its `toolbars` prop and the toolbars' `icons` / `widgets` props are gone (D25); `BoardPanelSpec` and `defaultBoardPanels` stay for `GraphBoard` until F8 / F15 (D24); stories `Registry/CatalogPanel`, `Registry/HostPanel`; V1, V2, V7 pass |
| 2026-11-29 | F4 implemented | accepted | `ToolbarSpec.region` (+ `insets`) replaces `placement` + `position` across 44 files and the editor; `AppSpec` (`layout` · `regions` · `panels` · `defaultPanel`) as `app` + `overrides`, merged by name (`mergeAppSpec`); each region a toolbar in `definition.toolbars` under its name; a `rail` region lists the panels; the shell registers `app.panel` when the app has panels — open beside a rail over the canvas, else a tab in `right-section` (the kit's `TabbedPanel`); `left` section; header default by layout. Seven existing `GraphCanvasApp` stories pixel-identical before / after; six stories under `Layouts/`; V1, V2, V5, V7 pass |
| 2026-11-29 | Phase 1 closed (D19) | accepted | Catalog gains `redraw` and a key per built-in widget (`export-image` · `export-state` · `minimap-toggle` · `devinfo-toggle` · `layout-presets` · `playbook-stepper` · `view-readout` · `fullscreen` · `graph-legend` · `board-mode` · `pointer-tools` · `zoom-field`); `GraphBoard`'s presets and `HistoryToolbar` name them; factory layouts, `GeoToolsToolbar` state and the modeller's kind icons stay code until F15; `SchemaBoard` / `LayeredDagBoard` toolbars move in F11; 12 stories pixel-identical, story `CatalogWidgets` |
| 2026-11-29 | F6 implemented; D26–D28 added | accepted | Menus are item lists (`AppSpec.menus`: `canvas` · `node` · `edge` · `selection`), merged by key; `AppContextMenus` replaces `BoardContextMenus`, `boardMenus.ts` and `BoardMenuExtras` (deleted); `GraphBoard` takes `BOARD_MENUS` + key overrides; new commands `graph.hide` · `graph.hideType` · `graph.focus` · `graph.selectEnds` · `graph.copyId` · `select.clear` (graph) and `element.edit` · `element.add` (canvas-ui); 14 menu verbs in the catalog; `destructive` on command items. `GraphBoard`'s board and node menus read the same before / after in Explore and Edit; Hide and Centre run; edge and selection menus not driven in the browser |
| 2026-11-29 | F7 implemented; D29–D31 added | accepted | `defineCanvasApp` (+ `CanvasApp` · `CanvasAppDefaults` · `CanvasAppProps`) in `shell/`; `apps/` → `shell/` by `git mv`; `Annotation` · `AppLayoutPopover` · `newElementId` · `app-mode`; four stories under `apps/GraphCanvasApp/DefineCanvasApp/` (Defaults · Extends · CallerOverrides · ExtendsTwoLevels); 13 stories that touch the renames and the move pixel-identical; Studio imports none of the renamed names, `tsc -b --force` green; V1, V2, V7 pass |
| 2026-11-29 | Re-scoped (D32); F20 implemented; F7 superseded; F8–F17 deferred | accepted | The maintainer's goal is use-case apps with their own defaults, not a new shell for each; 112 files renamed in canvas and 7 in Studio (+ the e2e global `__invanaModellerApp`); 76 stories diffed against the build before: 74 at 0.00%, 2 at 0.07–0.08% (their header title text was renamed); V1, V2, V7 pass; Studio `tsc -b --force` green |
| 2026-11-30 | F21 implemented; D33 added | accepted | `boards/` → `apps/panel/`, `/boards` → `/app-panels`; 3 duplicate panel kinds and `CanvasBoard` deleted; Map · Story · Explore · AppLayoutV2 stories pixel-identical, Workbook loses its inspector column and table row as intended, `ThreeApps` shows all three apps as panels; V1, V2, V7 pass; Studio `tsc -b --force` green |
| 2026-12-21 | F10 superseded by `rfc:feat-2026-12-21-pinning-a-node-also-freezes-it` (lands it: `locked`, `view.definition.pinned`, the `pinned` state, *P*) | accepted | |
| 2026-12-21 | F14 in part: the element card's popover size is wired (a click in Explore opens it at the node) by `rfc:feat-2026-12-21-a-clicked-nodes-card-opens-in-the-rail-not-at-the-node`; the rest of F14 stays deferred | accepted | |
| 2026-12-21 | F14 in part: the Filter panel (rules on node fields, dim or hide) is built by `rfc:feat-2026-12-21-a-board-cannot-narrow-its-nodes-by-their-fields`; `canvas-filters` is renamed `HiddenViewPanel`, `tree-filter` stays separate; the rest of F14 stays deferred | accepted | |
