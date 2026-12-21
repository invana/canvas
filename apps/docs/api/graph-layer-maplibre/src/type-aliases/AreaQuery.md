# Type Alias: AreaQuery

> **AreaQuery** = \{ `featureId`: `string` \| `number`; `km?`: `number`; \} \| \{ `km`: `number`; `point`: [`Position`](Position.md); \} \| \{ `km`: `number`; `line`: readonly [`Position`](Position.md)[]; \}

What to ask for. `km` widens "inside" to "or within this far of it".
