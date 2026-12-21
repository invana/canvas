# Interface: NodeStylingTemplate

Per-type styling: roles + typography. Every colour is a **pair** — a `*Role`
field (themed, resolved from the active palette) **or** a direct numeric field
(fixed literal). `*Role` wins when both are set.

## Properties

### accent?

> `optional` **accent?**: `number`

***

### accentRole?

> `optional` **accentRole?**: [`ColorRole`](../type-aliases/ColorRole.md)

***

### badges?

> `optional` **badges?**: readonly [`NodeBadgeTemplate`](NodeBadgeTemplate.md)[]

Badges drawn on every node of this type, each one **bound to a field** of
the record rather than decided in advance.

This is the declarative form of a `node: { style: { badges: (n) => … } }`
resolver. [NodeStyle.badges](NodeStyle.md#badges) is a list of already-decided badges, so
a health pill whose text, colour and very existence depend on the record
could only be written as a callback — and a callback cannot be saved,
diffed or edited in the settings panel. A [NodeBadgeTemplate](NodeBadgeTemplate.md) says
the same three things as data: [NodeBadgeTemplate.bind](NodeBadgeTemplate.md#bind) names the
field, [NodeBadgeTemplate.fillLookup](NodeBadgeTemplate.md#filllookup) maps its value to a colour, and
a badge whose bound field is absent is simply not drawn.

Badges **concatenate** rather than override: the layer template's badges,
these, per-node `style.badges` and each active state's overlay all
contribute, deduped by `id` with later precedence winning (see
`GraphLayer.resolveNodeBadges`). Give every template an `id` when a state
overlay needs to replace one.

***

### bg?

> `optional` **bg?**: `number`

***

### bgRole?

> `optional` **bgRole?**: [`ColorRole`](../type-aliases/ColorRole.md)

***

### fill?

> `optional` **fill?**: `number`

***

### fillAlpha?

> `optional` **fillAlpha?**: `number`

Opacity of the **fill only**, `0`–`1`. Default opaque.

Deliberately not the shape's overall opacity: `NodeStyle.bgAlpha` fades the
border with the fill, so a hairline under a low `bgAlpha` all but vanishes.
This compiles onto the fill layer (`{ kind: 'solid', color, alpha }`) and
leaves [strokeAlpha](#strokealpha) to say what the outline does.

The use that motivates it is a **theme-agnostic tint**: a neutral at low
alpha composites against whatever backdrop is behind it, so one value reads
correctly in light *and* dark, where a literal picked for one is wrong in
the other.

**Scope: `simple` structures.** A `card` paints its fill through the
composite root rather than `bgFill`, and takes no alpha yet.

***

### fillLookup?

> `optional` **fillLookup?**: [`ValueLookup`](ValueLookup.md)\<[`TemplateColor`](../type-aliases/TemplateColor.md)\>

Fill from a record field — a frame washed in its model's hue. Wins over
[fillRole](#fillrole) / [fill](#fill) when it resolves. `simple` structures.

***

### fillRole?

> `optional` **fillRole?**: [`ColorRole`](../type-aliases/ColorRole.md)

***

### group?

> `optional` **group?**: [`GroupOptions`](GroupOptions.md)

Render nodes of this type as a **compound group frame** — a container drawn
behind the descendants that point at it via `parentId`. See
[GroupOptions](GroupOptions.md) for the full contract (auto-fit, header band, collapse
semantics).

Why this lives on *styling* rather than on the structure or the binding: the
data says which nodes are children of which (`parentId` is hierarchy, and a
tree has it whether or not anything is drawn round it). Whether that
hierarchy *renders as a frame* is a presentation decision — the same call as
fill and stroke, and one a second styling template can answer differently
for the same skeleton.

Declaring it here is what keeps a group out of `node.style` resolvers: it is
a per-type constant, so it belongs in the per-type template, and a config
that uses it stays serialisable. Equivalent to
`node: { style: { group: (n) => n.type === 'x' ? {…} : undefined } }`,
without the callback.

Presence is the discriminator, exactly as on `NodeStyle.group` — an empty
object still makes the node a frame.

***

### icon?

> `optional` **icon?**: [`TemplateIcon`](../type-aliases/TemplateIcon.md)

An icon drawn inside the node's body. Applies to a `simple` structure (a card
has its own `icon` parts) unless the structure declares `slots.icon: false`.
`named` icons resolve through the layer's `iconSet`.

***

### iconColorLookup?

> `optional` **iconColorLookup?**: [`ValueLookup`](ValueLookup.md)\<[`TemplateColor`](../type-aliases/TemplateColor.md)\>

The [icon](#icon)'s colour from a record field — `{ bind: 'data.hue', categorical: true }` draws each
type's icon in its model's hue. Wins over the icon's own `color` when it resolves. `simple` structures.

***

### label?

> `optional` **label?**: [`LabelStyling`](LabelStyling.md)

***

### name

> **name**: `string`

***

### size?

> `optional` **size?**: `number` \| [`ValueLookup`](ValueLookup.md)\<`number`\>

The node's size, as a flat number or **read off a second field**.

Compiles to [NodeStyle.size](NodeStyle.md#size), which `GraphLayer` applies *after* the
whole template has been resolved and normalises onto whatever shape
survived (`circle` → `radius`, `rect` → a square side, `arc` / `star` →
outer radius with the inner one scaled). That ordering is the point: a type
binding necessarily carries a **structure**, and a structure carries the
shape — so a size declared here *composes with* the skeleton instead of
fighting it, and a second field (`data.complexity`) can drive the radius
while `node.type` still picks the look and the label binding.

Without it, "big dot for a complex module" is only sayable as a
`shape: (n) => …` resolver — and because a binding's structure would
overwrite that shape, the *label* could not be bound either. One field
frees both.

***

### slots?

> `optional` **slots?**: `Record`\<`string`, [`SlotStyling`](SlotStyling.md)\>

Per-slot styling, keyed by slot name (e.g. `title`, `subtitle`, `divider`).

***

### stroke?

> `optional` **stroke?**: `number`

***

### strokeAlpha?

> `optional` **strokeAlpha?**: `number`

Opacity of the border only, `0`–`1`. Default opaque. Sibling of
[fillAlpha](#fillalpha), and `simple`-structure-scoped for the same reason.

***

### strokeDashLookup?

> `optional` **strokeDashLookup?**: [`ValueLookup`](ValueLookup.md)\<readonly \[`number`, `number`\]\>

The border's `[dash, gap]` from a record field — `{ bind: 'data.hidden', map: { true: [4, 4] } }`
draws a World's hidden type as a dashed ring. Solid when it does not resolve. `simple` structures.

***

### strokeLookup?

> `optional` **strokeLookup?**: [`ValueLookup`](ValueLookup.md)\<[`TemplateColor`](../type-aliases/TemplateColor.md)\>

Border from a record field; wins over [strokeRole](#strokerole) / [stroke](#stroke). `simple` structures.

***

### strokeRole?

> `optional` **strokeRole?**: [`ColorRole`](../type-aliases/ColorRole.md)

Border colour — applies to **both** structure kinds: it becomes the shape's
`bgStrokeColor` on a `simple` structure, and the composite silhouette's own
stroke on a `card` (so it traces a custom `frame` too). Defaults to no
border when unset; [strokeWidth](#strokewidth) defaults to `1` on a card and `1.5`
on a simple shape.

***

### strokeWidth?

> `optional` **strokeWidth?**: `number`
