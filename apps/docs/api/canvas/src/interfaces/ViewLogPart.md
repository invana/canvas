# Interface: ViewLogPart

A **view** share of a change: reactive-store patches plus their inverse.
`undoable: false` marks view intent that is recorded but skipped by plain
undo (selection, focus) — a step, or `revertTo`, still reverts it.

## Properties

### action?

> `optional` **action?**: `string`

The action the store change carried (e.g. `'edit:toolbars'`).

***

### inverse

> **inverse**: [`Patch`](../../../canvas-store/src/interfaces/Patch.md)[]

Inverse patches (apply to the state after → the state before).

***

### kind

> **kind**: `"view"`

***

### patches

> **patches**: [`Patch`](../../../canvas-store/src/interfaces/Patch.md)[]

Forward patches (apply to the state before → the state after).

***

### undoable

> **undoable**: `boolean`

Whether plain undo / redo applies this part.
