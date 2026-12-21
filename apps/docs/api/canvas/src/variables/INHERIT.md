# Variable: INHERIT

> `const` **INHERIT**: `"inherit"` = `"inherit"`

The **inherit sentinel** — the value a themed colour option carries to mean
*"resolve me from the active theme's palette"* rather than pinning a colour.

It exists because a single-tier option has no other way to say it. An option
that is simply absent falls back to a hardcoded default; an option holding a
colour pins that colour. `'inherit'` is the third state, and it is the one
that should usually be the *default*:

| Value | Meaning |
|---|---|
| `'inherit'` | Follow the palette role the surface declares. Recolours on every `theme:change` |
| `0x0f172a` / `'#0f172a'` | Pinned by the author. The theme never touches it |

**Config vocabulary, never spec vocabulary.** `'inherit'` is legal in a
serialisable *option* and is resolved — via [resolveThemed](../functions/resolveThemed.md) — at the
moment a surface paints. It must never reach a renderer spec: the renderer
sees numbers, always.

Cascading surfaces don't need it. Where a value already resolves through
tiers (a graph node's style: layer template → per-type binding → per-node →
state), **absence already means inherit**, exactly as in CSS, and the theme
belongs in a tier *below* the author rather than in a sentinel.

## See

rfc:feat-2026-09-11-a-colour-is-either-themed-or-manual-never-both
