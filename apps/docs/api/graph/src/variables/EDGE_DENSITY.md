# Variable: EDGE\_DENSITY

> `const` **EDGE\_DENSITY**: `object`

How a board keeps a dense graph readable, as rules the drawing and the
status bar share so the two never disagree.

- **Fade.** Edges draw fainter as their count grows — fully opaque up to
  EDGE\_DENSITY`.fadeFrom` relationships, then `√(fadeFrom / n)`,
  never below `minAlpha`. Thousands of solid lines into one hub fill its fan
  with colour; faint ones leave the nodes readable. A board keeps hovered,
  selected and highlighted edges opaque.
- **Thin.** With at least `thinFrom` relationships and the camera below
  `thinBelowZoom`, about `thinKeep` of them are drawn — an even sample
  (`EdgeLODBehaviour`, `keepBy: 'sample'`), so every hub keeps its share.
  Zooming in draws them all.

## Type Declaration

### fadeFrom

> `readonly` **fadeFrom**: `200` = `200`

Relationship count up to which edges draw fully opaque.

### minAlpha

> `readonly` **minAlpha**: `0.15` = `0.15`

The faintest an edge is drawn.

### thinBelowZoom

> `readonly` **thinBelowZoom**: `0.5` = `0.5`

Camera zoom below which edges thin.

### thinFrom

> `readonly` **thinFrom**: `500` = `500`

Relationship count from which edges thin when zoomed out.

### thinKeep

> `readonly` **thinKeep**: `0.1` = `0.1`

Fraction of relationships drawn while thinned.
