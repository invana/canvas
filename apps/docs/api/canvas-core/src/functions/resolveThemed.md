# Function: resolveThemed()

> **resolveThemed**\<`T`\>(`value`, `palette`, `roles`, `fallback`): `number` \| `T`

Resolve a themed colour option against a published palette.

A concrete value passes through untouched — an author-set colour always wins
over the theme, and keeps winning across theme switches. [INHERIT](../variables/INHERIT.md)
reads the first of `roles` the palette actually carries, falling back to
`fallback` when no theme has been published yet or the palette omits every
role (which is what the single-layer `ThemeBehaviour` shorthand's empty
palette does).

## Type Parameters

### T

`T`

## Parameters

### value

[`Themed`](../type-aliases/Themed.md)\<`T`\>

The option as authored — a colour, or [INHERIT](../variables/INHERIT.md).

### palette

`Readonly`\<`Record`\<`string`, `number`\>\>

The active `ResolvedTheme.palette`, or `null` before the first publish.

### roles

`string` \| readonly `string`[]

Role name, or names tried in order (e.g. `['divider', 'stroke']`).

### fallback

`T`

Used when `value` is `'inherit'` and no role resolves.

## Returns

`number` \| `T`

## Example

```ts
// `backgroundColor` defaults to 'inherit' → follows the theme's `surface`
const fill = resolveThemed(opts.backgroundColor, theme?.palette, 'surface', '#f8fafc');
```
