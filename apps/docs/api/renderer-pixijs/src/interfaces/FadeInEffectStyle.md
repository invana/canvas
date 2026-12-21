# Interface: FadeInEffectStyle

Style options for `FadeInEffect` — the shape twin of
`FadeInConnectorEffect`, field for field.

- `durationMs` — length of the fade. Default `600`.
- `fromAlpha` / `toAlpha` — the endpoints. Default `0` → `1`.
- `easing` — named curve, so the payload stays serialisable. Default
  `'easeOutCubic'`.
- `delayMs` — hold at `fromAlpha` this long before fading. This is the field
  that turns a set of fades into an *entrance*: give each host a different
  delay and the scene arrives in an order you chose rather than all at once.

## Properties

### delayMs?

> `readonly` `optional` **delayMs?**: `number`

***

### durationMs?

> `readonly` `optional` **durationMs?**: `number`

***

### easing?

> `readonly` `optional` **easing?**: [`EasingName`](../../../canvas/src/type-aliases/EasingName.md)

***

### fromAlpha?

> `readonly` `optional` **fromAlpha?**: `number`

***

### toAlpha?

> `readonly` `optional` **toAlpha?**: `number`
