# Type Alias: FilterOp

> **FilterOp** = `"="` \| `"!="` \| `">"` \| `">="` \| `"<"` \| `"<="` \| `"contains"` \| `"in"`

A rule's operator. ASCII in the JSON (`!=`, `>=`, `<=`), drawn as `≠ ≥ ≤`.

| Op | Matches when the field's value… |
|---|---|
| `=` · `!=` | equals / differs from the value, compared as text |
| `>` `>=` `<` `<=` | compares so with the value, both read as numbers (a value that is not a number never matches) |
| `contains` | holds the value as text, case ignored |
| `in` | equals one of the values (an array, or comma-separated text), compared as text |

A field the node does not have (or holds `null`) matches no operator, `!=`
included. A field holding an array matches `=` · `contains` · `in` when any
element does, and `!=` when none equals.
