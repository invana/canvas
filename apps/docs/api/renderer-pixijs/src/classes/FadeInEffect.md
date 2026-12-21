# Class: FadeInEffect

One-shot opacity fade-in on the host shape. Drives alpha from `fromAlpha`
(default `0`) to `toAlpha` (default `1`) over `durationMs`, then retires from
the per-frame tick set while continuing to contribute `toAlpha` — so the host
stays visible without costing a tick for the rest of its life.

The connector side of this has existed since the effects vocabulary landed
(`FadeInConnectorEffect`); shapes had `shake` and `breathing` and no way to
arrive. Pairs with the appearance of a new node, and with
`EntranceBehaviour`, which is just this effect applied across a graph with a
staggered `delayMs`.

For a continuous pulse use `BreathingEffect` instead — this one is
deliberately one-shot.

## Extends

- [`EffectBase`](EffectBase.md)\<[`FadeInEffectStyle`](../interfaces/FadeInEffectStyle.md)\>

## Constructors

### Constructor

> **new FadeInEffect**(`style`): `FadeInEffect`

#### Parameters

##### style

[`FadeInEffectStyle`](../interfaces/FadeInEffectStyle.md)

#### Returns

`FadeInEffect`

#### Overrides

[`EffectBase`](EffectBase.md).[`constructor`](EffectBase.md#constructor)

## Properties

### host

> `protected` **host**: [`ShapeEffectHostInfo`](../interfaces/ShapeEffectHostInfo.md) = `null`

#### Inherited from

[`EffectBase`](EffectBase.md).[`host`](EffectBase.md#host)

***

### style

> `readonly` **style**: [`FadeInEffectStyle`](../interfaces/FadeInEffectStyle.md)

#### Inherited from

[`EffectBase`](EffectBase.md).[`style`](EffectBase.md#style)

***

### target

> `readonly` **target**: [`EffectTarget`](../type-aliases/EffectTarget.md) = `'style'`

#### Overrides

[`EffectBase`](EffectBase.md).[`target`](EffectBase.md#target)

## Methods

### destroy()

> **destroy**(): `void`

#### Returns

`void`

#### Inherited from

[`EffectBase`](EffectBase.md).[`destroy`](EffectBase.md#destroy)

***

### mount()

> **mount**(`host`): `void`

#### Parameters

##### host

[`ShapeEffectHostInfo`](../interfaces/ShapeEffectHostInfo.md)

#### Returns

`void`

#### Inherited from

[`EffectBase`](EffectBase.md).[`mount`](EffectBase.md#mount)

***

### readStyle()

> **readStyle**(): [`StyleOverride`](../interfaces/StyleOverride.md)

Required by style-effects; the renderer ignores it for transform-effects.
Subclasses with `target='style'` must override.

#### Returns

[`StyleOverride`](../interfaces/StyleOverride.md)

#### Overrides

[`EffectBase`](EffectBase.md).[`readStyle`](EffectBase.md#readstyle)

***

### readTransform()?

> `optional` **readTransform**(): [`TransformDelta`](../interfaces/TransformDelta.md)

Required by transform-effects; the renderer ignores it for style-effects.
Subclasses with `target='transform'` must override.

#### Returns

[`TransformDelta`](../interfaces/TransformDelta.md)

#### Inherited from

[`EffectBase`](EffectBase.md).[`readTransform`](EffectBase.md#readtransform)

***

### tick()

> **tick**(`deltaMs`): `boolean`

Optional per-frame advance. Subclasses override; the base no-ops. Return
`false` to retire the effect from the renderer's animation set.

#### Parameters

##### deltaMs

`number`

#### Returns

`boolean`

#### Overrides

[`EffectBase`](EffectBase.md).[`tick`](EffectBase.md#tick)

***

### update()

> **update**(`host`): `void`

#### Parameters

##### host

[`ShapeEffectHostInfo`](../interfaces/ShapeEffectHostInfo.md)

#### Returns

`void`

#### Inherited from

[`EffectBase`](EffectBase.md).[`update`](EffectBase.md#update)
