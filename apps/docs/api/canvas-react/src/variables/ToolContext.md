# Variable: ToolContext

> `const` **ToolContext**: `Context`\<[`ToolContextValue`](../interfaces/ToolContextValue.md)\>

The tool value a `<GraphToolProvider>` exposes to `useTool` / `<ModellerToolbar>`.
`null` when no provider is present — `useTool` then reads the enclosing
canvas's store directly.
