---
id: fix-2026-12-21-the-pinned-panel-crashes-before-its-canvas-is-ready
type: fix
title: The Pinned panel waits for its canvas instead of throwing while it is null
status: landed
opened: 2026-12-21
decided: 2026-12-21
landed: 2026-12-21
packages: [pkg:@invana/canvas-ui]
design_of_record: null
relations:
  - { predicate: caused-by, object: "rfc:feat-2026-12-21-pinning-a-node-also-freezes-it#F6 (the panel's command reads)" }
  - { predicate: relates-to, object: "rfc:feat-2026-12-21-a-board-cannot-narrow-its-nodes-by-their-fields#L3 (found there; FilterViewPanel fixed the same way)" }
---

# The Pinned panel crashes before its canvas is ready

| | |
|---|---|
| **What breaks** | `sym:PinnedViewPanel` docked in a `GraphCanvasApp` `right` region throws "Canvas hooks need a <Canvas> ancestor, or an explicit `canvas` argument" on its first render, and the story's error boundary replaces the whole app with "Oops! something went wrong" |
| **Root cause** | the panel's prop is `canvas: GraphCanvas \| null`, but it hands that `null` to `useCommandStates` before its own null guard; outside a `<Canvas>`, `useResolvedCanvas` throws on `null` |
| **Defect rows** | F1 (the guard); F2 removes the story's workaround; F3 the panel's own stories |
| **Row status** | proposed 0 · accepted 0 · implemented 0 · landed 3 · deferred 0 · rejected 1 |
| **Open decisions** | none: D1 accepted as recommended |

## 1. Symptom

| ID | Observation | Where | Evidence |
|---|---|---|---|
| S1 | A `right` region renders its content before the engine is ready, handing the panel `canvas: null` | `doc:apps/storybook/CLAUDE.md` ("can render before the engine is ready") | the region's `content(ctx)` runs with `ctx.canvas === null` first |
| S2 | `PinnedViewPanel` in that region throws on the first render; the app shows its error boundary | `story:canvas-ui/view-panels/FilterViewPanel/WithOnlyPinned` before its workaround | console: `useResolvedCanvas` ← `useCommandStates` ← the panel; seen while building the Filter panel |
| S3 | The same story now mounts the panel only once `ctx.canvas` exists, a workaround in the story | `file:apps/storybook/stories/canvas-ui/view-panels/FilterViewPanel/WithOnlyPinned.stories.tsx#L46-L47` | `ctx.canvas && <PinnedViewPanel …/>` |
| S4 | In Explorer's rail the panel works | `story:canvas-ui/apps/ExplorerApp/Pinned/Panel` | the rail renders inside the canvas context and only once the engine exists |

| ID | Hypothesis | Verdict | Evidence |
|---|---|---|---|
| R1 | Other view panels have the same flaw | **ruled out** | of the view panels calling a throwing hook (`useCommandStates` · `useSelection`), `FilterViewPanel` already guards (`file:packages/canvas-ui/src/view-panels/filter/FilterViewPanel.tsx#L98-L103`); `ChangesViewPanel` and `ExportViewPanel` type their prop `canvas: Canvas`, so `null` cannot be passed |
| R2 | The toolbars and menus that take `canvas?: Canvas \| null` have it too | ruled out | there `canvas` is an *override* of context; throwing outside a `<Canvas>` is their documented contract (`file:packages/canvas-react/src/hooks/useResolvedCanvas.ts#L6-L16`, "fails loudly") |
| R3 | `useResolvedCanvas` is wrong to throw | ruled out | its loud failure is deliberate: a silent no-op would hide a hook used outside any canvas. The panel, not the hook, promised to accept `null` |
| R4 | Studio hits it | ruled out | Studio opens the panel only through the app rail (S4) |

## 2. Diagnosis

| Step | Mechanism | Evidence | Consequence |
|---|---|---|---|
| 1 | The panel's contract accepts `null` ("The live canvas engine", typed `GraphCanvas \| null`), and the view-panel convention says such a panel handles null-until-ready itself | `file:packages/canvas-ui/src/view-panels/pinned/PinnedViewPanel.tsx#L24` · `doc:apps/storybook/CLAUDE.md` | a host may pass `null` |
| 2 | Its body calls `useCommandStates([...], canvas)` unconditionally | `file:packages/canvas-ui/src/view-panels/pinned/PinnedViewPanel.tsx#L48` | hooks cannot sit behind an early return |
| 3 | `useCommandStates` resolves through `useResolvedCanvas(explicit ?? context)`, which throws when both are null | `file:packages/canvas-react/src/hooks/useCommandStates.ts#L42` · `file:packages/canvas-react/src/hooks/useResolvedCanvas.ts#L17-L26` | outside a `<Canvas>`, `null` throws |
| 4 | The panel's own null guard comes after the hooks, so it never runs for `null` | `file:packages/canvas-ui/src/view-panels/pinned/PinnedViewPanel.tsx#L85` | the guard is dead for the one case it exists for: exactly S2 |

| Test | Action | Result | Inference |
|---|---|---|---|
| T1 | Storybook: the new `PinnedViewPanel` story with the panel in a `right` region, before F1 | before F1: "Oops ! something went wrong" and the console error `Canvas hooks need a <Canvas> ancestor`; after F1: the panel lists Valjean · Javert · Cosette, no error | confirms steps 2–4, and that F1 removes the cause |

## 3. Prior art

| Doc | Relation | Status | What survives |
|---|---|---|---|
| `file:packages/canvas-ui/src/components/StatusSections.tsx#L23-L24` (`MessageStatus` → `MessageStatusLive`) | the pattern | built | an outer component checks `canvas`; an inner one owns the hooks |
| `rfc:feat-2026-12-21-a-board-cannot-narrow-its-nodes-by-their-fields` L3 | found it; same fix for `FilterViewPanel` | landed | the outer / inner split with an `EmptyState` while there is no graph |

## 4. The fix

| ID | Kind | Status | File/target | Change | Effect | Risk | Depends on |
|---|---|---|---|---|---|---|---|
| F1 | defect | landed | `file:packages/canvas-ui/src/view-panels/pinned/PinnedViewPanel.tsx` | `PinnedViewPanel` checks `canvas` and its graph layer first and returns the existing "No graph here" `EmptyState`; the body, hooks included, moves into an inner `PinnedBody` that takes a non-null `GraphCanvas` and `GraphLayer` | `null` renders the empty state, then the panel once the canvas arrives | Low: same props, same output once ready; the inner component is not exported | — |
| F2 | dressing | landed | `file:apps/storybook/stories/canvas-ui/view-panels/FilterViewPanel/WithOnlyPinned.stories.tsx#L46-L47` | drop the `ctx.canvas &&` workaround | the story uses the panel as any host would | Low | F1 |
| F3 | defect | landed | new `apps/storybook/stories/canvas-ui/view-panels/PinnedViewPanel/` : `Docked` (in a `right` region, the state that crashed) and `NoGraphLayer` (a `layerId` that names no layer: the empty state) | the panel's own stories; it had none outside Explorer (rule 11) | Low | F1 |
| F4 | defect | **rejected** | `file:packages/canvas-react/src/hooks/useCommandStates.ts` | let `useCommandStates` accept `null` and return empty states | would fix every caller at once | rejected: it trades the hook's loud failure for silent no-ops across every toolbar and menu that relies on it (R3); one panel broke its own promise, so the panel changes | — |

## 5. Blast radius

| ID | Dependency | Why it matters | Risk if it moves |
|---|---|---|---|
| U1 | `sym:useCommandStates` / `sym:useResolvedCanvas` | unchanged; the panel stops calling them with `null` | none |

| ID | Consumer | Kind | Impact | Action required |
|---|---|---|---|---|
| W1 | `pkg:@invana/canvas-ui` panel catalog `pinned` (Explorer's and Visualiser's rails) | code | none: the rail passes a live canvas | V3 |
| W2 | `story:canvas-ui/apps/ExplorerApp/Pinned/*` (6) | story | unchanged | V3 |
| W3 | `story:canvas-ui/view-panels/FilterViewPanel/WithOnlyPinned` | story | loses its workaround | F2 |
| W4 | Published `PinnedViewPanel` / `PinnedViewPanelProps` | API | unchanged signature; `null` now renders the empty state instead of throwing | release notes (fix) |

## 6. Verification

| ID | Status | Check | Target | Expected | Covers |
|---|---|---|---|---|---|
| V1 | pass | Storybook dark: `PinnedViewPanel/Docked` before F1 (T1), then after | the crash | before: error boundary; after: the panel, no page error | F1, F3 |
| V2 | pass | Storybook: `FilterViewPanel/WithOnlyPinned` without the workaround | F2 | Pinned and Filter both drawn; DUB · ORK listed; no page error | F1, F2 |
| V3 | pass | **control**: `ExplorerApp/Pinned/Panel` | the rail | three pinned rows, *Show all pinned* and *Only pinned* drawn, no error (*Only pinned* not re-driven: its command path is untouched) | F1 |
| V4 | pass | `PinnedViewPanel/NoGraphLayer` | empty state | "No graph here" | F1, F3 |
| V5 | pass | `pnpm build` · `check-types` · `lint` · `check-release-deps` | repo | pass | F1–F3 |

## 7. Decisions

| ID | Question | Options | Recommendation | Status |
|---|---|---|---|---|
| D1 | Where the null guard lives | in the panel (outer / inner split) · in `useCommandStates` (accept `null`) | **in the panel**: it is the one that promised to accept `null`; the hook's loud failure protects every context-resolving toolbar (F4 rejected) | accepted |

## 8. History

| Date | Event | Status | Note |
|---|---|---|---|
| 2026-12-21 | opened from `rfc:feat-2026-12-21-a-board-cannot-narrow-its-nodes-by-their-fields` L3 | proposed | branch `fix/pinned-panel-null-canvas` off `main` @ `b534ec15` |
| 2026-12-21 | approved whole: F1–F3, F4 rejected, D1 as recommended | accepted | |
| 2026-12-21 | F1–F3 built; V1–V5 pass | implemented | Storybook dark 1920×1080: `PinnedViewPanel/Docked` crashed before F1 (T1) and lists the three pinned nodes after; `NoGraphLayer` shows "No graph here"; `FilterViewPanel/WithOnlyPinned` without its workaround lists Dublin and Cork beside the Filter; control `ExplorerApp/Pinned/Panel` unchanged; no page errors. `pnpm build` · `check-types` · `lint` (boundaries, API surface, type icons) · `check-release-deps` pass |
| 2026-12-21 | squash-merged to `main` with every check passing | landed | F1–F3 landed; F4 rejected |
