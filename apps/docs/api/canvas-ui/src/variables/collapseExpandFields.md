# Variable: collapseExpandFields

> `const` **collapseExpandFields**: `FieldConfig`[]

`@invana/forms` field schema for the CollapseExpandBehaviour editor.

`doubleClickToToggle`, `relayoutOnToggle`, `centerOnToggle`,
`centerDurationMs`, `countBadge` and `countBadgePlacement` are the editable
visualisation state — the rest of `CollapseExpandBehaviourOptions` is base wiring
(`id` / `targetLayerId` / `enabled` / `shortcuts`), which the settings editor
doesn't own.
