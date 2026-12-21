# Function: labelLODFormToOptions()

> **labelLODFormToOptions**(`f`): [`ContentLODOptions`](../interfaces/ContentLODOptions.md)

Inverse of [labelLodOptionsToForm](labelLODOptionsToForm.md). With `sizeLabels` off the three size
options go out as `null` — the behaviour pushes no policy and labels keep their
natural size. With it on they pass through, `zoomGrowth: 0` meaning a fixed
on-screen size, and a cleared (`0`) font bound becoming `null` (no floor / cap).

## Parameters

### f

[`ContentLODFields`](../interfaces/ContentLODFields.md)

## Returns

[`ContentLODOptions`](../interfaces/ContentLODOptions.md)
