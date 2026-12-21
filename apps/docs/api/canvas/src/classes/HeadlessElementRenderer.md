# Class: HeadlessElementRenderer

An `IElementRenderer` that tracks which ids exist and their specs, and
answers geometry from the spec alone. Enough for a layer test to assert that
elements were mounted, moved and removed.

## Implements

- [`IElementRenderer`](../interfaces/IElementRenderer.md)

## Constructors

### Constructor

> **new HeadlessElementRenderer**(): `HeadlessElementRenderer`

#### Returns

`HeadlessElementRenderer`

## Properties

### connectors

> `readonly` **connectors**: `Set`\<`string`\>

***

### displayOverrides

> `readonly` **displayOverrides**: `Map`\<`string`, [`ShapeDisplayOverride`](../interfaces/ShapeDisplayOverride.md)\>

Display overrides by shape id — recorded so a test can assert what a
behaviour asked to draw. Nothing is drawn, and positions stay logical.

***

### events

> `readonly` **events**: [`EventEmitter`](EventEmitter.md)\<[`PrimitivesRendererEventMap`](../../../renderer-pixijs/src/interfaces/PrimitivesRendererEventMap.md)\>

Element-scoped pointer events — `shape:click`, `connector:pointerover`,
`shape:partcontextmenu`, … Canvas-wide input goes on the kernel bus; this
channel is per-renderer because the payloads name elements it owns.

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`events`](../interfaces/IElementRenderer.md#events)

***

### labelSizePolicies

> `readonly` **labelSizePolicies**: `Record`\<[`LabelSizeTarget`](../type-aliases/LabelSizeTarget.md), [`LabelSizePolicy`](../interfaces/LabelSizePolicy.md) \| `null`\>

The label-size policy last pushed per target — recorded for assertions.

***

### shapeKinds

> `readonly` **shapeKinds**: `Set`\<`string`\>

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`shapeKinds`](../interfaces/IElementRenderer.md#shapekinds)

***

### shapes

> `readonly` **shapes**: `Map`\<`string`, \{ `kind`: `string`; `x`: `number`; `y`: `number`; \}\>

***

### textHidden

> `readonly` **textHidden**: `Set`\<`string`\>

Ids whose text the LOD channel has hidden (`setShapeTextVisible` /
`setConnectorTextVisible` with `false`) — recorded so a behaviour test can
assert what a text LOD asked for.

## Methods

### addConnector()

> **addConnector**(`id`): `void`

#### Parameters

##### id

`string`

#### Returns

`void`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`addConnector`](../interfaces/IElementRenderer.md#addconnector)

***

### addShape()

> **addShape**(`id`, `spec`): `void`

#### Parameters

##### id

`string`

##### spec

###### kind

`string`

###### x?

`number`

###### y?

`number`

#### Returns

`void`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`addShape`](../interfaces/IElementRenderer.md#addshape)

***

### boundsOfSpec()

> **boundsOfSpec**(`spec`): [`Rect`](../../../renderer-pixijs/src/interfaces/Rect.md)

Pure geometry, answered for real: the kernel's spec-geometry covers every
built-in kind, so a headless canvas measures node footprints exactly like
a drawing backend would (`GraphLayer.boundsOfNode`, minimap estimates,
ELK size queries — and `getBounds()`'s store-derived fit box — all work
with no GPU). `undefined` only for unregistered third-party kinds.

#### Parameters

##### spec

###### kind

`string`

#### Returns

[`Rect`](../../../renderer-pixijs/src/interfaces/Rect.md)

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`boundsOfSpec`](../interfaces/IElementRenderer.md#boundsofspec)

***

### clearShapeDisplayOverrides()

> **clearShapeDisplayOverrides**(): `void`

Clear every display override this renderer holds. Same re-routing caveat
as [setShapeDisplayOverride](../interfaces/IElementRenderer.md#setshapedisplayoverride).

#### Returns

`void`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`clearShapeDisplayOverrides`](../interfaces/IElementRenderer.md#clearshapedisplayoverrides)

***

### collapsedShapeSpec()

> **collapsedShapeSpec**(): `undefined`

#### Returns

`undefined`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`collapsedShapeSpec`](../interfaces/IElementRenderer.md#collapsedshapespec)

***

### connectorGeometryUnchanged()

> **connectorGeometryUnchanged**(): `boolean`

#### Returns

`boolean`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`connectorGeometryUnchanged`](../interfaces/IElementRenderer.md#connectorgeometryunchanged)

***

### cull()

> **cull**(): `void`

#### Returns

`void`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`cull`](../interfaces/IElementRenderer.md#cull)

***

### destroy()

> **destroy**(): `void`

Release everything this device holds.

Called by whoever *owns* the device. A layer that received its renderer
from `surface.primitives` does **not** own it — the surface does, and
destroys it in `ISurface.destroy()`. Calling it from both places is a
double-free.

#### Returns

`void`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`destroy`](../interfaces/IElementRenderer.md#destroy)

***

### fitShapeSpecToContent()

> **fitShapeSpecToContent**(): `undefined`

#### Returns

`undefined`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`fitShapeSpecToContent`](../interfaces/IElementRenderer.md#fitshapespectocontent)

***

### getConnectorPolyline()

> **getConnectorPolyline**(): `null`

#### Returns

`null`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`getConnectorPolyline`](../interfaces/IElementRenderer.md#getconnectorpolyline)

***

### getDecoration()

> **getDecoration**(): `undefined`

#### Returns

`undefined`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`getDecoration`](../interfaces/IElementRenderer.md#getdecoration)

***

### getDecorationWorldBounds()

> **getDecorationWorldBounds**(): `null`

#### Returns

`null`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`getDecorationWorldBounds`](../interfaces/IElementRenderer.md#getdecorationworldbounds)

***

### getShapeCenter()

> **getShapeCenter**(): `null`

Visual centre of a shape — its bounds' midpoint, not its origin.

#### Returns

`null`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`getShapeCenter`](../interfaces/IElementRenderer.md#getshapecenter)

***

### getShapeKind()

> **getShapeKind**(`id`): `string`

#### Parameters

##### id

`string`

#### Returns

`string`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`getShapeKind`](../interfaces/IElementRenderer.md#getshapekind)

***

### getShapePosition()

> **getShapePosition**(`id`): `object`

#### Parameters

##### id

`string`

#### Returns

`object`

##### x

> **x**: `number`

##### y

> **y**: `number`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`getShapePosition`](../interfaces/IElementRenderer.md#getshapeposition)

***

### getShapeWorldBounds()

> **getShapeWorldBounds**(): `null`

#### Returns

`null`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`getShapeWorldBounds`](../interfaces/IElementRenderer.md#getshapeworldbounds)

***

### hasConnector()

> **hasConnector**(`id`): `boolean`

#### Parameters

##### id

`string`

#### Returns

`boolean`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`hasConnector`](../interfaces/IElementRenderer.md#hasconnector)

***

### hasShape()

> **hasShape**(`id`): `boolean`

#### Parameters

##### id

`string`

#### Returns

`boolean`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`hasShape`](../interfaces/IElementRenderer.md#hasshape)

***

### hitTest()

> **hitTest**(): `null`

#### Returns

`null`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`hitTest`](../interfaces/IElementRenderer.md#hittest)

***

### isTextVisible()

> **isTextVisible**(`id`): `boolean`

What the text-LOD channel last asked for this shape or connector (`true`
when a display override's `showText` forces it on); `false` for an unknown
id. Lets label collision ignore labels LOD has hidden, so an invisible
label never blocks a visible one.

#### Parameters

##### id

`string`

#### Returns

`boolean`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`isTextVisible`](../interfaces/IElementRenderer.md#istextvisible)

***

### measureLabel()

> **measureLabel**(): `null`

Text metrics. Backend-provided on purpose — SDF and canvas-2d metrics
genuinely disagree, so this is the `measureText` seam (§5), not a geometry
answer the engine could compute.

#### Returns

`null`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`measureLabel`](../interfaces/IElementRenderer.md#measurelabel)

***

### moveShape()

> **moveShape**(`id`, `x`, `y`): `void`

#### Parameters

##### id

`string`

##### x

`number`

##### y

`number`

#### Returns

`void`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`moveShape`](../interfaces/IElementRenderer.md#moveshape)

***

### reanchorAllConnectors()

> **reanchorAllConnectors**(): `void`

#### Returns

`void`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`reanchorAllConnectors`](../interfaces/IElementRenderer.md#reanchorallconnectors)

***

### registerShape()

> **registerShape**(`kind`): `void`

Teach this backend a new element kind. The spec vocabulary stays open —
`containsSpec` / `boundsOfSpec` return `undefined` for kinds they don't
know, and picking falls back to asking the instance.

#### Parameters

##### kind

`string`

#### Returns

`void`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`registerShape`](../interfaces/IElementRenderer.md#registershape)

***

### reindexScaledShapeHits()

> **reindexScaledShapeHits**(): `void`

#### Returns

`void`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`reindexScaledShapeHits`](../interfaces/IElementRenderer.md#reindexscaledshapehits)

***

### removeBadge()

> **removeBadge**(): `void`

#### Returns

`void`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`removeBadge`](../interfaces/IElementRenderer.md#removebadge)

***

### removeConnector()

> **removeConnector**(`id`): `void`

#### Parameters

##### id

`string`

#### Returns

`void`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`removeConnector`](../interfaces/IElementRenderer.md#removeconnector)

***

### removeShape()

> **removeShape**(`id`): `void`

#### Parameters

##### id

`string`

#### Returns

`void`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`removeShape`](../interfaces/IElementRenderer.md#removeshape)

***

### reRouteAllConnectors()

> **reRouteAllConnectors**(): `void`

#### Returns

`void`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`reRouteAllConnectors`](../interfaces/IElementRenderer.md#rerouteallconnectors)

***

### scaleConnectorStroke()

> **scaleConnectorStroke**(): `void`

#### Returns

`void`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`scaleConnectorStroke`](../interfaces/IElementRenderer.md#scaleconnectorstroke)

***

### scaleShape()

> **scaleShape**(): `void`

#### Returns

`void`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`scaleShape`](../interfaces/IElementRenderer.md#scaleshape)

***

### scaleShapeSpec()

> **scaleShapeSpec**(): `undefined`

#### Returns

`undefined`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`scaleShapeSpec`](../interfaces/IElementRenderer.md#scaleshapespec)

***

### setBadge()

> **setBadge**(): `void`

#### Returns

`void`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`setBadge`](../interfaces/IElementRenderer.md#setbadge)

***

### setConnectorStroke()

> **setConnectorStroke**(): `void`

#### Returns

`void`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`setConnectorStroke`](../interfaces/IElementRenderer.md#setconnectorstroke)

***

### setConnectorTextVisible()

> **setConnectorTextVisible**(`id`, `visible`): `void`

Text-LOD visibility of a connector's `'label'` decoration. Same two-channel
rule as [setShapeTextVisible](../interfaces/IElementRenderer.md#setshapetextvisible): collision's
`setDecorationVisible(id, 'label', …)` is a separate channel, and the label
is drawn only when both allow it. No-op for unknown ids.

#### Parameters

##### id

`string`

##### visible

`boolean`

#### Returns

`void`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`setConnectorTextVisible`](../interfaces/IElementRenderer.md#setconnectortextvisible)

***

### setDecoration()

> **setDecoration**(): `void`

#### Returns

`void`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`setDecoration`](../interfaces/IElementRenderer.md#setdecoration)

***

### setDecorationVisible()

> **setDecorationVisible**(): `void`

#### Returns

`void`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`setDecorationVisible`](../interfaces/IElementRenderer.md#setdecorationvisible)

***

### setEffect()

> **setEffect**(): `void`

Attach / replace / clear an effect. Sibling of [setDecoration](../interfaces/IElementRenderer.md#setdecoration): a
decoration adds geometry beside the host, an effect modulates the host
itself (transform delta or style override).

#### Returns

`void`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`setEffect`](../interfaces/IElementRenderer.md#seteffect)

***

### setHitTestEnabled()

> **setHitTestEnabled**(): `void`

#### Returns

`void`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`setHitTestEnabled`](../interfaces/IElementRenderer.md#sethittestenabled)

***

### setLabelSizePolicy()

> **setLabelSizePolicy**(`target`, `policy`): `void`

Set (or, with `null`, clear) how this renderer sizes the `'label'`
decorations of every shape or every connector across camera zoom — see
[LabelSizePolicy](../interfaces/LabelSizePolicy.md). The backend re-applies it whenever the camera
scale, a host's visual scale or a label changes; a caller pushes it once
per configuration change, never per frame. Clearing restores each label's
natural size.

**Cost.** The pixi backend sizes only labels that are drawn (not hidden by a
label LOD) and on screen on a zoom frame, catching off-screen ones up while
the zoom holds still — so a zoomed-in view or a visibility band keeps it
under ~1 ms a frame at 10 000 labels. The known limit is every label on
screen at once with no band (a zoomed-out hairball): each still costs one
transform write per zoom frame, ~3–4 ms at 10 000. Pair a size policy with
a band (`NodeLabelLODBehaviour.minZoom`) on large graphs.

#### Parameters

##### target

[`LabelSizeTarget`](../type-aliases/LabelSizeTarget.md)

##### policy

[`LabelSizePolicy`](../interfaces/LabelSizePolicy.md)

#### Returns

`void`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`setLabelSizePolicy`](../interfaces/IElementRenderer.md#setlabelsizepolicy)

***

### setLabelsResolution()

> **setLabelsResolution**(): `void`

#### Returns

`void`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`setLabelsResolution`](../interfaces/IElementRenderer.md#setlabelsresolution)

***

### setRaised()

> **setRaised**(): `void`

#### Returns

`void`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`setRaised`](../interfaces/IElementRenderer.md#setraised)

***

### setShapeDisplayOverride()

> **setShapeDisplayOverride**(`id`, `override`): `void`

Set (or, with `null`, clear) a shape's [ShapeDisplayOverride](../interfaces/ShapeDisplayOverride.md). The
drawn shape, its connectors' anchors and its hit area follow the override;
[getShapePosition](../interfaces/IElementRenderer.md#getshapeposition) keeps answering the **logical** position, because
its callers (drag, resize, collapse) write that position back. Connectors
are **not** re-routed here — the caller re-routes the ones it cares about
with `updateConnector(id, {})`, once per batch. No-op for unknown ids.

#### Parameters

##### id

`string`

##### override

[`ShapeDisplayOverride`](../interfaces/ShapeDisplayOverride.md)

#### Returns

`void`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`setShapeDisplayOverride`](../interfaces/IElementRenderer.md#setshapedisplayoverride)

***

### setShapeIconVisible()

> **setShapeIconVisible**(): `void`

#### Returns

`void`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`setShapeIconVisible`](../interfaces/IElementRenderer.md#setshapeiconvisible)

***

### setShapeImageVisible()

> **setShapeImageVisible**(): `void`

#### Returns

`void`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`setShapeImageVisible`](../interfaces/IElementRenderer.md#setshapeimagevisible)

***

### setShapeTextVisible()

> **setShapeTextVisible**(`id`, `visible`): `void`

Text-LOD visibility of a shape's text: its `'label'` decoration **and** any
text the shape draws inside itself (composite `label` parts). This is the
LOD channel only — label collision writes its own channel through
`setDecorationVisible(id, 'label', …)`, and a label is drawn only when both
allow it (a display override's `showText` forces it on).

#### Parameters

##### id

`string`

##### visible

`boolean`

#### Returns

`void`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`setShapeTextVisible`](../interfaces/IElementRenderer.md#setshapetextvisible)

***

### setVisibleSet()

> **setVisibleSet**(): `void`

#### Returns

`void`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`setVisibleSet`](../interfaces/IElementRenderer.md#setvisibleset)

***

### tickAnimations()

> **tickAnimations**(): `void`

#### Returns

`void`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`tickAnimations`](../interfaces/IElementRenderer.md#tickanimations)

***

### toSVG()

> **toSVG**(): `string`

Vector fragment for this renderer's elements. Spec-driven; every backend can answer.

#### Returns

`string`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`toSVG`](../interfaces/IElementRenderer.md#tosvg)

***

### uncull()

> **uncull**(): `void`

#### Returns

`void`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`uncull`](../interfaces/IElementRenderer.md#uncull)

***

### updateConnector()

> **updateConnector**(): `void`

#### Returns

`void`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`updateConnector`](../interfaces/IElementRenderer.md#updateconnector)

***

### updateShape()

> **updateShape**(`id`, `patch`): `void`

#### Parameters

##### id

`string`

##### patch

###### x?

`number`

###### y?

`number`

#### Returns

`void`

#### Implementation of

[`IElementRenderer`](../interfaces/IElementRenderer.md).[`updateShape`](../interfaces/IElementRenderer.md#updateshape)
