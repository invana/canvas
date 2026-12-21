# Interface: PlaybookSpec\<S\>

A saved playbook: the script, nothing more.

## Type Parameters

### S

`S` = `Record`\<`string`, `unknown`\>

## Properties

### source?

> `optional` **source?**: `string`

Default data source id for its steps.

***

### steps

> **steps**: [`StepSpec`](StepSpec.md)\<`S`\>[]

***

### title

> **title**: `string`

***

### version

> **version**: `1`
