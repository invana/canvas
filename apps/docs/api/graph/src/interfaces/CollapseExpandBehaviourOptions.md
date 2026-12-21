# Interface: CollapseExpandBehaviourOptions

## Extends

- [`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md)

## Properties

### centerDurationMs?

> `optional` **centerDurationMs?**: `number`

How long the [centerOnToggle](#centerontoggle) pan glides for, in milliseconds.
Default `300`, eased out. `0` jumps straight to the frame.

The frame itself changes size in a single frame, so an instant re-centre
lands in that same frame and the whole scene jumps with it — hundreds of
pixels when the frame sat near the edge of the view. Gliding lets the eye
follow the frame to the centre. Any pan or zoom by the user during the
glide cancels it.

***

### centerOnToggle?

> `optional` **centerOnToggle?**: `boolean`

Pan the camera to centre the frame after it opens or closes. Default
`false` — the camera stays put, so the frame stays where the user
clicked it.

Opt in when frames are large enough that closing one pulls its toggle far
from where the user left it; the pan then glides over
[centerDurationMs](#centerdurationms). Zoom is untouched; this is a pan only.

***

### countBadge?

> `optional` **countBadge?**: `boolean`

Mark each collapsed frame with a small pill showing how many nodes it
hides, like a notification count. Default `false`.

Coloured from the active theme (`accent` fill, `surface` text, `cardBg`
ring) and re-coloured on every theme change. Applies to every group frame
in the target layer, however it was collapsed — by this behaviour, by a
dataset's `states: ['collapsed']`, or by code — and disappears when the
frame opens, when the frame is itself hidden inside a collapsed parent,
or when the behaviour is disabled.

The pill is written into the frame's `style.badges` under
[COLLAPSED\_COUNT\_BADGE\_ID](../variables/COLLAPSED_COUNT_BADGE_ID.md), next to any badges the frame already
declares. For the count as centred text instead, use
`GroupOptions.showCollapsedCount`.

***

### countBadgePlacement?

> `optional` **countBadgePlacement?**: [`BadgePlacement`](../type-aliases/BadgePlacement.md)

Which corner or edge of the collapsed frame the [countBadge](#countbadge) pill
sits on. The pill is centred on that point, so it hangs half over the
frame's edge. Default `'top-right'`.

***

### doubleClickToToggle?

> `optional` **doubleClickToToggle?**: `boolean`

Double-clicking a group frame toggles it, as a second route to the same
flip the `+` / `−` button performs. Default `true`.

The target is the frame itself, anywhere it is the topmost thing under the
pointer — its tab, its padding, the gaps between its members. A
double-click that lands on a **member node** belongs to that node and is
ignored here (the renderer's hit test ranks by z-index, and an expanded
frame deliberately paints *under* its children). Double-clicking a
collapsed frame re-opens it.

***

### enabled?

> `optional` **enabled?**: `boolean`

Default `false` — the developer explicitly enables.

#### Inherited from

[`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md).[`enabled`](../../../canvas/src/interfaces/BehaviourOptions.md#enabled)

***

### id

> **id**: `string`

#### Inherited from

[`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md).[`id`](../../../canvas/src/interfaces/BehaviourOptions.md#id)

***

### modes?

> `optional` **modes?**: readonly `string`[]

Interaction modes (`view.interaction.viewMode` values) this behaviour is live
in. Omitted = every mode. An enabled behaviour outside its modes is
suspended — its `onDisable` runs, `enabled` is unchanged — and resumes when
the mode comes back. E.g. `modes: ['connect']` on an edge-drawing behaviour
makes the modeller's Connect tool switch it on and off with no host wiring.
A `'!'` entry excludes a mode: `modes: ['!hand']` is live in every mode but
`'hand'`. Positive and `'!'` entries combine — listed modes, minus the
excluded ones.

#### Inherited from

[`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md).[`modes`](../../../canvas/src/interfaces/BehaviourOptions.md#modes)

***

### relayoutOnToggle?

> `optional` **relayoutOnToggle?**: `boolean`

Re-run the canvas's active layout after a frame opens or closes. Default
`false`.

A toggle on its own only swaps the frame's geometry: closing one leaves its
old footprint empty, and opening one whose neighbours have since moved in
lands its members on top of them. With this on, the graph re-flows with
the layout's own transition, **anchored on the toggled frame** — it stays
where the user clicked it and everything else moves around it — and the
camera is left alone (the run carries `preserveCamera`, so no fitter
re-frames the view). Off by default because it moves nodes the user may
have placed by hand.

***

### shortcuts?

> `optional` **shortcuts?**: readonly `string`[]

Gesture identifiers this behaviour claims. Used by `BehaviourRegistry`
for conflict warnings. Format is convention-free (`'shift+drag'`,
`'wheel+ctrl'`, `'rclick'`); registries match strings as-is.

#### Inherited from

[`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md).[`shortcuts`](../../../canvas/src/interfaces/BehaviourOptions.md#shortcuts)

***

### targetLayerId

> **targetLayerId**: `string`

Required — the `GraphLayer` id this behaviour drives.

#### Overrides

[`BehaviourOptions`](../../../canvas/src/interfaces/BehaviourOptions.md).[`targetLayerId`](../../../canvas/src/interfaces/BehaviourOptions.md#targetlayerid)
