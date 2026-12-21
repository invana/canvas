# Function: compileIcon()

> **compileIcon**(`icon`, `node`, `icons?`): [`NodeIcon`](../type-aliases/NodeIcon.md)

Resolve a template icon against a record: drop the template-only rotation
fields and, when `rotationBind` is set, turn the bound number into the
icon's `rotation` (radians, clockwise from up).

`rotationBind` reads a dotted path off the record. The value is taken in
`rotationUnit` (default degrees — a compass course), `rotationOffset` is added
in that same unit, and the sum is converted to radians. A record with no finite
number at the path gets no bound rotation (an icon's own static `rotation`
still applies).

A `named` icon with `nameBind` takes its name from the record when `icons` (the
layer's icon set) holds that name; otherwise it keeps its own `name`.

## Parameters

### icon

[`TemplateIcon`](../type-aliases/TemplateIcon.md)

The template icon, or `undefined`.

### node

[`GraphNode`](../interfaces/GraphNode.md)

The record the icon is drawn for.

### icons?

[`IconLookup`](../type-aliases/IconLookup.md)

Looks an icon up in the layer's `iconSet`; absent, a bound name is taken as is.

## Returns

[`NodeIcon`](../type-aliases/NodeIcon.md)

A plain [NodeIcon](../type-aliases/NodeIcon.md), or `undefined` when there is no icon.
