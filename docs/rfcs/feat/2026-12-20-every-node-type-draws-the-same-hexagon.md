---
id: feat-2026-12-20-every-node-type-draws-the-same-hexagon
type: feat
title: Each node type draws its own icon, from a set the canvas ships, with no network
status: accepted
opened: 2026-12-20
decided: 2026-12-20
landed: null
packages: [pkg:@invana/graph, pkg:@invana/canvas-ui]
design_of_record: "Product spec model/spec.md › ontology_type_icons and Studio › Board › Icons (invana-product-docs, docs/shell-decisions @ 2603897); canvas design invana-2026.11-new: Main, Main.circles, md.type-inspect, md.node-tool, worlds (adopted 20 Dec)"
relations:
  - { predicate: depends-on, object: rfc:feat-2026-12-18-the-modeller-board-wears-the-old-chrome }
  - { predicate: relates-to, object: "engine b5d80a4c: icon on every node type an answer carries (invana repo)" }
  - { predicate: manifests-in, object: "Studio model/board.ts · WorldPage.tsx · TypeCard.tsx (invana repo)" }
---

# Every node type draws the same hexagon

| | |
|---|---|
| **Motivation** | The engine now answers each node type's `icon` (a name from a set of 41; null = none). The Modeller's Cards, Circles and Schema already read `data.icon`, but the lens draws a fixed hexagon path, and every bound icon is fetched from `api.iconify.design`, so Studio offline or behind a firewall draws nothing |
| **Design** | Ship the set's shapes in `pkg:@invana/canvas-ui` as plain SVG markup (an `iconSet`), let a simple template read a named icon's name off the record, let a freeform `icon` element draw from the layer's `iconSet` before it falls back to iconify, and wire both into the Modeller presets and the lens. Shrink Circles and the lens to the adopted sizes |
| **Defect rows** | F3 (the lens ignores `data.icon`), F2 (bound icons need the network) |
| **Open decisions** | D1–D5, each with a recommendation |
| **Row status** | proposed 0 · accepted 0 · implemented 13 · landed 0 · deferred 0 · rejected 0 · superseded 1 (F8) |

## 1. Motivation

| ID | Observation | Where | Evidence |
|---|---|---|---|
| S1 | The lens draws a hexagon for every type, whatever `data.icon` holds | `file:packages/canvas-ui/src/apps/modeller/presets.ts#L538-L580` | `icon: { kind: 'svg', pathD: HEXAGON_PATH }`, fixed per styling template |
| S2 | Cards, Circles and Schema bind `data.icon` (fallback `lucide/hexagon`) | `presets.ts#L132` · `presets.ts#L160` · `file:packages/graph/src/template/schemaCard.ts#L103` | CI-2 confirmed: no change needed to *what* they read |
| S3 | A bound icon is always fetched from the network | `file:packages/graph/src/template/compile.ts#L842-L866` | `url: https://api.iconify.design/${id}.svg` |
| S4 | The same lucide name draws different pictures across versions | lucide-react 1.x: `building-2.mjs` re-exports `building-complex` | canvas pins `^0.562.0`; Studio and the kit resolve 1.24 / 1.88 |
| S5 | The kit has no icon picker to build on | `design-kit/packages/forms/src/fields/icon-input.tsx` | a text box with the name's first two letters (CI-4) |

| ID | Hypothesis | Verdict | Evidence |
|---|---|---|---|
| R1 | A new icon primitive is needed | no | `NodeIcon` `named` + `GraphLayerOptions.iconSet` already draw named SVG markup over a `data:` URL, no network: `file:packages/graph/src/layer/GraphLayer.ts#L820-L842` |
| R2 | `iconSetFromLucide` at runtime is enough | no | it renders with the consumer's lucide, so S4's drift reaches the board; and it needs every icon component imported by the app |

## 2. Design

| Step | Mechanism | Evidence | Consequence |
|---|---|---|---|
| 1 | The set's 41 shapes + `hexagon` are generated once from lucide 0.562 into static markup, keyed `lucide/<name>` | S4, R2 | one picture per name in every app; the key matches the `data.icon` ids already in use |
| 2 | The Modeller layers get `iconSet: TYPE_ICON_SET` | `GraphLayerOptions.iconSet` | named icons resolve with no network |
| 3 | A freeform `icon` element whose id the layer's `iconSet` holds draws it as an `svg-url` over the cached `data:` URL; any other id still goes to iconify | S3 | Cards / Circles / Schema draw offline; designer cards and demos that use other iconify ids are unchanged |
| 4 | A simple template's named icon may read its name off the record (`nameBind`), its `name` the fallback | `TemplateIcon` already has `rotationBind` | the lens circle draws `data.icon`, else the hexagon (S1) |
| 5 | Circles and the lens shrink: Circles 60 → 36 px (icon 28 → 20), lens radius 12–30 → 10–16, icon 50% → 60% of the circle; labels keep their size | canvas design `Main.circles`, `worlds` | more of the board is the graph; labels stay legible |

## 3. Prior art

| Doc | Relation | Status | What survives |
|---|---|---|---|
| `rfc:feat-2026-12-18-the-modeller-board-wears-the-old-chrome` F43–F52 | depends-on | F47 implemented (Studio), the rest landed, uncommitted on this branch | the lens (`MODELLER_LENS`, `ModellerLens.tsx`) this RFC edits; F48's `iconColorLookup` colours the new icon |
| `sym:iconSetFromLucide` (`file:packages/canvas-ui/src/shared/iconSet.ts`) | relates-to | shipped | the markup format `iconSet` takes; this RFC ships static markup instead (D2) |

## 4. The fix

| ID | Kind | Status | File/target | Change | Effect | Risk | Depends on |
|---|---|---|---|---|---|---|---|
| F1 | defect | implemented | `pkg:@invana/canvas-ui` new `apps/modeller/typeIcons.ts` (+ a generator script under `scripts/`) | `TYPE_ICON_SET` (`lucide/<name>` → SVG markup, the 41 + `lucide/hexagon`) and `TYPE_ICON_NAMES` (the 41, in the spec's order), generated from lucide 0.562 | one source of the set's pictures for the board, the lens and Studio's picker | medium: new public exports (rule 16 snapshot) | — |
| F2 | defect | implemented | `file:packages/graph/src/template/compile.ts#L842-L866` · `sym:compileFreeform` · `GraphLayer.ts#L858` | `compileFreeform` takes an optional icon resolver; the layer passes one over its `iconSet` (the cached `data:` URL). A known id draws from it; an unknown id keeps the iconify URL | bound icons draw offline when the layer ships them | medium: `compileFreeform`'s signature (public); every freeform card passes through it | — |
| F3 | defect | implemented | `file:packages/graph/src/template/types.ts#L398-L402` (`TemplateIcon`) · the per-type binding in `GraphLayer.ts` | `TemplateIcon` gains `nameBind?: string` for `kind: 'named'`: the name read off the record, `name` when it does not resolve or the set lacks it | a simple node draws a per-record named icon | medium: public type surface | — |
| F4 | defect | implemented | `presets.ts` `MODELLER_LENS` (`lensDot`) | the lens icon becomes `{ kind: 'named', name: 'lucide/hexagon', nameBind: 'data.icon', sizeRatio: 0.6 }`; `HEXAGON_PATH` goes; the lens layer gets `iconSet: TYPE_ICON_SET` | CI-1: the lens draws each type's icon, a hidden type's in `muted` | low | F1, F3 |
| F5 | defect | implemented | `presets.ts` `SCHEMA_DETAIL` (Circles, Cards, Schema layers) | the schema layer gets `iconSet: TYPE_ICON_SET` | Cards / Circles / Schema draw `data.icon` with no network | low | F1, F2 |
| F6 | dressing | implemented | `presets.ts` `labelDot` + `level('labelDot', …)` · `ModellerLens.tsx` `MIN_RADIUS`/`MAX_RADIUS` | Circles: frame 60 → 36, icon 28 → 20 at (8, 8), name under it, level size and spacing to match; lens radius 12–30 → 10–16 | the adopted board sizes; labels unchanged | **not low:** changes how every Circles and lens story looks; layout spacing moves | — |
| F7 | dressing | implemented | `apps/storybook/stories/canvas-ui/apps/ModellerApp/Lens/` · `…/ModellerApp/` · `apps/storybook/stories/graph/Nodes/` | stories (rule 11): `Lens/Icons` (mixed icons, one type with none), `Circles` and `Cards` with mixed icons, `graph/Nodes/NamedIconByData` (F3), `canvas-ui/…/TypeIcons` (every icon of F1); existing Lens/Circles stories re-checked at F6's sizes | each state seen on its own | low | F1–F6 |
| F8 | dressing | superseded | `api/*.surface.txt` | regenerate the API snapshots for F1–F3 | `pnpm check-api-surface` passes | low | F1–F3 |
| F9 | dressing | implemented | `presets.ts#L1-L21` · `ModellerLens.tsx` TSDoc · `typeIcons.ts` | TSDoc: `data.icon` is `lucide/<name>` from `TYPE_ICON_NAMES`; none draws the hexagon | the host knows what to pass | low | F1–F5 |
| F10 | defect | implemented | `file:packages/canvas-ui/src/apps/modeller/ModellerApp.tsx#L318-L347` (`sym:ModellerAddType`) | `ModellerAddType` gains `icons?: readonly TypeIcon[]` and `fallbackIcon?: TypeIcon` (offer an icon while naming), `onIcon?(id, icon: string \| null)` (the host draws the pick on its pending node) and a third `onName` argument, the picked icon's name | a host lets a new type pick its icon while it is named (`md.node-tool`, Studio S3); a host that passes no `icons` sees no change | medium: `ModellerApp`'s public props | F1 |
| F11 | defect | implemented | `ModellerApp.tsx#L1172-L1235` (`ModellerNameField`) | with `icons`, the field draws the kit's `IconInput` (▾ over the card's icon slot, left of the name; *Use the hexagon* clears) beside `InlineNameField`; a pick calls `onIcon` and is kept for `onName` | the ▾ on the new type's icon, as the board draws it | medium: a kit popover over the canvas (portal, z-order) | F10, F12 |
| F12 | defect | implemented | `file:packages/canvas-ui/src/components/InlineNameField.tsx` | `holdOpen?: boolean`: while true a blur neither keeps nor drops (focus moved into the picker's popover) | the field survives opening the picker | medium: shared component; default (`false`) keeps today's blur rule | — |
| F13 | dressing | implemented | `apps/storybook/stories/canvas-ui/apps/ModellerApp/NameIt/` | `NameIt/WithIcon`: place a type, ▾ opens the set, a pick shows on the pending card, Enter names it with the icon; `NameIt/*` without `icons` re-checked (no ▾) | the state seen on its own (rule 11) | low | F10–F12 |
| F14 | dressing | implemented | `ModellerApp.tsx` TSDoc (`addType` table) | the `icons` / `onIcon` / third `onName` argument documented | a host knows the flow | low | F10 |

**F8 superseded:** `check-api-surface` pins only the engine barrels (core, store, canvas); none changed, so there is no snapshot to regenerate (V5).

## 5. Blast radius

| ID | Dependency | Why it matters | Risk if it moves |
|---|---|---|---|
| U1 | `rfc:feat-2026-12-18-the-modeller-board-wears-the-old-chrome` F43–F52 (uncommitted) | F4 and F6 edit the lens it adds | land or commit it first, or the two diffs tangle |
| U2 | lucide-react 0.562 (canvas-ui dev dep) | F1's generator reads it | regenerating on another major can change pictures; F1 pins the output, not the dep |

| ID | Consumer | Kind | Impact | Action required |
|---|---|---|---|---|
| W1 | Studio `model/board.ts`, `WorldPage.tsx` (SI-1) | host | passes `data.icon` as `lucide/<name>`; a null icon is left out | Studio step 5 |
| W2 | Studio type card picker (SI-2/3) and the kit `IconInput` (CI-4) | UI | draws the set from `TYPE_ICON_NAMES` / `TYPE_ICON_SET`, not the kit's own lucide | kit work, D4 |
| W3 | freeform cards and demos with iconify ids (`graph/nodes/composite/*`, `graph-datasets` star schema) | stories | unchanged: their ids are not in the Modeller's `iconSet` | none; V4 is the control |
| W4 | every story of Circles and the lens | stories | look smaller (F6) | re-check in the smoke run |
| W5 | the public surface: `compileFreeform`, `TemplateIcon`, two new canvas-ui exports | API | additive and optional | snapshot (F8) |

## 6. Verification

| ID | Status | Check | Target | Expected | Covers |
|---|---|---|---|---|---|
| V1 | pass | vitest `pkg:@invana/graph` | a freeform icon element with an id in the resolver | an `svg-url` part over the `data:` URL; an id outside it keeps the iconify URL | F2 |
| V2 | pass | vitest `pkg:@invana/graph` | a simple template with `nameBind` | the record's name; a missing or unknown name draws the fallback | F3 |
| V3 | pass | Storybook (canvas-ui has no tests, its `CLAUDE.md`): `story:canvas-ui/apps/ModellerApp/TypeIcons/Set` draws all 41 and the hexagon | `TYPE_ICON_SET`, `TYPE_ICON_NAMES` | 41 names, each with markup, plus `lucide/hexagon`; names match the product spec's set | F1 |
| V4 | pass | Storybook, dark, network off | `story:canvas-ui/apps/ModellerApp/Lens/Icons`, `Circles`, `Cards`; control: a `graph/nodes/composite` card with an iconify id (network on) | each type its own icon, continent the hexagon, no `api.iconify.design` request for a set icon; the control still draws | F2, F4–F7 |
| V5 | pass | `pnpm check-types` · `pnpm build` · `pnpm lint` (incl. `check-boundaries`, `check-api-surface`) · `pnpm check-release-deps` | repo | all pass | F1–F9 |
| V6 | pass | Storybook, dark | `story:canvas-ui/apps/ModellerApp/NameIt/WithIcon`; control: `NameIt` stories without `icons` | ▾ opens the set; a pick shows on the pending card and the field stays open; Enter calls `onName(id, name, 'plane')`; Esc drops; the control draws no ▾ and blurs as today | F10–F13 |
| V7 | pass | `pnpm check-types` · `pnpm build` · `pnpm lint` | repo | all pass | F10–F14 |

## 7. Decisions

| ID | Question | Options | Recommendation | Status |
|---|---|---|---|---|
| D1 | What does a host pass in `data.icon`? | `lucide/<name>` · the bare name | `lucide/<name>`: the ids every template already uses, and an unknown id still has iconify as a fallback | accepted |
| D2 | How are the shapes shipped? | static markup generated from lucide 0.562 · `iconSetFromLucide` at runtime | static: one picture per name whatever lucide the app resolves (S4), and no lucide import at runtime | accepted |
| D3 | `building-2` is an alias in lucide 1.x | keep the name with 0.562's picture · rename in the spec | keep: the engine and spec already use it; the name is a key, the picture is ours | accepted |
| D4 | Where does the picker draw its icons from? | canvas `TYPE_ICON_SET` passed to the kit's `IconInput` (`icons: {name, svg}[]`, search) · the kit's own lucide | canvas's set, so the picker and the board show the same picture; the kit change is its own PR in design-kit, before Studio's SI-2 | accepted |
| D5 | Where does the set live? | `pkg:@invana/canvas-ui` (modeller) · `pkg:@invana/graph` | canvas-ui: it is the Modeller's vocabulary; `graph` stays domain-free and only gains the generic F2/F3 seams | accepted |
| D6 | Who draws the pick on the pending card? | the host (`onIcon`, it owns `data`) · the board patches its pending node | the host: the board never edits `data` (the `onPlace` contract) | accepted |
| D7 | Where does ▾ sit? | over the card's icon slot, left of the name (`md.node-tool`) · after the name | over the icon slot, as the board draws it | accepted |
| D8 | The board cannot import the kit's new `IconInput`: canvas takes `@invana/forms` 0.0.47 from npm and nothing is released | release the kit first · the host passes its picker | the host passes it (`addType.iconPicker(picker)`, a render prop): the board places it and keeps the name field open; Studio passes its kit `IconInput` over `TYPE_ICONS`. F10 lands as `iconPicker` + `onIcon` + a third `onName` argument (not `icons` / `fallbackIcon`); F12 as `keepOpenOnBlurTo(next)`, since a click on the picker blurs the name before a flag could be set | accepted |

## 8. History

| Date | Event | Status | Note |
|---|---|---|---|
| 2026-12-20 | opened | proposed | after the engine landed the icon field (invana b5d80a4c) and the boards were adopted |
| 2026-12-20 | approved whole (rows F1–F9, D1–D5) with the plan `building/node-look-handoff.md` | accepted | |
| 2026-12-20 | F1–F7, F9 built; V1, V2, V4, V5 pass; V3 skipped; F8 superseded | implemented | graph vitest 523 passed; `pnpm check-types` · `pnpm build` · `pnpm lint` (eslint from `packages/eslint-config` on the PATH) · `check-release-deps` pass; V4 dark, iconify blocked: 0 requests from the lens, Circles, Cards, Set and NamedIconByData; the control `SchemaTable` still fetched its 4 |

**What the build taught (2026-12-20)**

| ID | Learned | Where it landed |
|---|---|---|
| L1 | Joining Lucide's elements into one path breaks any later path that opens with a relative `m` (it reads from the previous end), and `points` pair up as x y | `scripts/generate-type-icons.mjs` makes each opening move absolute and pairs polyline points |
| L2 | The Modeller measures a type by its template's box, and ELK keeps ~20 px between the members of a frame, so a 36 px circle let names collide | Circles' box is the name's width (84 × 72) and its silhouette a 36 px circle polygon at the box centre (a polygon is drawn about its own centre) |
| L3 | `IconLookup` (`compileFreeform` / `compileSimple` / `compileIcon`) is the one seam: the layer passes its cached `data:` URLs | `GraphLayer.iconUrl` |
| 2026-12-20 | F10–F14, V6–V7, D6–D7 opened: Studio S3 (pick a new type's icon while it is named) | proposed | the name field is canvas's, so the picker is too |
| 2026-12-20 | F10–F14 built per D8; V6 (WithIcon: field open after the pick, Enter names `Gate` wearing plane; `Kept` control has no picker) and V7 pass | implemented | Studio S3 passes `newTypeIconPicker` |
| 2026-12-21 | V3 pass | implemented | `TypeIcons/Set`, dark, 1920×1080: all 41 and the hexagon drawn in hue and named; `TYPE_ICONS` 41, fallback `hexagon`, 0 of 42 entries with an empty `path`; 0 requests off localhost, 0 page errors |
