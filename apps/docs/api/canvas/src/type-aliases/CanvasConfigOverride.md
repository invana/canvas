# Type Alias: CanvasConfigOverride

> **CanvasConfigOverride** = `Omit`\<[`CanvasConfig`](../interfaces/CanvasConfig.md), `"toolbars"`\> & `object`

A [CanvasConfig](../interfaces/CanvasConfig.md) as an override writes it: toolbars are [ToolbarOverride](ToolbarOverride.md)s.

## Type Declaration

### toolbars?

> `optional` **toolbars?**: `Record`\<`string`, [`ToolbarOverride`](ToolbarOverride.md) \| `null`\>
