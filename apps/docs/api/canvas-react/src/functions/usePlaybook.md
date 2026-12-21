# Function: usePlaybook()

> **usePlaybook**(`canvas?`): [`UsePlaybookResult`](../interfaces/UsePlaybookResult.md)

The canvas's playbook — the script of JSON steps and the position in it —
as reactive React state (RFC `feat-2026-09-28-an-analysis-cannot-be-recorded-or-replayed`,
F16). Re-renders when a step is added, the script is loaded, or the position
moves. Headless: it draws nothing; a presenter bar or a step list is built
on it.

## Parameters

### canvas?

`Canvas`

Explicit engine instance; defaults to the nearest `<Canvas>`.

## Returns

[`UsePlaybookResult`](../interfaces/UsePlaybookResult.md)
