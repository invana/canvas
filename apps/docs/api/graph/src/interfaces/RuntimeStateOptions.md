# Interface: RuntimeStateOptions

Options for a runtime (presence) state write.

`owner` names the writer. A state stays on while any owner holds it, so two
writers of one state never clear each other: the filter's `dimmed` survives a
focus ending, and *Only pinned*'s survives the filter clearing. Writers that
name no owner share the default owner `''`. `actor` is reserved for
collaboration (the originating user, once presence replicates).

## Properties

### actor?

> `optional` **actor?**: `string`

***

### owner?

> `optional` **owner?**: `string`
