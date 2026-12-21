# Interface: GroupFrameHit

A frame header hit: `frameId` is the [GroupFrame.id](GroupFrame.md#id).

## Extends

- `WorldLayerHit`

## Properties

### frameId

> `readonly` **frameId**: `string`

***

### id

> `readonly` **id**: `string`

Whatever the subclass chooses to return — a node id, a sub-region, etc.

#### Inherited from

`WorldLayerHit.id`

***

### kind?

> `readonly` `optional` **kind?**: `string`

#### Inherited from

`WorldLayerHit.kind`

***

### subId?

> `readonly` `optional` **subId?**: `string`

#### Inherited from

`WorldLayerHit.subId`
