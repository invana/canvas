# Interface: LayoutPresetCard

One card in the picker.

## Properties

### description?

> `optional` **description?**: `string`

One line under the title, e.g. `What leads to what`.

***

### disabledReason?

> `optional` **disabledReason?**: `string`

Why the card can't be picked — `Draws up to 3,000 nodes · this board has
24,477`. Present means disabled; the reason is the card's tooltip.

***

### id

> **id**: `string`

Preset id — what `onSelect` reports.

***

### label

> **label**: `string`

Card title, e.g. `Flow →`.

***

### picture

> **picture**: `string` \| `number` \| `bigint` \| `boolean` \| `ReactElement`\<`unknown`, `string` \| `JSXElementConstructor`\<`any`\>\> \| `Iterable`\<`ReactNode`, `any`, `any`\> \| `ReactPortal` \| `Promise`\<`AwaitedReactNode`\>

The picture: a built-in shape, or any node.
