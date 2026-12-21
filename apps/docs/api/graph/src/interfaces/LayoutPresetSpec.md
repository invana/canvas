# Interface: LayoutPresetSpec

One preset. Plain JSON — persist it, ship it as config.

## Properties

### defaults

> `readonly` **defaults**: `Readonly`\<`Record`\<`string`, `string`\>\>

The value each option starts at, by option key.

***

### id

> `readonly` **id**: `string`

Stable id, as `definition.layoutPreset.id` stores it.

***

### label

> `readonly` **label**: `string`

***

### layout?

> `readonly` `optional` **layout?**: `Readonly`\<`Record`\<`string`, `unknown`\>\>

Options every switch to this preset writes, before the option patches.

***

### layoutId

> `readonly` **layoutId**: `string`

The registered layout this preset drives.

***

### maxNodes?

> `readonly` `optional` **maxNodes?**: `number`

Offered disabled above this many nodes in the layout's target layer. The
host decides the limit; absent = no limit.

***

### options

> `readonly` **options**: `Readonly`\<`Record`\<`string`, `Readonly`\<`Record`\<`string`, [`LayoutPresetPatch`](LayoutPresetPatch.md)\>\>\>\>

Option key → value → what it sets. Keys are applied in this object's order.

***

### reseed?

> `readonly` `optional` **reseed?**: `boolean`

A switch to this preset solves from scratch rather than from the current positions.
