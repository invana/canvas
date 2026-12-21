# Type Alias: BackgroundColorSource

> **BackgroundColorSource** = `"theme"` \| `"custom"`

Where one colour comes from — the form-only half of the engine's `'inherit'`
sentinel. `'theme'` emits the literal string `'inherit'` (the layer then reads
its configured palette role); `'custom'` emits the swatch's colour, which the
theme will never override.

Form-only: the engine has no `*Source` option, and `optionsToForm` /
`formToOptions` are what bridge the two representations.
