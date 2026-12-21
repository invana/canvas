# Type Alias: TemplateColor

> **TemplateColor** = `number` \| [`ColorRole`](ColorRole.md)

A colour in a template: a literal `0xRRGGBB`, or a [ColorRole](ColorRole.md) name
resolved against the live palette. The two are distinguishable at runtime by
`typeof`, which is what lets a value→colour map hold either.
