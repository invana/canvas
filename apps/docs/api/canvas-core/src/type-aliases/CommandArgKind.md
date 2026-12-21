# Type Alias: CommandArgKind

> **CommandArgKind** = `"string"` \| `"number"` \| `"boolean"` \| `"enum"` \| `"strings"` \| `"layer"` \| `"behaviour"` \| `"layout"` \| `"json"`

The value kinds a [CommandArgSpec](../interfaces/CommandArgSpec.md) can describe. The first five are
plain JSON values; `layer` / `behaviour` / `layout` are the **id** of a
registered instance (an editor offers the live registry as choices); `json`
is any JSON value the editor can only take as text (maps, number lists).
