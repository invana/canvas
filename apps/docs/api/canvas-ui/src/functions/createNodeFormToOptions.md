# Function: createNodeFormToOptions()

> **createNodeFormToOptions**(`f`): [`CreateNodeOptions`](../interfaces/CreateNodeOptions.md)

Inverse of [optionsToForm](createNodeOptionsToForm.md): fold the flat fields back to a serialisable
[CreateNodeOptions](../interfaces/CreateNodeOptions.md) patch. An empty `modes` group clears the gate.

## Parameters

### f

[`CreateNodeFields`](../interfaces/CreateNodeFields.md)

## Returns

[`CreateNodeOptions`](../interfaces/CreateNodeOptions.md)
