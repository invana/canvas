# Variable: MODELLER\_LENS

> `const` **MODELLER\_LENS**: `object`

The lens (`<ModellerApp variant="lens">`): what a World sees of the models
and nothing else.

| Part | Lens |
|---|---|
| `app` | floating, no regions, panels or menus — no pill, chip, rail, minimap or zoom dock |
| a type | drawn as `MODELLER_LENS_NODE` whatever its `type`, as Detail › Circles draws one: a circle tinted with its model's `data.hue`, ringed in it, its icon in it (`data.icon`, else the hexagon), `data.label` bold under it, sized by its edges (`degree-size`) |
| a hidden type | `data.hidden: true` and no `data.hue`: a `muted` ring, dashed, its icon `muted` |
| an edge | labelled with `data.label`, else its type; where labels meet an edge label gives way to a name (shown again on zoom); `type: 'lens.hidden'` (`MODELLER_LENS_HIDDEN_EDGE`) dashed and faint, its label always shown; one from a type to itself drawn as a loop above it (`MODELLER_LENS_LOOP_EDGE`) |
| layout | `MODELLER_LENS_LAYOUT`: a d3 force layout that settles before it draws, spread to the box's shape; fit on its end |

The host passes every number in `data.label` (`airport · 1,204`); the lens
counts nothing.

## Type Declaration

### app

> **app**: `object`

#### app.layout

> **layout**: `"floating"` = `'floating'`

### config

> **config**: [`CanvasConfig`](../../../canvas-react/src/interfaces/CanvasConfig.md)
