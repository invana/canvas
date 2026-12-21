# Interface: CreateNodePlacement

Where a click is placing a node — the second argument of
[CreateNodeBehaviourOptions.createNode](CreateNodeBehaviourOptions.md#createnode).

## Properties

### parentId

> **parentId**: `string`

The placement target under the click — the innermost expanded group frame
(with `throughGroups`) or node of a `throughTypes` type whose drawn bounds
hold it — or `null` outside every target. Only ever non-null with one of
those options: without them a click on a frame creates nothing.
