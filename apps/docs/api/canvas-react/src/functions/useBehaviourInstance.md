# Function: useBehaviourInstance()

> **useBehaviourInstance**\<`T`\>(`id`, `canvas?`): `T`

The behaviour instance currently registered under `id`, or `null` — kept live
across registration changes.

Re-reads on `scene:behaviour:register` **and** `scene:behaviour:unregister`
for that id, so a caller sees the behaviour appear late (its wrapper's effect
ran after the caller's), disappear, and come back as a *new* instance
(a wrapper remount, a key change, StrictMode's double mount). Subscribe to the
instance's own events in an effect keyed on the returned value: the effect
then drops the old instance's listeners and attaches to the new one.

## Type Parameters

### T

`T` *extends* [`IBehaviour`](../../../canvas/src/interfaces/IBehaviour.md) = [`IBehaviour`](../../../canvas/src/interfaces/IBehaviour.md)

## Parameters

### id

`string`

The behaviour id, as registered.

### canvas?

`Canvas`

Explicit engine; defaults to the enclosing `<Canvas>`.

## Returns

`T`
