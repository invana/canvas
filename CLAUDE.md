# CLAUDE.md — @invana/canvas monorepo

WebGPU-first canvas rendering engine + graph visualization toolkit. WebGL2 fallback automatic. pnpm + Turbo monorepo.

### Where instructions live (keep this file lean)

This root `CLAUDE.md` holds only **monorepo-wide** concerns: the workspace map (one-line package roles), the dependency layering, the global coding rules, and cross-cutting architecture (the kernel). **Package- and app-specific rules live in that package's own `CLAUDE.md`** (`packages/<x>/CLAUDE.md`, `apps/<x>/CLAUDE.md`) — don't grow this file with detail that belongs to one package. When adding guidance, ask: *true across the repo?* → here; *about one package/app?* → its `CLAUDE.md`. Reference the package doc from here with a one-liner instead of inlining it.

**Architecture rewrite in progress.** The long-form design rationale lives in `docs/architecture-proposal.md`. Day-to-day API and concept documentation lives in `apps/docs/` (VitePress) — that's the single source of truth for engine surfaces; consult it before referring back to the proposal. Design notes and `*-plan.md` docs live in the repo-root `docs/` folder (internal — **not** part of the VitePress site); `docs/README.md` indexes them and `roadmap.md` is the hub. Put new plans in `docs/`, not at repo root. All new code goes in the active packages listed below.

### Don't write API docs to `apps/docs/` unless explicitly asked

The plan is to wire up TSDoc + VitePress for automatic API doc generation — class / method / type references will be derived from the TSDoc comments on the source. Until then, **don't hand-author API reference pages in `apps/docs/`** (no `data-model.md`-style "here are all the public fields" pages, no per-class method tables). Instead:

- Write rich TSDoc comments on public classes, methods, types, and non-obvious internals — those become the source of truth.
- Limited exceptions, only when I ask: planning docs (`*-plan.md`), conceptual guides (`guide/architecture.md`-style mental-model pages), event catalogues that aren't 1:1 with code.
- Concept pages may *reference* types (`See GraphNode`) but shouldn't *redeclare* fields the TSDoc already covers — duplicates rot.

If I ask for "docs", "documentation", or "data model docs" without further qualification, ask whether I want a planning/concept doc or to update TSDoc on the source.

### `README.md` vs `roadmap.md` — current essentials vs. detail + status

- **`README.md`** = current essentials only: a **one-line "why"** (purpose, present tense — no "we're building…" / no roadmap), install, the package/workspace structure + responsibilities, and a link to the roadmap. Keep low-level feature detail (e.g. the full layout list) **out** of the README.
- **`roadmap.md`** = the detailed doc: the why + interaction loop, an **architecture diagram**, and **feature highlight tables with checklists + completion status** (✅ shipped / 🚧 in progress / 📋 planned). All planned/in-progress work and status lives here, never in the README.
- Design notes and `*-plan.md` live in `docs/` (indexed by `docs/README.md`).

---

## Workspace

All in-repo packages share **one version** (currently `0.0.12`; keep them in lockstep when bumping — except the `@repo/*` configs and the private `@canvas/*` apps). All new work goes in these — new architecture.

#### Engine core

| Path | Package | Role | 3rd-party deps |
|---|---|---|---|
| `packages/canvas-core` | `@invana/canvas-core` | **the dependency-free FLOOR of the stack** — imports nothing (no workspace package, no third-party lib; enforced by the `core-purity` boundary). Owns the whole **vocabulary**: the **spec types** (`specs/` — shapes/connectors/decorations/effects as plain data + the pure geometry over them + `SpecStore`), `geom`/`frame`, the **event bus + emitters** (`events/` — classes here, instances store-owned), the **theme signal**, the **data primitives** (`data/` — `ColumnStore`, `LayerData`, `DirtyBatcher`, flush scheduling), the **`ReactiveStore` port contract** (types + `select`; structural `Patch`), `CanvasView` + the named command API (`view/createActions`), the **renderer contract** (`contracts/` — `IRenderer` / `ISurface` / `IElementRenderer` / `IOverlayDevice` / `ICameraBinding`, `SpecProjector`, `RendererBackend`), the **abstracts** (`abstracts/` — `Layer` / `Behaviour` / `Layout` bases, `CanvasContext` incl. the `createStateStore` factory seam, `GestureArbiter`), `Camera` semantics, the registries, connector geometry, badges, animation, the SVG serialisers, and the headless double. A backend *implements* it; an extension *extends* it; the store *machinery* implements its port. See its `CLAUDE.md`. | — (no deps at all) |
| `packages/canvas-store` | `@invana/canvas-store` | **the state MACHINERY** over the core's contracts: the immer patch engine + `ReactiveStore` adapters (`port/` + `adapters/zustand.ts` — zustand now, Yjs later), **history/undo**, **picking** (`hit/` — the rbush spatial index over core's spec geometry), **telemetry**, and `createCanvasStore` — the factory assembling **one `CanvasStore { view, data, events }` per `Canvas`** (the hub the engine writes to *and* subscribes from; the *interface* lives in core). Re-exports the core vocabulary so kernel consumers keep working unchanged. **The only home of the state libraries.** See `docs/canvas-state-plan.md`. | `zustand`, `immer`, `rbush` (later `yjs`) (dep: `@invana/canvas-core`) |
| `packages/canvas` | `@invana/canvas` | the **renderer-agnostic orchestrator** — `Canvas` (builds the concrete context, owns the tick + renderer lifecycle), `CanvasConfig`, built-in layers (`Background`/`DevInfo`/`LayersPanel` + the `World`/`Screen` bases) and behaviours (drag-pan/zoom/LOD…), and `io/` (raster + SVG-document + state export/import). **Re-exports the whole `@invana/canvas-core` surface and the kernel's spec vocabulary + picking** so consumers keep importing everything from here. **Imports no drawing library, and no third-party library at all** — its dependencies are `@invana/canvas-core` + `@invana/canvas-store` + `@invana/renderer-pixijs`. The backend is a **required `dependency`, imported at module scope** (`file:packages/canvas/src/engine/Canvas.ts#L42`) so `init()` works with no configuration; swapping it means passing your own `IRenderer` via `opts.renderer`, not omitting the package. | — (deps: `@invana/canvas-core`, `@invana/canvas-store`, `@invana/renderer-pixijs`) |
| `packages/renderer-pixijs` | `@invana/renderer-pixijs` | **the PixiJS drawing backend — the only package in the repo that imports a drawing library.** Implements `IRenderer` / `ISurface` / `IElementRenderer` / `ICameraBinding`: the pixi `Application`, the viewport binding, all of `primitives/` (shapes, connectors, decorations, effects, markers, paint), textures and fonts. Enforced by `pnpm check-boundaries` (incl. the `backend-detach` row: it must NOT import `@invana/canvas`). See its `CLAUDE.md`. | `pixi.js`, `pixi-viewport` (peers: `@invana/canvas-core`, `@invana/canvas-store`) |
| `packages/canvas-telemetry-otel` | `@invana/canvas-telemetry-otel` | **the OpenTelemetry adapter for the kernel's telemetry ports — the only *package* that imports an OTel SDK** (one stray remains in `apps/`: `apps/storybook/stories/canvas-store/otel.ts` hand-rolls a tracer that predates this package). `otelTelemetry(opts)` turns an endpoint + stream flags into the `CanvasTelemetryConfig` (`traces` / `metrics` / `logging`) that `new Canvas({ telemetry })` and `createCanvasStore({ telemetry })` accept, backed by real OTLP/**HTTP** exporters (browsers can't speak OTLP/gRPC) to HyperDX or any collector. **Opt-in and inert by default** — nothing in the engine imports it; you pass its result in. The kernel stays vendor-free (it only declares the `tracer`/`meter`/`logger` ports). See its `CLAUDE.md`. | `@opentelemetry/*` (api, api-logs, sdk-trace-web/base, sdk-metrics, sdk-logs, the three otlp-http exporters, resources, semantic-conventions) (peer: `@invana/canvas-store`) |
| `packages/graph` | `@invana/graph` | graph domain on top of the engine — `GraphLayer`, `MiniMapLayer`, `GraphCanvas`, hover/click/lasso/brush/drag/select/context-menu/etc. behaviours, `OneShotPositionLayout` base | `rbush` (label-collision index) (peer: `@invana/canvas`) |

#### Layouts (each wraps one algorithm; peer on `@invana/canvas-core` + `@invana/graph`)

| Path | Package | Role | 3rd-party deps |
|---|---|---|---|
| `packages/graph-layout-d3-force` | `@invana/graph-layout-d3-force` | `D3ForceLayout` (iterative, animated) | `d3-force` |
| `packages/graph-layout-elkjs` | `@invana/graph-layout-elkjs` | `ElkLayout` (one-shot) | `elkjs` |
| `packages/graph-layout-d3-hierarchy` | `@invana/graph-layout-d3-hierarchy` | `D3HierarchyLayout` — tree / cluster / radial / pack / sunburst (one-shot) | `d3-hierarchy` |
| `packages/graph-layout-d3-sankey` | `@invana/graph-layout-d3-sankey` | `D3SankeyLayout` (one-shot) | `d3-sankey` |
| `packages/graph-layout-geometric` | `@invana/graph-layout-geometric` | `GeometricLayout` — grid / snake / circular (one-shot, dependency-free) | — |

#### Graph overlay layers (peer on `@invana/canvas`; most also on `@invana/graph`)

| Path | Package | Role | 3rd-party deps |
|---|---|---|---|
| `packages/graph-layer-d3-contour` | `@invana/graph-layer-d3-contour` | `DensityContourFillLayer` + `DensityContourStrokeLayer` (d3-contour density overlay) | `d3-contour` |
| `packages/graph-layer-bubble-sets` | `@invana/graph-layer-bubble-sets` | `BubbleSetsLayer` (named-group annotation) | `bubblesets-js` |
| `packages/graph-layer-maplibre` | `@invana/graph-layer-maplibre` | `MapLayer` — MapLibre GL basemap; projects nodes onto a real world map (peer: `@invana/canvas` only) | `maplibre-gl` |

#### React + UI

| Path | Package | Role | 3rd-party deps |
|---|---|---|---|
| `packages/canvas-react` | `@invana/canvas-react` | **headless React binding layer** — declarative `<Canvas>` / `<GraphCanvas>` roots, contexts, null-rendering layer/behaviour/layout wrappers, and store/engine hooks. Renders **no application UI**; **never imports `@invana/ui`**. See its `CLAUDE.md`. 🚧 UI still migrating out per `docs/ui-consolidation-plan.md`. | `lucide-react` (dep: `@invana/themes`) |
| `packages/canvas-ui` | `@invana/canvas-ui` | **the React UI kit** — all pixels (components, toolbars, menus, editors, view panels, `GraphCanvasApp`) built **on** canvas-react's hooks, so it couples to `@invana/canvas-store` and is **live by default**. Owns `@invana/ui`; pixi never enters. The **`@invana/canvas-ui/app-panels`** subpath adds the apps as panels of the design kit's `@invana/boards` (`canvas` · `map`, `APP_PANELS`, `AppPanelsProvider`); `@invana/boards` is an optional peer the main entry never imports. See its `CLAUDE.md`. | — (optional peer: `@invana/boards`) |
| `packages/canvas-designer` | `@invana/canvas-designer` | the **canvas designer** — visual authoring for the visualisation's definition. Today: the **node template** surface (`src/templates/`) — opt-in WYSIWYG composite-card authoring (drag canvas, layers, undo/redo, save/load), emits `FreeformStructure`. **Planned:** studio shell + layout/behaviour/layer designers hosting `@invana/canvas-ui` editors (rule 12). Headless today — `@invana/graph` types only | — |

#### Data + shared config

| Path | Package | Role |
|---|---|---|
| `packages/graph-datasets` | `@invana/graph-datasets` | sample graph datasets (Les Misérables, scientists org chart, random tree, usecase demos) |
| `packages/typescript-config` | `@repo/typescript-config` | shared tsconfig (private) |
| `packages/eslint-config` | `@repo/eslint-config` | shared ESLint (private) |

#### Apps (private, not published)

| Path | Package | Role |
|---|---|---|
| `apps/storybook` | `@canvas/storybook` | stories (port 6006) — depends on **every** publishable package |
| `apps/docs` | `@canvas/docs` | VitePress docs + TypeDoc API reference (port 5173) |

### External `@invana/*` design-kit deps (NOT in this repo)

`@invana/ui`, `@invana/forms`, `@invana/themes`, `@invana/styling` are **published packages from the Invana design kit** (separate repo). They are consumed here as normal registry deps — there are no `packages/ui` / `packages/forms` / etc. folders. `canvas-ui` builds its UI on `@invana/forms` + `@invana/ui`; `canvas-react` pulls `@invana/themes` (+ `@invana/graph` as a peer) but — as the headless layer — **not** `@invana/ui`. Don't try to `--filter` or build these locally; bump their versions like any third-party dep.

**Bumping the design kit ⇒ re-align React.** Canvas's dev/test React must match the React the kit is built and tested against — the kit's peers say `^18 || ^19`, but its deps (e.g. `@shadcn/react`, ref-as-prop) can silently need the newer major, and `skipLibCheck` hides type skew. On every kit bump:

- Read the kit's `react` / `react-dom` / `@types/react` / `@types/react-dom` **devDependency** specs (`npm view @invana/ui@<ver> devDependencies`, or `../design-kit/packages/ui/package.json`) and set the same specs in the `devDependencies` of `canvas-react`, `canvas-ui`, `canvas-designer` and `apps/storybook` (+ storybook's `dependencies`). Leave the published `peerDependencies` ranges (`^18.0.0 || ^19.0.0`) alone unless the kit drops a major.
- `pnpm install` must show **no unmet React peer warnings**, and `pnpm why @types/react -r` must show **one major** (the kit's `.d.ts` resolve `react` through pnpm's hidden hoist — a stray `@types/react` from any dep, e.g. VitePress's `@docsearch/react`, gets picked up; pin it in `pnpm-workspace.yaml` `overrides`).
- Then `pnpm check-types` + `pnpm build` + `pnpm lint` + tests, and smoke-test Storybook.

### Dependency layering (use when adding/bumping workspace deps)

```
@invana/canvas-core  (the dependency-free FLOOR — imports NOTHING. The vocabulary: specs +
   ▲                  geometry + events/theme classes + data primitives + the ReactiveStore
   │                  port CONTRACT + CanvasView/actions + renderer contracts + the
   │                  Layer/Behaviour/Layout abstracts + CanvasContext + Camera + registries
   │                  + connector geometry + badges + tweens + svg + the headless double.
   │                  A backend IMPLEMENTS it, an extension EXTENDS it, the store machinery
   │                  realises its port. Enforced by the `core-purity` boundary.)
   │
@invana/canvas-store  (the state MACHINERY — the ONLY home of zustand/immer: the immer
   ▲                   patch engine + adapters behind core's port, history, picking (rbush —
   │                   the picking index is store-only, but rbush itself is NOT exclusive to
   │                   this package: @invana/graph uses it too for label collision),
   │                   telemetry, and createCanvasStore { view, data, events }. Re-exports the
   │                   core vocabulary for kernel consumers.)
   │
   ├── @invana/canvas-telemetry-otel  (the OTel ADAPTER — peer: canvas-store; the ONLY importer
   │                                   of @opentelemetry/*. otelTelemetry() → CanvasTelemetryConfig
   │                                   for `new Canvas({ telemetry })`. OPT-IN: nothing imports it,
   │                                   the consumer passes it in, so the kernel stays vendor-free.)
   │
@invana/canvas  (renderer-AGNOSTIC orchestrator: Canvas + built-in layers/behaviours + io.
   ▲             Re-exports the whole canvas-core surface + the store machinery, so
   │             consumers import everything from here. Imports NO drawing library — and no
   │             third-party library at all.)
   │
   ├── @invana/renderer-pixijs   (the pixi BACKEND — peer: canvas-core + canvas-store; owns pixi.js
   │                              + pixi-viewport. canvas takes it as a REQUIRED dependency and
   │                              imports it at module scope; `opts.renderer` swaps the backend.)
   ├── @invana/graph                         (peer: canvas; dep: canvas-store)
   │      ▲
   │      ├── graph-layout-*                 (peer: canvas-core, graph) — d3-force/elkjs/d3-hierarchy/d3-sankey/geometric
   │      ├── graph-layer-d3-contour         (peer: canvas, graph)
   │      └── graph-layer-bubble-sets        (peer: canvas, graph)
   ├── graph-layer-maplibre                  (peer: canvas only)
   └── @invana/canvas-react                  (HEADLESS bindings — peer: canvas, graph, graph-layout-d3-force; dep: themes, canvas-store; NO @invana/ui)
          ▲
          └── @invana/canvas-ui              (the React UI KIT / all pixels — peer: canvas-react, canvas[types], graph[types], graph-layout-d3-force, ui, themes, styling, forms; optional peer @invana/boards for the `/boards` subpath)
                 ▲
                 └── @invana/canvas-designer (peer: canvas-ui, graph, ui, forms)

@invana/graph-datasets                       (peer: graph)
```

> 🚧 The **canvas-react → canvas-ui** re-split (headless vs pixels; UI moving out of canvas-react, dep direction flipping to canvas-ui → canvas-react) is **in progress** — see `docs/ui-consolidation-plan.md`. The graph above shows the **target**; some UI still physically sits in canvas-react until the phased move completes.

**Three boundaries are load-bearing here, and all are gated the same way** (the third:
**core-purity** — nothing under `packages/canvas-core/src` may import `@invana/canvas-store`,
`@invana/canvas`, `zustand`, `immer`, or `rbush`; core is the floor and depends on nothing).

1. **Renderer** — a drawing library may be imported *only* inside a backend package. If the engine
   needs something from a backend, add it to the contract in
   `packages/canvas-core/src/contracts/IRenderer.ts` and implement it there. See
   `docs/renderer-split-design.md`.
2. **State** — a state library (`zustand`, `immer`) may be imported *only* inside
   `@invana/canvas-store`'s adapter / patch machinery. Everything else, `Layer.state` included,
   programs against the `ReactiveStore` port. That is what keeps the backend swappable for Yjs.

`pnpm check-boundaries` (`scripts/check-renderer-boundary.mjs`) fails the build on either violation
and runs as part of the root `pnpm lint`; an ESLint `no-restricted-imports` rule surfaces both in
the editor too (it can only warn — the shared config loads `eslint-plugin-only-warn`). Add a new
invariant by appending a row to that script's `BOUNDARIES` table **and** to the ESLint rule.

Rules implied by this graph: cross-package engine deps are **`peerDependencies`** (+ mirrored in `devDependencies` for local builds), never plain `dependencies` — except `canvas-react`→`@invana/themes`, the foundational **`@invana/canvas-store`** dependency (a normal `dependency`, not a peer — the shared kernel below the engine), and app deps. Keep all in-repo packages on the **same version** when bumping. A new **layout** package peers on `@invana/canvas-core` (+ `@invana/graph`); a new **layer** package peers on `@invana/canvas` (+ `@invana/graph` unless it's canvas-only like maplibre) and lists its single algorithm lib as a 3rd-party `dependency`. After adding a package, also add it to `apps/storybook`'s deps if it gets a story.

### The two React packages — headless bindings vs the UI kit

The split axis is **headless vs pixels** (the React Flow split). Detailed rules live in each package's `CLAUDE.md`; the one-line litmus for any React file:

> **Draws UI the user sees?** → `@invana/canvas-ui`. **Adapts the engine to React *without* drawing UI** (renders `null`, provides a context, or is a hook)? → `@invana/canvas-react`.

- **`@invana/canvas-react`** — headless bindings only: roots, contexts, null-rendering wrappers, store/engine hooks. Never imports `@invana/ui`, draws no application UI. See `packages/canvas-react/CLAUDE.md`.
- **`@invana/canvas-ui`** — the UI kit: `components/` · `toolbars/` · `menus/` · `panels/` (store-connected) · `editors/` (schema editors, controlled + connected wrappers) · `view-panels/` (presentational `*ViewPanel` surfaces) · `shell/` (`GraphCanvasApp`) · `apps/` (`ExplorerApp`, `ModellerApp`, `VisualiserApp`) · `hooks/` (UI-only turnkey). Built on canvas-react's hooks, so it couples to `canvas-store` and is live by default. See `packages/canvas-ui/CLAUDE.md`.

New behaviour/layer/layout ⇒ still ships a schema editor in `canvas-ui/editors/<category>/<surface>/` (`<category>` = `behaviours`/`layers`/`layouts`; high-level/aggregate editors live in the top-level `editor-panels/`, a sibling of `editors/`) — root rule 12. Full plan + move manifest: `docs/ui-consolidation-plan.md`.

### The card / template stack — three layers, don't conflate them

"Composite node" spans three cleanly-separated layers. When something needs changing, change it at the right layer:

1. **Engine primitive** — `CompositeShape` (the `'composite'` shape kind: a borrowed root silhouette + `parts` + `label` children) — the `CompositeSpec` vocabulary lives in `packages/canvas-core/src/specs/`, the drawing in `packages/renderer-pixijs/src/primitives/shapes/CompositeShape.ts`. **Domain-free** — knows nothing about nodes/graphs; the renderer depends on it, not the reverse. Don't move it or leak graph concepts into it.
2. **Template model** — `NodeStructureTemplate` (`SimpleStructure` / `CardStructure` / `FreeformStructure`), styling templates, the `compileFreeform` → `CompositeShapeOption` compiler, and runtime fallback defaults (`BUILT_IN_STRUCTURES`) in `packages/graph/src/template/`. `FreeformStructure` is the designer-authored variant; it **compiles down to a `CompositeSpec`** rendered by layer 1.
3. **Authoring tool** — `@invana/canvas-designer` (above). Headless; emits a `FreeformStructure` JSON. **Ships its own default/starter node templates** (pure `FreeformStructure` JSON — distinct from graph's runtime `BUILT_IN_STRUCTURES`, which are different concerns: authoring presets vs runtime fallbacks). **Node-only today; an edge designer is planned.**

Flow: designer → `FreeformStructure` → `GraphLayer.nodeStructureTemplates` → `compileFreeform` → `CompositeSpec` → `CompositeShape` renders. No separate templates package for now (single runtime consumer; revisit only if a second one appears).

Per-package coding rules → see each package's own `CLAUDE.md`.

---

## Commands

```bash
pnpm install                                    # install all
pnpm build                                      # turbo build (deps first)
pnpm dev                                        # turbo watch
pnpm check-types                                # turbo tsc --noEmit
pnpm lint / pnpm format
pnpm check-release-deps                         # release gate: npm versions only, no file:/link: (run by release.sh + CI; not in lint)
pnpm --filter @invana/canvas build              # single package
pnpm --filter @canvas/storybook dev             # → http://localhost:6006
pnpm --filter @canvas/docs dev                  # → http://localhost:5173
pnpm --filter @canvas/docs build                # build docs site
```

Turbo pipeline: `build` depends on `^build`, outputs `dist/**`. All packages use **tsup** → ESM + `.d.ts` + sourcemaps, `pixi.js` external.

---

## Naming convention

- Official packages: `@invana/<domain>` for cores, `@invana/<domain>-<feature>` for extensions.
- Community packages: `invana-<domain>-<feature>` (unscoped).
- No `plugin` / `plugins` in package names — that's an implementation detail.
- Class suffixes by kind: `*Layer`, `*Behaviour`, `*Layout`, `*Renderer`. (See `docs/architecture-proposal.md` §5.)
- **Toolbar components** (assembled toolbars in `packages/canvas-ui/src/toolbars/`) carry the `*Toolbar` suffix — e.g. `CanvasControlsToolbar`, `GraphToolbar`. The dumb building blocks in `canvas-ui/src/components/` (e.g. `ZoomControls`, `Panel`) do **not** — they're components, not toolbars. (Both live in `@invana/canvas-ui`, the UI kit — see `docs/ui-consolidation-plan.md`; some still physically in `canvas-react` mid-migration.)

---

## Global Coding Rules

> **Never `git commit` or `git push` unless I explicitly ask in the *current* message.** Prior-turn approval does **not** carry forward — each commit/push needs a fresh, explicit request from me. Don't commit as a side-effect of finishing a task, and don't offer to commit unprompted. Staging (`git add`) is only ever a step within a commit I asked for.

1. Don't write code unless we discuss and I give a go ahead.
2. Ask me questions before coding.
3. All new code goes in the active packages listed above.
4. **No drawing-library import outside a backend package.** `pixi.js` / `pixi-viewport` belong to `packages/renderer-pixijs` and nowhere else — not in `@invana/canvas`, not in `@invana/graph`, not in a story. **Likewise no state-library import outside the kernel's adapter**: `zustand` / `immer` belong to `packages/canvas-store` and nowhere else — build stores with `createReactiveStore`, never `createStore` from zustand. Both enforced by `pnpm check-boundaries`.
5. No direct `new Graphics()` / `new Container()` outside `packages/renderer-pixijs/src`. A layer draws by publishing **specs** or through `surface.overlay(...)`; it never constructs a display object.
6. Events go through `canvas.events` (canvas-wide) or `layer.events` (layer-scoped) per `docs/architecture-proposal.md` §2.5 — never raw PixiJS events from outside the engine.
7. Behaviours don't auto-enable. Every behaviour (hover, select, drag, etc.) must be explicitly registered AND enabled by the developer.
8. Cross-layer dependencies are declared as explicit `*LayerId` option fields. Don't infer "the only graph layer".
9. Write TSDoc on all classes, public methods, and non-obvious variables.
10. **Do not write tests for `packages/canvas`.** No test files in that package unless explicitly asked.
11. **Every piece written in canvas ships with its own story, in the same change.** A component, view panel, editor panel, board, hook, layer, behaviour, layout, structure template or graph-layer feature gets a story of its own — one story per file, one file per state that matters (empty, refusal, each level, each mode). Rendering inside a case-study demo (`canvas-demos/…`) does not count: a demo hides the piece's own states. A piece another session is still writing gets its stories from that session. Place it per the namespacing in `apps/storybook/CLAUDE.md` and the path map:
    - component / board → `canvas-ui/{apps,components,editors,view-panels}/<Piece>/`
    - headless board piece or hook → `canvas-react/{board,hooks,behaviours}/`
    - shape → `Canvas/Concepts/Shapes/`
    - connector / anchor / router / pathStyle / marker → `Canvas/Connectors/{Anchors,Routers,PathStyles,ConnectorTypes}/`
    - decoration → `Canvas/Decorations/{Shapes,Connectors}/`
    - effect → `Canvas/Effects/{Shapes,Connectors}/`
    - layer → `Canvas/Layers/` (or `Graph/Layer/` for graph-domain layers)
    - behaviour → `Canvas/Behaviours/` (or `Graph/Behaviours/`)
    - layout → `graph-layouts/<flavour>/` (where `<flavour>` is the package name minus the `graph-layout-` prefix — e.g. `@invana/graph-layout-d3-force` → `graph-layouts/d3-force/`). See `apps/storybook/CLAUDE.md` for the full layout-namespacing rule.
    - graph node/edge feature → `Graph/Nodes/` or `Graph/Edges/`
12. **Every new Behaviour, Layer, or Layout ships a settings editor in `@invana/canvas-ui`.** Its constructor options *are* the editable state of the visualisation (long-term we'll call this "state", not "settings" — a bigger refactor, but that's what it is). So whenever you add a behaviour/layer/layout, add a schema-driven editor for it to the editors package (`packages/canvas-ui/src/editors/<category>/<surface>/` where `<category>` is `behaviours`/`layers`/`layouts` — high-level/aggregate editors go in the top-level `packages/canvas-ui/src/editor-panels/`; follow the `fields.ts` + `mapping.ts` + `<Surface>EditorPanel` pattern). **The class must also declare `override readonly kind = '<surface>'`** — a stable, minification-safe discriminator matching its editor's registry key (the base `Behaviour`/`Layer`/`Layout` declare `readonly kind?: string`). That's what lets domain-free tooling (`CanvasSettingsEditorPanel`) resolve an instance's editor without an `instanceof` map. This is what exposes the visualisation's state to the **Invana building studio** and to stories — every story should be able to surface those editors in the UI via `GraphCanvasApp`. The **controlled** editor stays a pure form (state in → patch out); a thin **connected wrapper** does the store wiring so consumers drop it in with no bridge — apply path `const update = useGraphCanvasUpdate(); update(patch, action?)` → `setOptions` (init-only options remount via the canvas-react wrapper). See `packages/canvas-ui/CLAUDE.md`, `docs/ui-consolidation-plan.md`, and `roadmap.md`.

13. **No hand-rolled CSS in React UI.** Don't write inline `style={{…}}` objects, `CSSProperties` consts, or raw CSS for *static* presentation. Use **`@invana/ui` components** for chrome (`Card`/`CardHeader`/`CardContent`, `Separator`, `Badge`, `Button`, `Alert`, …) and **Tailwind design-token utility classes** via `className` for layout/spacing/type (`flex`, `flex-col`, `gap-4`, `p-4`, `bg-card`, `text-muted-foreground`, `text-xs`, …). The design-kit Tailwind theme is assumed present (it works in Storybook too). The **only** allowed inline `style` is a genuinely **dynamic runtime value Tailwind can't express**: a computed colour (`style={{ background: hex }}`), a cursor / absolute coordinate (`style={{ left: x, top: y }}`), or a prop-driven pixel size (`style={{ width: imageSize }}`). Static `display`/`flex`/`gap`/`padding`/`font`/`colour` literals are violations — convert them. Applies to `@invana/canvas-ui`, `@invana/canvas-react`, `@invana/canvas-designer`, and stories. **Exempt:** the engine roots' canvas-host `<div>` sizing (`Canvas`/`GraphCanvas`/`useCanvasEngine`) — that's structural layout of the render surface, not chrome. `preview-cards.tsx` is the reference for the target style.

14. **When I paste an error log, stack trace, screenshot of a broken render, or otherwise report a bug: diagnose first, then ask before fixing.** Investigate as deeply as you need — grep, read source, run `check-types` / tests, reproduce it in Storybook — then **report the diagnosis and stop**: what's actually wrong, the root cause with `file:line`, why it produces the symptom I showed, and the fix you propose (a sentence or two, not a patch). Then ask for confirmation and **wait** for it. A pasted error is a request to *explain*, not a standing go-ahead to edit — the diagnosis is often the whole deliverable, and a wrong guess applied silently costs more than the question. This is rules 1–2 restated for the debugging path, so the same exception applies: if that same message also says "fix it" / "please fix this" (or I confirm afterwards), land the fix. Read-only investigation never needs permission.

15. **Every feature or fix gets an RFC in `docs/rfcs/` before the code.** When I ask for a new capability or to fix something, write the document first — `docs/rfcs/feat/YYYY-MM-DD-<slug>.md` for a new capability, `docs/rfcs/fix/YYYY-MM-DD-<slug>.md` for something already shipped that behaves wrong — then **summarise it in chat and stop**. I approve it whole, in part ("rows 1–5 only"), or send it back; only then do you implement, and afterwards you update the RFC's `Status`. The format lives in [`docs/rfcs/README.md`](./docs/rfcs/README.md) — read it before writing one. RFCs are **table-first**: they're decision history destined for a knowledge graph, so tables carry the content, prose is capped at a line or two per heading, every row has a stable append-only ID (`S1` / `F3` / `D-2` / `V1`), and every reference to a real thing uses the entity vocabulary (`pkg:` · `file:…#L430` · `sym:` · `story:` · `doc:` · `rfc:` · `dataset:`) rather than English. YAML front matter (`id` · `type` · `status` · `opened`/`decided`/`landed` · `packages` · `relations`) is the machine-readable half. Sections: **symptom (+ what you ruled out) → diagnosis as a causal chain with `file:line` (+ the confirming test) → prior art → fix table (`ID · Kind · Status · File · Change · Effect · Risk · Depends on`) → blast radius, upstream *and* downstream → verification (including a control that works today) → decisions → append-only history.** **Status is per row, not just per RFC** — each fix row is `proposed`/`accepted`/`landed`/`deferred`/`rejected`/`superseded` and each check is `pending`/`pass`/`fail`/`skipped`, because the usual outcome is "rows 1–5 yes, row 6 later"; a rejected row is **kept, never deleted** — the rejection is the record. A fix row is `landed` only when every check covering it passes, and the RFC is `landed` only when every row is `landed`/`rejected`/`superseded`. Two things that are always required: **name the downstream consumers** that could break (packages, stories, published API, serialised state, docs — "various stories" is not a blast radius), and **separate the defect from the dressing** — a change that hides the symptom without removing the cause gets its own row and says so. Check `docs/` first: for several areas the design of record already exists as a `*-plan.md`, and the RFC then scopes the *landing*, not the design. This does not apply to trivial mechanical edits (a rename, a typo, a value tweak I dictate) or to read-only investigation.
16. **At most one `export *` per barrel, and only for the specs vocabulary** (`…/specs`) — every other export is named. Two stars in one barrel silently *omit* colliding names; and a name must never reach a barrel by two routes (explicit + star — the explicit one silently shadows). The surface itself is pinned by `pnpm check-api-surface` (part of `pnpm lint`): it diffs each engine barrel's **built** `.d.ts` export list (stars resolved) against `api/<pkg>.surface.txt`, so any surface change — starred or explicit, addition or deletion — fails until the snapshot is regenerated (`pnpm build && node scripts/check-api-surface.mjs --write`) in the same change. See `docs/rfcs/feat/2026-08-12-star-exports-hide-surface-drift.md`.

### Kernel architecture — `@invana/canvas-store`: `CanvasStore { view, data, events }`

The renderer-free kernel **`@invana/canvas-store`** owns all canvas state **and** the event bus (see `docs/canvas-state-plan.md`, which sequences `docs/reactive-state-store-plan.md` + `docs/store-owns-state-plan.md` + `docs/collaborative-state-plan.md`). Each `Canvas` has **one `CanvasStore`**; **`@invana/canvas` is the pixi renderer over it** — it *writes* to the kernel (behaviours → `store.update`, pixi input → `events`) and *subscribes* to it to render (the renderer is a **pure projection** of state; state changes → re-render). `canvas-react`, the `canvas-ui` editors, and the Designer also read/write **through it**, never their own copy. **State** = the value (`CanvasView` / data records); **store** = the reactive container; **events** = the bus — the store owns its *change* events (its change stream) and is a *source* on `events`; the kernel owns the bus (input/lifecycle/render flow in via the engine).

- **One `CanvasStore { view, data, events }`.** **`view`** (`ReactiveStore<CanvasView>`) = how the visualisation is defined + viewed (layers / behaviours / layouts config, `activeLayout`, templates, theme, selection / hover / camera). **`data`** = a **keyed registry of data sources** (`Record<string, DataStore>` — graph / table / geo …; many view layers may project one source). **`events`** = the `CanvasEventBus` + tap. **Position is a node field inside a data source** (not a top-level compartment), and **groups** (bubble-sets / shaped containers) are a **keyed many-to-many `groups` collection** (`memberIds[]`, not `parentId`) whose encapsulating geometry is *derived* (like a layout, throttled for bubble-sets) — see `docs/canvas-state-plan.md` §3.1.
- **Storage physics is internal to each member, not a third branch.** Small / human-rate state (all of `view`; `data`'s annotations / query refs / counts) → the **reactive store** (immer-backed, observable, syncable). Machine-rate fields (`data`'s node `x`/`y`, bulk payloads, render flags) → **typed-array `ColumnStore` / `GraphStore`**, delivered to the renderer via a **batched, frame-coalesced flush** with targeted per-node re-render — **never** the reactive/immer/CRDT path (which clones at 5–50 ms vs ~10 ns). So the renderer reacts to `CanvasStore` at every scale; the engine just routes position churn through the typed-array fast path. **Positions are derived locally by the layout and never synced.** Camera is an **abstract `{ x, y, zoom }` transform**, throttled / ephemeral — not a `pixi-viewport` handle (renderer-agnostic; pixi is one adapter).
- **Program against the `ReactiveStore<T>` port, not zustand directly.** zustand is one adapter (`packages/canvas-store/src/adapters/zustand.ts` — the *only* zustand importer) behind the same core (`createStoreFromCell`); `createMemoryStore` is a dep-free reference adapter proving the swap. **No `import … from 'zustand'` outside that adapter** — so the backend stays swappable (valtio / nanostores / Yjs-backed for collaboration). **This includes `Layer.state`**: a layer's store is a `ReactiveStore` like every other, so its writes emit patches and history / telemetry / a future CRDT can observe them. Enforced by `pnpm check-boundaries` (the `state` + `immer` boundaries), not just prose — it was prose-only once, and drifted. `@invana/canvas-store` imports **no drawing library**.
- **Writes are declarative patches** (`update(patch, action?)` → `setState` now, a Yjs transaction later; the named `action` powers OTel + CRDT history). **Reads** go through `subscribe` / `useStore(store, selector)` (React via `useSyncExternalStore`). **UI components never keep their own copy** of canvas state — only ephemeral widget state and editor edit-drafts are local.
- **Telemetry is a port decorator** (`withTelemetry`), not a zustand middleware — transfers across the backend swap; scoped to the `view` reactive store, never the bulk data hot path. **The kernel ships the ports, never a vendor SDK**: it declares `tracer` / `meter` / `logger` and no-ops when they're absent. The concrete OpenTelemetry wiring lives in the separate opt-in **`@invana/canvas-telemetry-otel`** — `new Canvas({ telemetry: otelTelemetry({ endpoint, traces, metrics, logging }) })` — so a consumer who wants no observability pulls in no OTel bytes. Don't import `@opentelemetry/*` anywhere else.

---

## TypeScript Config (all packages)

```json
{
  "extends": "@repo/typescript-config/base.json",
  "compilerOptions": { "outDir": "./dist", "rootDir": "./src", "paths": { "@/*": ["./src/*"] } }
}
```
