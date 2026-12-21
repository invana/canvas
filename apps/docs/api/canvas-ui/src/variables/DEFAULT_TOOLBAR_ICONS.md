# Variable: DEFAULT\_TOOLBAR\_ICONS

> `const` **DEFAULT\_TOOLBAR\_ICONS**: `Readonly`\<`Record`\<`string`, [`ToolbarIcon`](../type-aliases/ToolbarIcon.md)\>\>

The default **icon registry** for toolbars: the names a serialised
`ToolbarItemSpec.icon` may use, mapped to lucide glyphs. Kebab-case, named for
the glyph (not the command), so one icon can serve several commands. Extend or
override per app via `<GraphCanvasApp icons={…}>` (the app registry).
