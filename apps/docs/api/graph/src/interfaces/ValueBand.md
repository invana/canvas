# Interface: ValueBand\<T\>

One band of a [ValueLookup.bands](ValueLookup.md#bands) scale: a half-open numeric interval
mapped to a value.

A band matches when the bound value is `>= from` (when given) **and** `< to`
(when given); a band with neither bound is the catch-all. Bands are scanned
in declaration order and the **first match wins**, so the common shape is
descending thresholds ending in a catch-all — the data form of
`v >= 80 ? green : v >= 60 ? amber : red`.

## Type Parameters

### T

`T`

## Properties

### from?

> `readonly` `optional` **from?**: `number`

Inclusive lower bound. Omit for "no lower bound".

***

### to?

> `readonly` `optional` **to?**: `number`

Exclusive upper bound. Omit for "no upper bound".

***

### value

> `readonly` **value**: `T`

What this band resolves to.
