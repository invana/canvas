# Type Alias: GraphCanvasCommandMap

> **GraphCanvasCommandMap** = `Omit`\<`EngineCommandMap`, keyof [`GraphCommandMap`](../interfaces/GraphCommandMap.md)\> & [`GraphCommandMap`](../interfaces/GraphCommandMap.md)

Every command a `GraphCanvas` holds: the engine's, with the graph's
override (`layout.activate`) replacing its.
