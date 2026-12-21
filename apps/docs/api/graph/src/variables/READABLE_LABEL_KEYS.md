# Variable: READABLE\_LABEL\_KEYS

> `const` **READABLE\_LABEL\_KEYS**: readonly `string`[]

The data keys tried, in order, for a node's readable label. A graph database
hands back opaque internal ids (`4:24a7…:1555`) that overlap into an
unreadable blob, so a human-friendly property wins over the id.
