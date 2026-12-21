# Function: typeColor()

> **typeColor**(`name`): `number`

A type's colour — the same one everywhere it is drawn: the board, the legend,
a type list's dot. The name hashes to one of design-kit's eight data slots
(`colorSlotByString`), read live from `--color-data-<hue>` so it follows the
theme; on a page without those tokens the slot picks from a fixed palette.

## Parameters

### name

`string`

## Returns

`number`
