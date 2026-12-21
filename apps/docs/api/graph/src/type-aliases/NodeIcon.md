# Type Alias: NodeIcon

> **NodeIcon** = \{ `alpha?`: `number`; `anchor?`: [`SpecStore`](../../../canvas/src/variables/SpecStore.md); `char`: `string`; `color?`: `number`; `fontFamily?`: `string`; `fontStyle?`: `"normal"` \| `"italic"`; `fontWeight?`: `number` \| `string`; `kind`: `"glyph"`; `rotation?`: `number`; `sizeRatio?`: `number`; \} \| \{ `alpha?`: `number`; `anchor?`: [`SpecStore`](../../../canvas/src/variables/SpecStore.md); `color?`: `number`; `kind`: `"svg"`; `pathD`: `string`; `rotation?`: `number`; `sizeRatio?`: `number`; `strokeWidth?`: `number`; `viewBox?`: \{ `height`: `number`; `width`: `number`; \}; \} \| \{ `alpha?`: `number`; `anchor?`: [`SpecStore`](../../../canvas/src/variables/SpecStore.md); `color?`: `number`; `kind`: `"svg-url"`; `rotation?`: `number`; `sizeRatio?`: `number`; `strokeWidth?`: `number`; `url`: `string`; `viewBox?`: \{ `height`: `number`; `width`: `number`; \}; \} \| \{ `alpha?`: `number`; `anchor?`: [`SpecStore`](../../../canvas/src/variables/SpecStore.md); `color?`: `number`; `kind`: `"named"`; `name`: `string`; `rotation?`: `number`; `sizeRatio?`: `number`; `strokeWidth?`: `number`; \}

Vector inset rendered inside a node's body — glyph (font codepoint), SVG
path, SVG by URL, or an icon **by name** from the layer's
[GraphLayerOptions.iconSet](../interfaces/GraphLayerOptions.md#iconset). Kept structured (discriminated union)
because each kind carries different required params.

`rotation` (every kind) turns the icon about its own centre, in **radians,
clockwise from up**; the node's label and silhouette are not rotated. A
styling template can bind it to a record field instead — see
`TemplateIcon` (`rotationBind`).

## Union Members

### Type Literal

\{ `alpha?`: `number`; `anchor?`: [`SpecStore`](../../../canvas/src/variables/SpecStore.md); `char`: `string`; `color?`: `number`; `fontFamily?`: `string`; `fontStyle?`: `"normal"` \| `"italic"`; `fontWeight?`: `number` \| `string`; `kind`: `"glyph"`; `rotation?`: `number`; `sizeRatio?`: `number`; \}

***

### Type Literal

\{ `alpha?`: `number`; `anchor?`: [`SpecStore`](../../../canvas/src/variables/SpecStore.md); `color?`: `number`; `kind`: `"svg"`; `pathD`: `string`; `rotation?`: `number`; `sizeRatio?`: `number`; `strokeWidth?`: `number`; `viewBox?`: \{ `height`: `number`; `width`: `number`; \}; \}

***

### Type Literal

\{ `alpha?`: `number`; `anchor?`: [`SpecStore`](../../../canvas/src/variables/SpecStore.md); `color?`: `number`; `kind`: `"svg-url"`; `rotation?`: `number`; `sizeRatio?`: `number`; `strokeWidth?`: `number`; `url`: `string`; `viewBox?`: \{ `height`: `number`; `width`: `number`; \}; \}

***

### Type Literal

\{ `alpha?`: `number`; `anchor?`: [`SpecStore`](../../../canvas/src/variables/SpecStore.md); `color?`: `number`; `kind`: `"named"`; `name`: `string`; `rotation?`: `number`; `sizeRatio?`: `number`; `strokeWidth?`: `number`; \}

#### alpha?

> `readonly` `optional` **alpha?**: `number`

#### anchor?

> `readonly` `optional` **anchor?**: [`SpecStore`](../../../canvas/src/variables/SpecStore.md)

#### color?

> `readonly` `optional` **color?**: `number`

#### kind

> `readonly` **kind**: `"named"`

An icon by **name**, looked up in [GraphLayerOptions.iconSet](../interfaces/GraphLayerOptions.md#iconset)
(name → SVG markup) and drawn as an `svg-url` inset. Plain data — a saved
visualisation carries its icons and needs no network. An unknown name
draws nothing and warns once per name.

#### name

> `readonly` **name**: `string`

#### rotation?

> `readonly` `optional` **rotation?**: `number`

#### sizeRatio?

> `readonly` `optional` **sizeRatio?**: `number`

#### strokeWidth?

> `readonly` `optional` **strokeWidth?**: `number`
