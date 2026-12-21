# Function: keyboardShortcutsFormToOptions()

> **keyboardShortcutsFormToOptions**(`f`): [`KeyboardShortcutsOptions`](../interfaces/KeyboardShortcutsOptions.md)

Flat fields → an options patch. Lines that don't parse are dropped — check
them with [lineToBinding](lineToBinding.md) to report them first (the editor panel does).

## Parameters

### f

[`KeyboardShortcutsFields`](../interfaces/KeyboardShortcutsFields.md)

## Returns

[`KeyboardShortcutsOptions`](../interfaces/KeyboardShortcutsOptions.md)
