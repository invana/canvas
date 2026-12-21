# Graph canvas apps — one shell, standard apps, one item shape

**Goal.** Every graph tool — explorer, modeller, designer, playbook —
is one customisable shell (`GraphCanvasApp`) plus a small JSON of defaults. A host uses a
standard app as is, overrides any part of it by JSON or props, or builds its own app the
same way. No tool re-implements chrome.

> Landing: `rfc:feat-2026-11-29-graph-tools-rebuild-their-chrome-per-app`.
> Visual reference: the *Canvas apps · Proposal* page of the invana-2026.11-new design canvas (each board carries a status: In code · Changed · New).

---

## 1. The layers

| Layer | Is | Owns | Package |
|---|---|---|---|
| **Shell** | `GraphCanvasApp` | Regions, the three layouts, density on a board, the catalog lookup, merge by key | `pkg:@invana/canvas-ui` |
| **App** | `ExplorerApp`, `ModellerApp`, `PlaybookApp`, `DesignerApp` | Its toolbar, menu and panel defaults as catalog keys | `pkg:@invana/canvas-ui` (`DesignerApp`: `pkg:@invana/canvas-designer`) |
| **Catalog** | Panels, tools, commands, menus, element states — each registered by id | The behaviour every app picks from | `pkg:@invana/canvas-ui`, `pkg:@invana/graph`, `pkg:@invana/canvas-core` |
| **Host** | Studio, a docs page, a third party | Overrides as JSON; its own panels, commands and icons registered by name | outside this repo |

Rules:

| ID | Rule |
|---|---|
| R1 | An app is a component in `canvas-ui/src/apps/<app>/` over the existing behaviours; what differs per app is its toolbar, menu and panel defaults, written as catalog keys |
| R2 | A host changes an app by props and overrides merged by key, never by copying a default list |
| R3 | Apps are named `*App`, never `*Board` — `Board` is the design kit's dashboard and Studio's Explore board |
| R4 | Behaviour lives in the catalog, so every app can use all of it |
| R5 | Code never goes in JSON: a custom panel, command, widget or icon is registered by name in code; the JSON names it |

### 1.1 Names

One noun per thing (the full rename table: the landing RFC, §4.1).

| Noun | Is | Type |
|---|---|---|
| **item** | One clickable thing — a command, toggle, choice, link, panel opener, widget, divider, text or slot | `sym:ToolbarItemSpec` |
| **toolbar** | A list of items placed in a region, saved with the view | `sym:ToolbarSpec` |
| **region** | Where a toolbar or a section sits in the shell (§2.2) | a region name |
| **panel** | A side card with content (Styling, Legend, Pinned) | `PanelSpec` (§3.2) |
| **app** | The shell with its defaults; its commands are `app.*` (`app.mode`, `app.panel`) | `sym:GraphCanvasApp` |

---

## 2. The shell — `GraphCanvasApp`

### 2.1 Layouts

| `layout` | Header / footer | Controls | Panels |
|---|---|---|---|
| `framed` | On | In the header (`header-left/center/right`) and footer; **nothing floats** | Docked as tabs in the `right` section |
| `floating` | Off by default; footer optional, or drawn by the host | Float in the corner regions | A vertical **rail** (top-right); one panel open beside it |
| `custom` | As the `regions` JSON says | As the `regions` JSON says | As the `regions` JSON says |

`framed` and `floating` are two named region layouts; `custom` applies no layout rule. Standard
apps use only `framed` or `floating`.

### 2.2 Regions

| Region | Default orientation | Notes |
|---|---|---|
| `header-left` · `header-center` · `header-right` | horizontal | Framed |
| `footer-left` · `footer-center` · `footer-right` | horizontal | Framed; optional in Floating |
| `top-left` · `top` · `top-right` | horizontal (`top-right` as the rail: vertical) | Floating |
| `left` · `right` | vertical | Over the canvas edge |
| `bottom-left` · `bottom` · `bottom-right` | horizontal | Floating; `bottom` holds the presenter |
| `left-section` · `right-section` · `bottom-section` | — | Docked, resizable sections (Framed panels, Designer's template list) |
| `menus.canvas` · `menus.node` · `menus.edge` · `menus.selection` | vertical | Right-click menus |

A toolbar names its `region`; `custom` layouts may also give exact insets. Content that is not
JSON goes in a `slot` item — the shell has no ReactNode header or footer props.

Every region takes:

| Field | Values | Default |
|---|---|---|
| `orientation` | `horizontal` · `vertical` | per region, above |
| `align` | `start` · `center` · `end` | `start` |
| `display` | `icon` · `icon-text` · `text` | `icon` |
| `size` | `sm` (28px) · `md` (32px) | `sm` |
| `rail` | `true`: items open panels, the open panel sits beside it | `false` |
| `surface` | `card` · `hairline` · `none` | `card` over the canvas, `none` in a rail |
| `collapsible` · `keep` | Folds to the kept keys behind *Show the tools* | off |
| `hidden` · `modes` · `fade` | The whole region off, by mode, or faded while idle | shown |
| `items` | A list of items (§3) | the app's |

### 2.3 Density on a board

A canvas inside a design-kit `Board` panel (`kind: "canvas"`) shows less until asked.

| Density | When | Shows |
|---|---|---|
| `quiet` (default on a board) | At rest | The graph and the legend chip. Controls and Maximise sit in the board panel's own header; the rest is on right-click |
| `hover` | Pointer over the panel | A dock: Fit · − · +; *Undo expand* only after an Expand |
| `on` | The header's **Controls** toggle | One condensed row top-left, the rail as icons top-right; no minimap, no presenter |
| `full` | **Maximise** | The app's full layout over the board; Esc returns |

The canvas panel puts Controls and Maximise in the board panel's header itself, through
`PanelHeaderActions` (`pkg:@invana/boards`); a panel with no title has no header, so they float over
the top right of its body.

A panel narrower than 480px stays `quiet`; its header offers *Full view*. The board, not the
canvas, owns the story presenter: the canvas follows each step's focus and camera. Each item's
`density` (§3) is the lowest density it shows in.

### 2.4 Sizing and theme

| ID | Rule |
|---|---|
| T1 | The shell fills its parent, never the viewport: its own flex column, `flex-1 min-h-0` on main |
| T2 | The canvas follows the host's theme; there is **no theme toggle** in any app. A theming story shows theming |
| T3 | Theme classes land on the shell's own root, never `document.documentElement`, so widgets coexist |

---

## 3. One item shape — toolbars, rails and menus

Extends `sym:ToolbarItemSpec` (`file:packages/canvas-core/src/state/view/toolbars.ts`).
An item does **one** thing: run a command (a function), toggle a panel, or open a link.

| Field | Is | Default |
|---|---|---|
| `key` | Stable id, and the merge key | required |
| `type` | `command` · `toggle` · `choice` · `panel` · `link` · `widget` · `divider` · `text` · `slot` | `command` |
| `label` · `icon` · `text` | Tooltip and accessible name · icon by name · visible text | catalog |
| `command` · `args` | A command in the canvas's `CommandRegistry`, JSON args | — |
| `panel` | Toggles that rail panel; pressed while open | — |
| `href` · `target` | Opens a link; `_blank` marks it external | `_self` |
| `hidden` | Not drawn | `false` |
| `when` · `hiddenWhen` | Drawn while a command's value is truthy / falsy | always |
| `disabled` | Muted and not clickable; still focusable so its tooltip reads | `false` |
| `disabledReason` | The tooltip while disabled: why, and what makes it work | — |
| `disabledWhen` | Disabled while a command's value is truthy; `isEnabled() === false` does the same | — |
| `activeIcon` · `activeLabel` · `activeText` | The face while the command or panel is active | the item's |
| `badge` | A command whose value is drawn on the icon | — |
| `shortcut` | Keyboard key; `false` removes the catalog's | catalog |
| `modes` | The modes it shows in | every mode |
| `density` | Lowest board density it shows in | `on` |
| `before` · `after` | Places a new or moved item next to another key | the end |

### 3.1 Merge rule

| ID | Rule |
|---|---|
| M1 | Items merge **by `key`**: a match overrides only the fields it names |
| M2 | A new key is added at `before` / `after`, else at the end |
| M3 | `hidden: true` removes an item without rewriting the list |
| M4 | A plain string is the catalog item with its defaults: `"find"` ≡ `{ "key": "find" }` |
| M5 | A host never copies a default list to change one item |
| M6 | The catalog is one list of items keyed by name; a preset is a list of keys |

### 3.2 Panels

A panel is an item of type `panel` plus its body:

| Field | Is | Default |
|---|---|---|
| `component` | A catalog panel or one the host registered by name | catalog |
| `options` | JSON handed to the panel (Styling's fields, Filter's operators) | `{}` |
| `title` · `icon` · `count` · `badge` · `modes` · `when` · `density` | As §3 | catalog |

`sym:ExplorerPanelSpec` becomes `PanelSpec`; its `render` function becomes `component` + `options`.
`app.panel` opens one panel at a time in either layout: `run({ value: id })` toggles it, its
`value` is the open id.

### 3.3 The host's side

```tsx
<ExplorerApp
  data={g}
  overrides={json}                                  // regions · panels · menus, merged by key
  commands={{ 'studio.score-risk': (canvas, args) => … }}
  panels={{ 'studio.risk-panel': RiskPanel }}
  icons={{ record: RecordIcon }}
/>
```

---

## 4. The catalog

| Kind | Ability | Today | Lands as |
|---|---|---|---|
| Panel | Element card — hover, popover, panel | `element` · `selection` · `hover-preview-card` | one component, three sizes; a click in Explore opens the popover at the node (`ElementPopover`, `inspect: 'popover'`) |
| Panel | Styling — colour, label property, size by, template pick | `styling` · `node-styling` | one panel |
| Panel | Template editor — structure, then style | `node-structure` · `node-style` | one editor |
| Panel | Legend — show / hide per type or model | `legend` · `graph-types` | one panel |
| Panel | Filter — rules, dim or hide | `canvas-filters` (renamed `hidden`: the elements hidden by hand) · `tree-filter` (kept: a host's membership tree) | `FilterViewPanel` (`filter`); the rules are the graph layer's `filter` option |
| Panel | Find in canvas — one box, "k of n", ↵ steps through the drawn matches | `find-in-canvas` (was a form of field filters) | the *Find* tool and `/` open it, off the rail (`rfc:feat-2026-12-21-finding-a-node-takes-a-form-not-a-word`); field queries are the Filter's |
| Panel | Pinned — list, *Show all pinned*, *Only pinned* | — | new |
| Panel | Annotations | `annotations` | kept |
| Panel | Changes — draft steps, board changes, session undo | `changes` · `history` | one rail icon: exploring, the board's steps (`board-changes`, `BoardChangesViewPanel`), each taken back on its own (`history.takeBack`); editing, the unsaved content (`changes`); a host's draft drawn with `ChangeStepsViewPanel`. History is off Explorer's rail (`rfc:feat-2026-12-21-a-viewer-cannot-see-or-take-back-what-they-changed-on-a-board`) |
| Panel | Layers · Playbook · Export · Settings | `layers` · `playbook` · `export` · `canvas-settings` | kept (Export and Settings move to ⋯) |
| Panel | Lens | — | host-supplied list, drawn by the canvas |
| Tool | Select ▾ (click · box · lasso) · Pan · Node type · Connect · Find · Annotate | the select / pan / create / draw-edge behaviours | items |
| Command | Undo · Redo · Redraw · Present · Fit (⇧1) · Show all pinned (⇧2) · zoom · Lock the view · Maximise | history, layout, camera | items |
| Menu | Canvas · node · edge · selection; Layout card · Detail · Edges | `sym:defaultBoardMenus` · `layout-presets` | item lists, merged by key |
| State | selected · hovered · lit · dimmed | `pkg:@invana/graph` | kept |
| State | proposed · staged · added · pinned · hidden · masked · drift · refused | — | new, in `pkg:@invana/graph` |
| — | Snapshots · Fisheye | `canvas-snapshots` · `FisheyeBehaviour` | parked: no use case |

**Pinned** is a set of nodes saved with the view: a pin badge on each, the Pinned panel, and
*Show all pinned* fitting the camera to them. The position lock that `pinned: true` means today
is renamed **`locked`** (*Lock position*).
Landed by `rfc:feat-2026-12-21-pinning-a-node-also-freezes-it`: the set is
`view.definition.pinned` (per graph layer, saved with the board), projected as the `pinned`
node state (a pin badge), toggled by `graph.pin`: *P*, the node menu, a selection's *Pin all*, and the node card (*Pin* in the popover, a pin toggle beside *Focus* in the Element panel — `rfc:feat-2026-12-21-a-node-cannot-be-pinned-from-its-card`).

**Filter** is rules on node fields (`airport.routes > 40`, `country.iso = IE`), each scoped to a
type, and a *Dim | Hide* switch for the nodes that don't match. Built by
`rfc:feat-2026-12-21-a-board-cannot-narrow-its-nodes-by-their-fields`: the rules are the graph
layer's `filter` option (saved with the board), dim is the canonical `dimmed` state held as its
own owner, hide is a derived set apart from a person's own hides, and the `graph.filter*`
commands write it. The old `canvas-filters` list is `HiddenViewPanel` (`hidden`);
`TreeFilterPanel` stays a separate host-driven panel.

---

## 5. The standard apps

| App | Layout | Modes | Tools | Commands | Rail panels | Menus |
|---|---|---|---|---|---|---|
| `ExplorerApp` | floating | Explore · Present (read-only) | Select ▾ · Pan · Find · Annotate | Undo expand | Element · Styling · Legend · Filter · Pinned · Annotations · Layers · Changes | canvas · node · selection |
| `ModellerApp` | floating | Edit · Present (no picker) | Select ▾ · Pan · Node type · Connect · Find | Undo · Redo · Redraw · Present | Type · Legend · Lens · Pinned · Changes | canvas · type · edge type · selection |
| `DesignerApp` | floating, `left-section` = template list | — | Select · Box · Text · Icon · Badge | Undo · Redo · Save template | Card · Data | canvas |
| `PlaybookApp` | floating, `bottom` = the step bar | Present (the story drives it) | Select · Pan | Undo expand | Playbook · Annotations · Element | canvas · node |

Annotations are a panel set (the Annotations panel and the Annotate tool), not an app: Explorer,
Playbook and a board's canvas panel all use them. Read-only visualising is `ExplorerApp` with the
panels a host names; there is no separate visualiser.

Every app also renders in `framed` (`<ExplorerApp layout="framed" />`). On a board,
`kind: "canvas"` names the app: `{ "app": "explorer", "panels": ["styling", "layers"] }`.

| App | Was | Later (deferred) |
|---|---|---|
| `sym:ExplorerApp` | `GraphBoard` | Its internals move onto the shell and catalog |
| `sym:ModellerApp` | `SchemaBoard` | — |
| `sym:PlaybookApp` | — | New: Explorer's Present mode with the step bar, as an app of its own |
| `LayeredDagBoard` | — | Folded into `ExplorerApp`: its Flow layout is an Explorer layout; its `connect` goes to `ModellerApp` |
| `sym:AppCanvasPanel` (renders `ExplorerApp`) | — | Renders the named app at `quiet` density |

---

## 6. Stories

| Folder | Holds | Rule |
|---|---|---|
| `canvas-ui/shell/GraphCanvasApp` | Framed · Floating · Floating + footer · Host draws the footer · On a board · Custom regions | Teaches the shell |
| `canvas-ui/apps/<App>` | Default · Framed · Floating · Customised (an override) · On a board (each density) | One file per app |
| `canvas-ui/panels` · `menus` · `controls` | Each catalog piece alone, each state | Unchanged rule 11 |
| `graph/States` | Each element state | New |
| `canvas-demos/*` | `<XApp data={dataset} overrides={…} />` only | No local components, no inline chrome, no own `ThemeProvider` |

`canvas-demos/tools/*` is deleted (replaced by `canvas-ui/apps/*`); the case studies shrink to
those that differ by app or dataset.

---

## 7. Risks

| ID | Risk | Mitigation |
|---|---|---|
| K1 | Free region placement lets apps drift back into private layouts | Standard apps use `framed` / `floating` only; `custom` is for hosts |
| K2 | GPU context exhaustion with many canvases on one page (~8–16 WebGL contexts) | Lazy-init on viewport intersection; tear down off-screen instances |
| K3 | SSR / hydration on a docs host (`<Canvas>` is client-only) | Stable initial theme; resolve the host theme after mount |
| K4 | Hidden controls nobody finds on a `quiet` board | First-hover hint, once per viewer; the dock stays visible on touch |
| K5 | Moving `ExplorerApp`'s internals breaks Studio Explore | One behaviour per step, its story in the same change, a Studio Playwright pass per step |

---

## 8. Out of scope

- No new layout algorithms or renderer primitives.
- No API-reference pages in `apps/docs/` — TSDoc on the new surface only.
- A diagram editor and a whiteboard are not apps of this plan; either needs its own plan.
