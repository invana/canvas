# Interface: AnnotationCardData

What a card node's `data` holds. The board writes it from the annotation;
nothing here is the record's.

## Properties

### author

> **author**: `string`

The author's name and initials.

***

### color

> **color**: [`AnnotationColorName`](../type-aliases/AnnotationColorName.md)

***

### initials

> **initials**: `string`

***

### meta?

> `optional` **meta?**: `string`

Beside the author — `2 Oct`, `Answer 1`.

***

### text

> **text**: `string`

***

### valueLine?

> `optional` **valueLine?**: `string`

A value annotation's line — `on_time 64% · was 71%`.
