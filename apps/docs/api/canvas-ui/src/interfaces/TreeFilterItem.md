# Interface: TreeFilterItem

One row of the tree. A leaf names the canvas nodes it stands for; a parent holds children.

## Properties

### children?

> `optional` **children?**: readonly `TreeFilterItem`[]

***

### id

> **id**: `string`

***

### label

> **label**: `string`

***

### nodeIds?

> `optional` **nodeIds?**: readonly `string`[]

Canvas node ids this leaf shows and hides. Ignored on a parent.
