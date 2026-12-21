# Type Alias: ToolbarControl

> **ToolbarControl** = [`ToolbarButtonControl`](../interfaces/ToolbarButtonControl.md) \| [`ToolbarToggleControl`](../interfaces/ToolbarToggleControl.md) \| [`ToolbarSelectControl`](../interfaces/ToolbarSelectControl.md) \| [`ToolbarLinkControl`](../interfaces/ToolbarLinkControl.md) \| [`ToolbarDividerControl`](../interfaces/ToolbarDividerControl.md) \| [`ToolbarCustomControl`](../interfaces/ToolbarCustomControl.md)

A single declarative toolbar control. Build arrays of these with the builder
hooks (or by hand) and render them with [ToolbarControls](../../../canvas/src/variables/SpecStore.md); concatenate
arrays with `divider` items between groups to assemble a full toolbar.
