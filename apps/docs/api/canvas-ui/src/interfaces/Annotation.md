# Interface: Annotation

One annotation, as the board draws it.

## Properties

### author

> **author**: [`AnnotationAuthorRef`](AnnotationAuthorRef.md)

***

### canDelete?

> `optional` **canDelete?**: `boolean`

The person looking may delete it; when not, `whyNot` says why.

***

### canEdit?

> `optional` **canEdit?**: `boolean`

The person looking may change it.

***

### color

> **color**: `AnnotationColor`

***

### id

> **id**: `string`

***

### kind

> **kind**: [`AnnotationKind`](../type-aliases/AnnotationKind.md)

***

### label?

> `optional` **label?**: `string`

A group's name.

***

### meta?

> `optional` **meta?**: `string`

Beside the author — `2 Oct`, `Answer 1`.

***

### prop?

> `optional` **prop?**: `string`

The property a `value` annotation is on.

***

### records

> **records**: readonly [`AnnotationRecordRef`](AnnotationRecordRef.md)[]

***

### sessionTag?

> `optional` **sessionTag?**: `string`

Seen only in one session: the tag it carries. `null` — the graph's.

***

### text

> **text**: `string`

***

### valueThen?

> `optional` **valueThen?**: `unknown`

The value when it was written — compared with the record's now.

***

### whyNot?

> `optional` **whyNot?**: `string`
