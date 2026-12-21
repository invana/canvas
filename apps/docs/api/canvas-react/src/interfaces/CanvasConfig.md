# Interface: CanvasConfig

Per-instance options keyed by id. Each value is the instance's own option bag.

## Properties

### activeLayout?

> `optional` **activeLayout?**: `string`

Id of the active layout among [layouts](#layouts). A graph runs one at a time.
`Canvas.runLayout(id)` applies it; a domain facade (e.g. `GraphCanvas`)
auto-runs it when the target layer's data changes.

***

### behaviours?

> `optional` **behaviours?**: `Record`\<`string`, `Record`\<`string`, `unknown`\>\>

Behaviour options keyed by the behaviour's id.

***

### defaultViewMode?

> `optional` **defaultViewMode?**: `string`

The interaction mode (`view.interaction.viewMode` — the modeller "tool") a
canvas **starts** in. Stored as `definition.canvas.defaultViewMode`, and
applied to the live mode only by the first config that carries it, so a
later `update` never yanks the user out of the tool they picked. Behaviours
with `modes` follow the live mode. Absent = `'select'`.

***

### entrance?

> `optional` **entrance?**: `object`

Fade the canvas's **world** content in once, the first time it is worth
showing, instead of cutting from blank to complete. Absent (the default) is
today's behaviour and costs nothing.

This is one alpha tween on the world surfaces — not a per-item effect — so
it works for any content (graph, ER diagram, map) and its cost does not
grow with the number of items. Screen-fixed layers are excluded: overlay
chrome blinking in reads as a glitch, not as an arrival. For a *staggered*
per-item sweep, reach for `@invana/graph`'s `EntranceBehaviour` instead;
the two are independent and composable.

### When it plays

Once per canvas, on the first frame worth showing — with [fitOnLoad](#fitonload),
the first fit (the moment the camera has framed real positions); otherwise
the first data flush. The world surfaces are held at alpha 0 from the moment
this config lands until then, so nothing paints at full opacity first. A
bounded grace period releases the fade regardless, so a canvas whose trigger
never arrives can never stay invisible.

Init-only, and pure JSON.

#### durationMs?

> `optional` **durationMs?**: `number`

Fade length in ms. Default `320`.

#### easing?

> `optional` **easing?**: [`EasingName`](../../../canvas/src/type-aliases/EasingName.md)

Named easing curve. Default `'easeOutCubic'`.

#### kind

> **kind**: `"fade"`

The only entrance kind today: a straight opacity fade.

***

### fitAnimation?

> `optional` **fitAnimation?**: `object`

Ease the **first** auto-fit instead of snapping to it, so the view glides
into frame. Absent (the default) keeps today's instant fit.

Only the first fit of a canvas's life is eased. The auto-fitter re-fits as
a layout runs, and easing each of those would turn a settling graph into a
chase; and once the user has touched the camera, any camera write of ours
is already on thin ice (see the rejected `fitOnResize`, `D7`). A user pan or
zoom mid-glide cancels it outright.

Requires [fitOnLoad](#fitonload) — there is no first auto-fit without it.
Init-only, and pure JSON: the easing is a **name**, never a function.

#### durationMs?

> `optional` **durationMs?**: `number`

Glide length in ms. Default `400`.

#### easing?

> `optional` **easing?**: [`EasingName`](../../../canvas/src/type-aliases/EasingName.md)

Named easing curve. Default `'easeOutCubic'`.

***

### fitOnLoad?

> `optional` **fitOnLoad?**: `boolean`

Fit the camera to content **once on load**, so the drawing is centred when it
first appears — independent of any layout. The engine fits the union of its
world layers' bounds once, after the viewport has its real size and (when an
[activeLayout](#activelayout) is set) that layout has settled. Default `false`
(opt-in). Init-only: read when the canvas initialises.

***

### layers?

> `optional` **layers?**: `Record`\<`string`, `Record`\<`string`, `unknown`\>\>

Layer options keyed by the layer's id.

***

### layoutPreset?

> `optional` **layoutPreset?**: [`CanvasLayoutPreset`](../../../canvas/src/interfaces/CanvasLayoutPreset.md)

A layout preset by id, and the options changed over its defaults
(`definition.layoutPreset`); `null` clears it. The base canvas only records
it. A `GraphCanvas` expands it in the same write into the `activeLayout`,
`layouts` and edge-shape slices that take effect — so a preset in a
declarative config, an import or a walkthrough step acts just as
`GraphCanvas.applyLayoutPreset` does.

***

### layouts?

> `optional` **layouts?**: `Record`\<`string`, `Record`\<`string`, `unknown`\>\>

Layout options keyed by the layout's id.

***

### toolbars?

> `optional` **toolbars?**: `Record`\<`string`, [`ToolbarSpec`](../../../canvas/src/interfaces/ToolbarSpec.md) \| `null`\>

Floating toolbars over the canvas, keyed by toolbar id. In `Canvas.update`
each spec **replaces** that toolbar whole; `null` removes it. Defaults and
overrides combine by item key before that, through mergeConfig.
Pure JSON — items name commands / icons / widgets by string. See
`ToolbarSpec` and `Canvas.commands`.
