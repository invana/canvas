# Interface: NodeBadgeTemplate

A [NodeBadge](NodeBadge.md) whose text, colour and presence are **read off the
record** instead of being fixed at authoring time.

Everything a `NodeBadge` carries — `placement`, `origin`, `shape`, `icon`,
`offsetX`/`offsetY`, `decorations`, `effects`, … — is inherited unchanged.
What this adds is the binding: `bind` names the field, `when*` decides
whether the badge exists at all for a given record, `labelText` interpolates
the value into a string, and the colour fields gain the `*Role` pair + the
two value→colour maps.

`GraphLayer` compiles one of these per node against the live palette, so a
template survives a save, a theme switch and a round trip through
`CanvasSettingsEditorPanel`.

## Extends

- `Omit`\<[`NodeBadge`](NodeBadge.md), `"fill"` \| `"labelText"` \| `"labelColor"` \| `"strokeColor"`\>

## Properties

### alpha?

> `readonly` `optional` **alpha?**: `number`

#### Inherited from

[`NodeBadge`](NodeBadge.md).[`alpha`](NodeBadge.md#alpha)

***

### bind?

> `readonly` `optional` **bind?**: `string`

Dotted path to the field that drives this badge, rooted at the node
(`'data.coverage'`, `'type'`). Omit for a **static** badge that every node
of the type gets.

Presence is the default rule: when `bind` is set and the path resolves to
`undefined` / `null`, the badge is **not drawn**. `0` and `''` are values,
not absences. It is the same rule [CardElementCommon.requires](CardElementCommon.md#requires) applies
to a card element.

***

### decorations?

> `readonly` `optional` **decorations?**: readonly `any`[]

Decorations attached to the badge plate. Each entry is a regular
[NodeDecorationSpec](../type-aliases/NodeDecorationSpec.md) — glow, ring, marching-ants, pulse-ring, etc.
Identity / merge rules match [NodeStyle.decorations](NodeStyle.md#decorations) (id-keyed,
`remove: true` drops earlier same-id entries from base under a state
overlay).

#### Inherited from

[`NodeBadge`](NodeBadge.md).[`decorations`](NodeBadge.md#decorations)

***

### effects?

> `readonly` `optional` **effects?**: [`NodeEffects`](NodeEffects.md)

Effects modulating the badge plate's transform / style each frame
(`shake`, `breathing`, …). Same surface as [NodeStyle.effects](NodeStyle.md#effects).

#### Inherited from

[`NodeBadge`](NodeBadge.md).[`effects`](NodeBadge.md#effects)

***

### fill?

> `readonly` `optional` **fill?**: `number`

Literal plate colour, and the fallback when [fillLookup](#filllookup) matches
nothing.

***

### fillLookup?

> `readonly` `optional` **fillLookup?**: [`ValueLookup`](ValueLookup.md)\<[`TemplateColor`](../type-aliases/TemplateColor.md)\>

Plate colour read off the record — a [ValueLookup](ValueLookup.md) over colours, so a
coverage pill can band its number to green/amber/red and a status chip can
map a string to a colour. Its `bind` defaults to this badge's own
[bind](#bind), so the common case names the field once.

***

### fillRole?

> `readonly` `optional` **fillRole?**: [`ColorRole`](../type-aliases/ColorRole.md)

Themed plate colour (wins over [fill](#fill)).

***

### icon?

> `readonly` `optional` **icon?**: [`ResolvedNodeIcon`](../type-aliases/ResolvedNodeIcon.md)

Vector inset rendered inside the badge plate (glyph / svg / svg-url).
Projects to an extra fill layer stacked on top of the solid plate. A
`named` icon is not accepted here — badges do not resolve names.

#### Inherited from

[`NodeBadge`](NodeBadge.md).[`icon`](NodeBadge.md#icon)

***

### id?

> `readonly` `optional` **id?**: `string`

Stable id within the node, for keyed updates / state-overlay diffing.
When omitted, identity falls back to the badge's position in the
containing `badges[]` array.

#### Inherited from

[`NodeBadge`](NodeBadge.md).[`id`](NodeBadge.md#id)

***

### labelColor?

> `readonly` `optional` **labelColor?**: `number`

Literal label colour.

***

### labelColorRole?

> `readonly` `optional` **labelColorRole?**: [`ColorRole`](../type-aliases/ColorRole.md)

Themed label colour (wins over [labelColor](#labelcolor)).

***

### labelFontSize?

> `readonly` `optional` **labelFontSize?**: `number`

#### Inherited from

[`NodeBadge`](NodeBadge.md).[`labelFontSize`](NodeBadge.md#labelfontsize)

***

### labelText?

> `readonly` `optional` **labelText?**: `string`

Label text, with `{}` standing for the bound value and `{dotted.path}` for
any other field of the record — `'{}%'` on a `data.coverage` binding reads
`87%`. Omit to render the bound value verbatim; a badge with no `bind` and
no `labelText` is a plain plate.

***

### offsetX?

> `readonly` `optional` **offsetX?**: `number`

Pixel offset applied after placement resolution.

#### Inherited from

[`NodeBadge`](NodeBadge.md).[`offsetX`](NodeBadge.md#offsetx)

***

### offsetY?

> `readonly` `optional` **offsetY?**: `number`

#### Inherited from

[`NodeBadge`](NodeBadge.md).[`offsetY`](NodeBadge.md#offsety)

***

### origin?

> `readonly` `optional` **origin?**: [`BadgeOrigin`](../type-aliases/BadgeOrigin.md)

Which point of the badge's own AABB lands at the host anchor.
Default: mirror of `placement` (badge sits fully outside the host edge).
Use `'center'` for the half-overhanging look.

#### Inherited from

[`NodeBadge`](NodeBadge.md).[`origin`](NodeBadge.md#origin)

***

### placement

> `readonly` **placement**: [`BadgePlacement`](../type-aliases/BadgePlacement.md)

Anchor point on the host node's AABB, or an explicit world point.

#### Inherited from

[`NodeBadge`](NodeBadge.md).[`placement`](NodeBadge.md#placement)

***

### shape

> `readonly` **shape**: [`NodeShapeOptions`](../type-aliases/NodeShapeOptions.md)

Pure geometry — any registered [NodeShapeOptions](../type-aliases/NodeShapeOptions.md) kind. Fill /
stroke / alpha come from the flat sugar fields below, mirroring the
`NodeStyle.shape` + `bgFill` split used for node bodies.

#### Inherited from

[`NodeBadge`](NodeBadge.md).[`shape`](NodeBadge.md#shape)

***

### strokeColor?

> `readonly` `optional` **strokeColor?**: `number`

Literal border colour.

***

### strokeColorRole?

> `readonly` `optional` **strokeColorRole?**: [`ColorRole`](../type-aliases/ColorRole.md)

Themed border colour (wins over [strokeColor](#strokecolor)).

***

### strokeWidth?

> `readonly` `optional` **strokeWidth?**: `number`

#### Inherited from

[`NodeBadge`](NodeBadge.md).[`strokeWidth`](NodeBadge.md#strokewidth)

***

### whenEquals?

> `readonly` `optional` **whenEquals?**: `string` \| `number` \| `boolean`

Draw only when the bound value is exactly this.

***

### whenGreaterThan?

> `readonly` `optional` **whenGreaterThan?**: `number`

Draw only when the bound value is strictly greater than this.

***

### whenLessThan?

> `readonly` `optional` **whenLessThan?**: `number`

Draw only when the bound value is strictly less than this.

***

### zIndex?

> `readonly` `optional` **zIndex?**: `number`

#### Inherited from

[`NodeBadge`](NodeBadge.md).[`zIndex`](NodeBadge.md#zindex)
