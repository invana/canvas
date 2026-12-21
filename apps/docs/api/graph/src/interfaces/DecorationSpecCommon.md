# Interface: DecorationSpecCommon

Common fields on every entry in a `decorations[]` array. The `id` gives
stable diff identity (state overlays can re-declare the same id to
override, or set `remove: true` to drop a base-level decoration while a
state is active). When `id` is absent, identity falls back to `kind + array index`.

## Properties

### colorRole?

> `readonly` `optional` **colorRole?**: `string`

The decoration's colour from the layer's active theme palette — a
selection ring in the theme's `accent` (`'accent'`, `'selectionRing'`, …).
Wins over the style's own `color` whenever the palette has the role, and
follows a theme switch. Any palette key resolves, so a categorical slot
(`'categorical.3'`) does too.

***

### id?

> `readonly` `optional` **id?**: `string`

Stable id for diffing. Optional — falls back to `kind#<index>` when absent.

***

### remove?

> `readonly` `optional` **remove?**: `boolean`

When `true`, this entry instructs the resolver to drop any earlier-
precedence decoration with the same `id`. Use it in a state overlay to
temporarily remove a base-level decoration while the state is active.
