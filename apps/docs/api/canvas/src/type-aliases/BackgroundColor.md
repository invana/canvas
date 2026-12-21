# Type Alias: BackgroundColor

> **BackgroundColor** = [`Themed`](Themed.md)\<`number` \| `string`\> \| \{ `dark`: [`Themed`](Themed.md)\<`number` \| `string`\>; `light`: [`Themed`](Themed.md)\<`number` \| `string`\>; \}

A colour input. Pass a `number` / CSS string to **pin** a colour, `'inherit'`
to follow the active theme's palette role, or a `{ light, dark }` pair to
swap on the layer's `mode` — each half of which may itself be `'inherit'`.

`'inherit'` is the default for both colour options, and it is what makes the
background themeable *and* overridable: an author-set colour wins over the
theme and keeps winning across every theme switch, while an untouched one
tracks the palette. See [INHERIT](../variables/INHERIT.md).

## Example

```ts
backgroundColor: 'inherit'                      // follows `surfaceRole`
backgroundColor: '#0f172a'                      // pinned; the theme never touches it
backgroundColor: { light: 'inherit', dark: '#000' }  // themed in light, pinned in dark
```
