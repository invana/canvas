# Interface: StylingViewPanelProps

## Properties

### apply?

> `optional` **apply?**: `boolean`

Paint the patch onto the canvas as it's edited. Default `true`.

The panel applies it as **template field resolvers** on the target
`GraphLayer`, so later-arriving nodes are styled on arrival (see
`useApplyTypeStyling`). Set `false` for a host that renders the patch its
own way, or to show the panel against a canvas it must not touch.

Independent of [onChange](#onchange) — that always fires, because the host still
owns *persisting* the patch.

***

### canvas?

> `optional` **canvas?**: `GraphCanvas`

The live canvas engine — the source of the type list. **Optional**: omit it
inside a `<GraphCanvas>` / `GraphCanvasApp` tree and the panel binds to the
nearest one via `GraphCanvasContext`. Pass it to target a specific instance
from outside that subtree.

***

### className?

> `optional` **className?**: `string`

Class on the panel's root.

***

### emptyText?

> `optional` **emptyText?**: `string`

Shown when the canvas holds no types yet.

***

### layerId?

> `optional` **layerId?**: `string`

GraphLayer id whose types are styled. Default `'graph'`.

***

### onChange

> **onChange**: (`next`) => `void`

Called with the **whole** next patch on every edit; the host persists it.

#### Parameters

##### next

[`TypeStylingPatch`](TypeStylingPatch.md)

#### Returns

`void`

***

### presetColors?

> `optional` **presetColors?**: `ColorPreset`[]

Swatch presets offered in each colour popover. Default `COLOR_PRESETS` —
the same palette every `editors/` colour field offers, so a colour picked
here matches one picked in a style editor.

***

### sizeRange?

> `optional` **sizeRange?**: \[`number`, `number`\]

Smallest / largest node size offered. Defaults `4` / `64`.

***

### value

> **value**: [`TypeStylingPatch`](TypeStylingPatch.md)

The current styling — controlled.

***

### widthRange?

> `optional` **widthRange?**: \[`number`, `number`\]

Smallest / largest edge width offered. Defaults `0.5` / `12`.
