# Function: fisheyeDisplace()

> **fisheyeDisplace**(`px`, `py`, `fx`, `fy`, `r`, `d`, `nodeScale`): [`FisheyeDisplacement`](../interfaces/FisheyeDisplacement.md)

Displace the point `(px, py)` under a fisheye lens focused at `(fx, fy)`.

## Parameters

### px

`number`

### py

`number`

### fx

`number`

### fy

`number`

### r

`number`

lens radius (world units). Points farther than `r` are untouched.

### d

`number`

distortion factor, `≥ 0`. `0` = no displacement.

### nodeScale

`number`

size multiplier at the focus; `1` = no enlargement.

## Returns

[`FisheyeDisplacement`](../interfaces/FisheyeDisplacement.md)

the displacement, or `null` when the point lies outside the lens.
