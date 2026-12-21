# Type Alias: IconLookup

> **IconLookup** = (`name`) => `string` \| `undefined`

Looks an icon up in a layer's `iconSet` by name (an iconify-style id such as
`lucide/plane`): the `data:` URL it is drawn from, or `undefined` when the set has
none. It is how a template draws the icons a layer ships with no network.

## Parameters

### name

`string`

## Returns

`string` \| `undefined`
