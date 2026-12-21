# Interface: CollapseExpandOptions

The serialisable subset of `CollapseExpandBehaviourOptions` this editor
produces.

## Properties

### centerDurationMs?

> `readonly` `optional` **centerDurationMs?**: `number`

Length of the re-centre glide, in milliseconds; `0` jumps. Engine default
`300`.

***

### centerOnToggle?

> `readonly` `optional` **centerOnToggle?**: `boolean`

Pan the camera to centre a frame after it opens or closes. Engine default
`false`.

***

### countBadge?

> `readonly` `optional` **countBadge?**: `boolean`

Mark each collapsed frame with a pill showing how many nodes it hides.
Engine default `false`.

***

### countBadgePlacement?

> `readonly` `optional` **countBadgePlacement?**: `CountBadgePlacement`

Where the count badge sits on the frame. Engine default `'top-right'`.

***

### doubleClickToToggle?

> `readonly` `optional` **doubleClickToToggle?**: `boolean`

Double-clicking a group frame toggles it, as well as its `+` / `−` button.
Engine default `true`.

***

### relayoutOnToggle?

> `readonly` `optional` **relayoutOnToggle?**: `boolean`

Re-run the active layout after a frame opens or closes, anchored on the
toggled frame, leaving the camera alone. Engine default `false`.
