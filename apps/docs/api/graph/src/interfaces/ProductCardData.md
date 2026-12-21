# Interface: ProductCardData

Data for [productCard](../functions/productCard.md) — a catalogue item tile.

## Properties

### accent

> **accent**: `number`

Media band tint + accent colour.

***

### icon?

> `optional` **icon?**: `string`

Media-band icon (iconify id).

***

### price

> **price**: `string`

Pre-formatted price string (e.g. `$149.00`) — no currency maths here.

***

### rating?

> `optional` **rating?**: `number`

Rating out of 5, rendered beside a star glyph.

***

### reviews?

> `optional` **reviews?**: `number`

Review count shown in parentheses after the rating.

***

### stock?

> `optional` **stock?**: `"in"` \| `"out"` \| `"low"`

***

### tags?

> `optional` **tags?**: [`CardTag`](CardTag.md)[]

***

### title

> **title**: `string`
