# Interface: IDCardData

Data for [idCard](../functions/idCard.md) — an identity / access badge.

## Properties

### accent

> **accent**: `number`

Header band + photo chip colour.

***

### idNumber

> **idNumber**: `string`

The badge number, shown in the footer.

***

### initials?

> `optional` **initials?**: `string`

Initials drawn in the photo chip when no `photo` is given.

***

### name

> **name**: `string`

***

### org?

> `optional` **org?**: `string`

Issuing organisation, shown in the accent header band.

***

### photo?

> `optional` **photo?**: `string`

Photo icon (iconify id). Falls back to [IDCardData.initials](#initials).

***

### status?

> `optional` **status?**: `"active"` \| `"expired"` \| `"suspended"`

***

### title?

> `optional` **title?**: `string`

Job title or role, under the name.

***

### validUntil?

> `optional` **validUntil?**: `string`

Expiry note, shown beside the status pill.
