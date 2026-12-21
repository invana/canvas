# Function: interpolate()

> **interpolate**(`template`, `node`, `bound?`): `string`

Substitute `{}` / `{dotted.path}` tokens against a record.

One rule, used by every template string — a badge's label and a card text
element — so `'{}%'` and `'L{data.lineRange.0}–{data.lineRange.1}'` are the
same feature rather than two syntaxes. A string with no braces passes
through untouched, which is what keeps every existing literal working.

## Parameters

### template

`string`

### node

[`GraphNode`](../interfaces/GraphNode.md)

### bound?

`unknown`

## Returns

`string`
