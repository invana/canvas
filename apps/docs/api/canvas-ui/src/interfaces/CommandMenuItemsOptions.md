# Interface: CommandMenuItemsOptions

Options for [commandMenuItems](../functions/commandMenuItems.md) / [useCommandMenuItems](../functions/useCommandMenuItems.md).

## Properties

### icons?

> `optional` **icons?**: `Record`\<`string`, [`ToolbarIcon`](../type-aliases/ToolbarIcon.md)\>

Extra / overriding icons by name, merged over `DEFAULT_TOOLBAR_ICONS`.

***

### showUnavailable?

> `optional` **showUnavailable?**: `boolean`

Keep items whose command isn't registered (shown disabled). Default `false`: left out.
