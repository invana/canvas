# Interface: OrganisationCardData

Data for [organisationCard](../functions/organisationCard.md) — a company / institution card.

## Properties

### accent

> **accent**: `number`

Logo chip + tag colour.

***

### founded?

> `optional` **founded?**: `string`

Founding note, pre-formatted (e.g. `est. 1954`).

***

### headcount?

> `optional` **headcount?**: `string`

Headcount, pre-formatted (e.g. `1,200 employees`).

***

### kind?

> `optional` **kind?**: `string`

Industry or entity type, shown as a tag under the name.

***

### location?

> `optional` **location?**: `string`

***

### logo?

> `optional` **logo?**: `string`

Logo icon (iconify id). Falls back to [OrganisationCardData.monogram](#monogram).

***

### monogram?

> `optional` **monogram?**: `string`

One or two letters drawn in the logo chip when no `logo` is given.

***

### name

> **name**: `string`
