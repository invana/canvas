# Function: readCssColor()

> **readCssColor**(`css`): `number`

Resolve any CSS colour — `var(--token)`, `hsl(…)`, `oklch(…)`, a hex, a name —
to a `0xRRGGBB` number, as the browser computes it against the document root
(where the theme class lives). `undefined` with no DOM, or for a value the
browser does not take as a colour.

## Parameters

### css

`string`

## Returns

`number`

## Example

```ts
readCssColor('var(--color-primary)'); // 0x16a34a under the default theme
```
