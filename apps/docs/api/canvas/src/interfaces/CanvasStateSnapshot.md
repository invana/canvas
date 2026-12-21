# Interface: CanvasStateSnapshot

The full, self-contained JSON document describing a canvas — everything a
fresh (structurally identical) canvas needs to re-render the same scene:

- **`view.definition`** — "what it IS": scene options, layer/behaviour/layout
  options, `activeLayout`, authored templates, theme config. (styling lives
  inside the per-layer options + templates.)
- **`view.interaction`** — "the live view": selection, hover, camera, focus,
  view states, view mode.
- **`data`** — each data-owning layer's bulk records (nodes/edges with
  positions), keyed by layer id.

Serialise with [exportCanvasState](../functions/exportCanvasState.md); restore with [importCanvasState](../functions/importCanvasState.md).
`runtime` (transient layout/message status) is intentionally omitted — it is
never persisted.

## Properties

### data

> **data**: `Record`\<`string`, `unknown`\>

Per-layer bulk data keyed by layer id (only layers that implement [DataSerializableLayer](DataSerializableLayer.md)).

***

### version

> **version**: `number`

Envelope schema version — see [CANVAS\_STATE\_VERSION](../variables/CANVAS_STATE_VERSION.md).

***

### view

> **view**: `object`

#### definition

> **definition**: `object`

##### definition.activeLayout

> **activeLayout**: `string`

Id of the active layout among [layouts](#view), or `null`.

##### definition.behaviours

> **behaviours**: `Record`\<`string`, `Record`\<`string`, `unknown`\>\>

Behaviour options keyed by instance id. `enabled` is explicit (rule 7).

##### definition.canvas

> **canvas**: [`CanvasSceneOptions`](../../../canvas-store/src/interfaces/CanvasSceneOptions.md)

Canvas/scene-level config (background, zoom limits, world bounds, …).

##### definition.layers

> **layers**: `Record`\<`string`, `Record`\<`string`, `unknown`\>\>

Layer options keyed by instance id (a rendering layer binds a data source).

##### definition.layoutPreset

> **layoutPreset**: [`CanvasLayoutPreset`](CanvasLayoutPreset.md)

The layout preset the layout, edge and layout-option slices were last set
from, and the options changed over it — `null` when none was applied. The
expanded slices are what take effect; this names them, for the picker,
*Reset to preset* and a replayed walkthrough step.

##### definition.layouts

> **layouts**: `Record`\<`string`, `Record`\<`string`, `unknown`\>\>

Layout options keyed by instance id.

##### definition.pinned

> **pinned**: `Record`\<`string`, readonly `string`[]\>

The **pinned set**: the ids a person pinned, keyed by the graph layer they
belong to. Saved with the board (it is definition, so every viewer sees it
and `exportCanvasState` keeps it). Pinning never moves a node: that is the
position lock, `GraphNode.locked`. An id whose node is not in the data
stays here and is pinned again when the node returns. Write it through
`actions.pinned`.

##### definition.templates

> **templates**: `unknown`[]

Authored node/edge templates (designer output).

##### definition.theme

> **theme**: `Record`\<`string`, `unknown`\>

Theme **config** (registry + active family + mode + accent). The *resolved* theme is derived.

##### definition.toolbars

> **toolbars**: `Record`\<`string`, [`ToolbarSpec`](ToolbarSpec.md)\>

Floating toolbars over the canvas, keyed by panel id. Pure JSON —
items name commands / icons / widgets by string (see [ToolbarSpec](ToolbarSpec.md)).

#### interaction

> **interaction**: [`CanvasInteractionSnapshot`](CanvasInteractionSnapshot.md)
