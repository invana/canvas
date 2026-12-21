# Function: formToStyling()

> **formToStyling**(`values`, `base?`): `NodeStylingTemplate`

Read the form back into a pruned `NodeStylingTemplate` (drops empty roles).

`base` is the template the form was seeded from, and passing it matters:
this function **rebuilds** the template from the fields the form models, so
anything it doesn't model would otherwise be dropped on every save. The form
is a role-and-typography editor, so what it doesn't model is the literal
colour pairs (`fill` / `stroke` / `bg` / `accent`), the rest of `label`'s
typography, and — since these are structural rather than cosmetic —
NodeStylingTemplate.group and NodeStylingTemplate.badges.

Losing `group` is the sharp edge: a styling template carries whether nodes of
its type render as a **container**, so a silent drop would un-frame every
group in the graph on an unrelated colour edit. `badges` is the same hazard
one step smaller — a data-bound badge list is a picture the form cannot show
and must not delete. Carrying `base` through is what stops an editor from
deleting what it can't show.

Per-slot extras (`color`, `fontFamily`, `fontStyle`) are still dropped — the
slot rows are rebuilt by name and reconciling them is a separate job.

**Icon.** The form edits a `named` icon (name, size, rotation binding). Every
other icon field a `named` icon carries (`color`, `alpha`, `anchor`,
`strokeWidth`, a static `rotation`) is kept from `base`, and an icon of
another kind (glyph / svg / svg-url) is carried through untouched — a save
must never delete an icon the form cannot show. Clearing the name removes a
`named` icon.

## Parameters

### values

[`NodeStylingFormState`](../interfaces/NodeStylingFormState.md)

### base?

`NodeStylingTemplate`

## Returns

`NodeStylingTemplate`
