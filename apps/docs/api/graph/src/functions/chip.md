# Function: chip()

> **chip**(`parts`, `o`): `number`

Push a **rounded pill chip** (tinted rect + centred label) and return its
width, so a caller can lay chips out left → right. Width is estimated from
the character count — the renderer measures text, this does not.

## Parameters

### parts

`CompositePart`[]

### o

[`ChipOptions`](../interfaces/ChipOptions.md)

## Returns

`number`
