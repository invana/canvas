# Function: useTool()

> **useTool**(): [`ToolContextValue`](../interfaces/ToolContextValue.md)

Read + switch the active modelling tool (and the Add tool's node kind).

The tool is the canvas's interaction mode (`view.interaction.viewMode`), so
this works under a `<GraphToolProvider>` (anywhere — even above the canvas)
**or** anywhere inside a canvas root with no provider at all. Behaviours
declared with `modes` follow it by themselves:
`<CreateNodeBehaviour enabled modes={['add']} />`.

## Returns

[`ToolContextValue`](../interfaces/ToolContextValue.md)

## Throws

with neither a `<GraphToolProvider>` above nor a canvas root around it.
