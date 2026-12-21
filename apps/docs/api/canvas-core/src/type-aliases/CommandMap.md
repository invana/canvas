# Type Alias: CommandMap

> **CommandMap** = `object`

A **command map**: command name → the type of its `args` bag. A package
exports its commands' map as a type (`EngineCommandMap` in `@invana/canvas`,
`GraphCommandMap` in `@invana/graph`) and a registry typed with it
(`CommandRegistry<C, M>`) checks the args of those names at compile time —
types only, nothing at runtime. Any other name still takes `unknown` args, so
app-registered commands keep working. Merge maps with `&`.
