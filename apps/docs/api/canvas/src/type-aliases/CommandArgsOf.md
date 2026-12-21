# Type Alias: CommandArgsOf\<M, K\>

> **CommandArgsOf**\<`M`, `K`\> = `M` & `Record`\<`string`, `unknown`\>\[`K`\]

The `args` type of command `K` in map `M` — `unknown` for a name `M` doesn't
list. An indexed access, not a conditional type, so a registry stays
covariant in its map: a `CommandRegistry<C, Wider>` is a
`CommandRegistry<C, Narrower>` (a subclass can widen `commands`' map).

## Type Parameters

### M

`M` *extends* [`CommandMap`](CommandMap.md)

### K

`K` *extends* `string`
