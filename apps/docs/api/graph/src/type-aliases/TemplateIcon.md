# Type Alias: TemplateIcon

> **TemplateIcon** = [`NodeIcon`](NodeIcon.md) & `object`

An icon in a styling template: any [NodeIcon](NodeIcon.md), plus an optional
**rotation bound to a record field** — what makes a vessel or a rider's icon
point along its heading with no code.

| Field | Meaning |
|---|---|
| `rotationBind` | dotted path to a number on the record (`'data.course'`) |
| `rotationUnit` | `'deg'` (default — what AIS and GPS report; 0 = north / up, clockwise) or `'rad'` |
| `rotationOffset` | added to the bound value, in `rotationUnit` — for an icon drawn pointing somewhere other than up |

A record with no number at the path draws the icon unrotated (its own static
`rotation`, if any, still applies). The bound value replaces the static one.

A `named` icon may also take its **name** from the record: `nameBind` is a dotted
path (`'data.icon'`) whose string names an icon in the layer's `iconSet`; the icon's
own `name` is drawn when the path holds no string or the set has no such icon.

## Type Declaration

### nameBind?

> `readonly` `optional` **nameBind?**: `string`

Dotted path to the record's icon name, for a `named` icon; its `name` is the fallback.

### rotationBind?

> `readonly` `optional` **rotationBind?**: `string`

### rotationOffset?

> `readonly` `optional` **rotationOffset?**: `number`

### rotationUnit?

> `readonly` `optional` **rotationUnit?**: `"deg"` \| `"rad"`
