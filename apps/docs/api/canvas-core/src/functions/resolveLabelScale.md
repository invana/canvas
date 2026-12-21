# Function: resolveLabelScale()

> **resolveLabelScale**(`fontSize`, `zoom`, `hostScale`, `policy`, `contained?`): `number`

The scale to draw a label at so its on-screen font size follows `policy`.

Positional arguments, not an options object: the renderer calls this once per
label per zoom-changed frame, so it must not allocate.

## Parameters

### fontSize

`number`

The label's authored font size — its on-screen size at zoom `1`.

### zoom

`number`

Current camera zoom (`camera.scale`).

### hostScale

`number`

Visual scale the label inherits from its host before any label
  scaling — e.g. a node-size LOD drawing the node at `1 / zoom`; `1` for
  connectors. Excludes display-only magnification (a fisheye lens), which
  should still enlarge the label.

### policy

[`LabelSizePolicy`](../interfaces/LabelSizePolicy.md)

The policy in force, or `null` for none.

### contained?

`boolean` = `false`

`true` when the label must stay inside its host (an `inside-*`
  placement): the result never exceeds `1`, so the host's fit-to-box budget holds.

- `natural = fontSize × zoom × hostScale` — what the label measures on
  screen with no policy.
- `target = zoomGrowth === undefined ? natural : fontSize × zoom ^ zoomGrowth`,
  then clamped to `[minFontPx, maxFontPx]`.
- Result: `target / natural`, capped at `1` for a contained label.

Returns `1` for a `null` policy and for degenerate input (non-positive font
size, zoom or host scale), so a caller can apply the result unconditionally.

## Returns

`number`

## Example

```ts
resolveLabelScale(12, 4, 1, { maxFontPx: 20 });
// → 20 / 48 ≈ 0.417 — the label reads 20px on screen instead of 48px
```
