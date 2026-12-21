# Interface: CanvasView

## Properties

### definition

> **definition**: `object`

"What the visualisation IS" — persisted, converged (a CRDT doc later).

#### activeLayout

> **activeLayout**: `string`

Id of the active layout among [layouts](#definition), or `null`.

#### behaviours

> **behaviours**: `Record`\<`string`, `Record`\<`string`, `unknown`\>\>

Behaviour options keyed by instance id. `enabled` is explicit (rule 7).

#### canvas

> **canvas**: [`CanvasSceneOptions`](../../../canvas-store/src/interfaces/CanvasSceneOptions.md)

Canvas/scene-level config (background, zoom limits, world bounds, …).

#### layers

> **layers**: `Record`\<`string`, `Record`\<`string`, `unknown`\>\>

Layer options keyed by instance id (a rendering layer binds a data source).

#### layoutPreset

> **layoutPreset**: [`CanvasLayoutPreset`](CanvasLayoutPreset.md)

The layout preset the layout, edge and layout-option slices were last set
from, and the options changed over it — `null` when none was applied. The
expanded slices are what take effect; this names them, for the picker,
*Reset to preset* and a replayed walkthrough step.

#### layouts

> **layouts**: `Record`\<`string`, `Record`\<`string`, `unknown`\>\>

Layout options keyed by instance id.

#### pinned

> **pinned**: `Record`\<`string`, readonly `string`[]\>

The **pinned set**: the ids a person pinned, keyed by the graph layer they
belong to. Saved with the board (it is definition, so every viewer sees it
and `exportCanvasState` keeps it). Pinning never moves a node: that is the
position lock, `GraphNode.locked`. An id whose node is not in the data
stays here and is pinned again when the node returns. Write it through
`actions.pinned`.

#### templates

> **templates**: `unknown`[]

Authored node/edge templates (designer output).

#### theme

> **theme**: `Record`\<`string`, `unknown`\>

Theme **config** (registry + active family + mode + accent). The *resolved* theme is derived.

#### toolbars

> **toolbars**: `Record`\<`string`, [`ToolbarSpec`](ToolbarSpec.md)\>

Floating toolbars over the canvas, keyed by panel id. Pure JSON —
items name commands / icons / widgets by string (see [ToolbarSpec](ToolbarSpec.md)).

***

### interaction

> **interaction**: `object`

"The live view onto it" — mostly ephemeral / per-user (Awareness later).

#### camera

> **camera**: `CameraTransform`

Abstract camera transform — renderer-agnostic; throttled/ephemeral.

#### cameraIntent

> **cameraIntent**: `object`

The latest request to frame the camera — `'focus'` (the focus set),
`'visible'` (every visible element) or `'all'` (all content, hidden
included) — or `null` before any. An **intent, not pixels** (RFC D-4):
whoever owns that framing performs it once the canvas settles (the
engine frames `'visible'` / `'all'`, `FocusBehaviour` frames `'focus'`).
`seq` increases on every request, so asking for the same intent twice
frames twice. Recorded as view intent — plain undo steps over it.

##### cameraIntent.intent

> **intent**: [`CameraIntent`](../type-aliases/CameraIntent.md)

##### cameraIntent.seq

> **seq**: `number`

#### focus

> **focus**: `object`

Focal-emphasis: the highlight set + whether the rest is dimmed. O(1) to set;
"muted" is a render-time derivation (`dim && !ids.has(id)`), not a per-node
write (see `canvas-state-plan.md` §7.1B). `null` when no focus is active.

##### focus.dim

> **dim**: `boolean`

##### focus.ids

> **ids**: `ReadonlySet`\<`string`\>

#### hover

> **hover**: `string`

Hovered element id, or `null`.

#### inspect

> **inspect**: `string`

The element whose properties are open (a node or edge id), or `null`.
Written by a playbook step, the assistant or a panel; a property-view
behaviour (`ClickViewBehaviour`) follows it and writes it back when the
user opens or closes one. Recorded as view intent — plain undo steps
over it.

#### raised

> **raised**: `Record`\<`string`, `ReadonlySet`\<`string`\>\>

Elements lifted above their peers, keyed by the **source** that lifted
them (a behaviour id) — so independent sources (hover, selection, …)
never clobber each other's set, and each can be cleared on its own.

The renderer projects the union of every source onto its own paint order
and lowers anything absent from it. That single projection is what keeps
the lift honest: a raise is *derived from state*, not a side effect, so
it self-corrects when the state that motivated it changes (an element
stops being hovered, a frame opens and becomes a backdrop, …). Before,
each behaviour reparented display objects imperatively and tracked what
it had touched privately — nothing could reconcile them, so a stale lift
outranked the whole scene until that behaviour happened to run again.

Ids only: the kernel stays domain-free. What an id *means* (a frame
lifting its contents instead of itself, say) is the renderer's business.

#### selection

> **selection**: `ReadonlySet`\<`string`\>

The semantic selection set (D11 — owned here, not in a behaviour).

#### states

> **states**: `Record`\<`string`, `ReadonlySet`\<`string`\>\>

Visual state sets (highlighted / context-open / …) keyed by state name (presence overlay).

#### transientPins

> **transientPins**: `ReadonlySet`\<`string`\>

Nodes transiently locked during a drag/resize gesture — held against the
layout for the gesture's duration. **Distinct from data `locked`** (the
permanent, synced user flag); these are ephemeral and never synced.

#### viewMode

> **viewMode**: `string`

Active interaction mode — the modeller "tool" (`'select'`, `'add'`,
`'connect'`, `'delete'`, or any string a host defines). Per-user and
ephemeral like the rest of `interaction`. Behaviours opt into following it
through `BehaviourOptions.modes`; commands switch it (`tool.active`).
Seeded from `definition.canvas.defaultViewMode` when a canvas starts.

#### viewModeArgs

> **viewModeArgs**: `Readonly`\<`Record`\<`string`, `string`\>\>

Parameters of the active mode, as plain strings keyed by name — e.g.
`{ nodeKind: 'circle' }` for an "add node" tool. A bag rather than typed
fields so the kernel stays domain-free: what a key means is the
business of whoever reads it (the graph's `tool.nodeKind` command).

***

### runtime

> **runtime**: `object`

Small observable transient status — reactive (UIs react) but **never synced**.

#### layout

> **layout**: `object`

Layout run status — drives spinners / a stop control.

##### layout.activeId

> **activeId**: `string`

The layout id currently executing, or `null`.

##### layout.animate

> **animate**: `boolean`

Whether the run animates its settle (force sim) vs jumps to final positions.

##### layout.progress

> **progress**: `number`

0..1 progress when known (force `alpha`); `null` for one-shot / unknown.

##### layout.running

> **running**: `boolean`

#### message

> **message**: `string`

Transient overlay/status message, or `null`.
