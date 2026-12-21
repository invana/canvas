# Variable: BLANK\_STYLE

> `const` **BLANK\_STYLE**: `object`

The style a `MapLayer` loads when it is not given one: a plain background, no
tiles, no sources — so a canvas makes **no outside request** unless the app
asks for a basemap with `styleUrl`.

## Type Declaration

### layers

> `readonly` **layers**: readonly \[\{ `id`: `"background"`; `paint`: \{ `background-color`: `"#eef0f3"`; \}; `type`: `"background"`; \}\]

### name

> `readonly` **name**: `"invana-blank"` = `'invana-blank'`

### sources

> `readonly` **sources**: `object` = `{}`

### version

> `readonly` **version**: `8` = `8`
