# Interface: AnnotationView

How the board shows annotations — saved with the board by its host.

## Properties

### density

> **density**: `"full"` \| `"badges"`

`full`: every card beside its record · `badges`: a count on each annotated record. Annotate is always `full`.

***

### hidden

> **hidden**: `Partial`\<`Record`\<[`AnnotationHideKey`](../type-aliases/AnnotationHideKey.md), `boolean`\>\>

***

### hiddenIds?

> `optional` **hiddenIds?**: readonly `string`[]

Hidden one by one, from the panel's eye.
