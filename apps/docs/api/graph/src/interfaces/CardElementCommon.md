# Interface: CardElementCommon

Fields shared by every [CardElement](../type-aliases/CardElement.md): identity, position, visibility.

## Properties

### hidden?

> `optional` **hidden?**: `boolean`

Hidden elements are kept in the template but not drawn (layers eye-toggle).

***

### hitId?

> `optional` **hitId?**: `string`

Promotes this element to an addressable **sub-part**: the renderer reports
the topmost `hitId` under the pointer and turns it into `shape:partover` /
`shape:partout`, so a consumer can hover, right-click or anchor against a
*row* rather than the whole card. Honoured on `rect` / `circle` elements
(the engine's `CompositePart` carries it on those kinds); ignored on the
rest. A transparent full-width `rect` with a `hitId` is the idiomatic way
to make a whole row hoverable.

***

### id

> **id**: `string`

***

### label?

> `optional` **label?**: `string`

Optional human label shown in the designer's layers list.

***

### requires?

> `optional` **requires?**: `string`

Draw this element only when this dotted path resolves to a **non-nullish**
value. `0` and `''` are values, not absences.

The card equivalent of a badge's presence rule, and the thing that lets an
interpolated string stay honest: a footer reading
`'L{data.lineRange.0}–{data.lineRange.1}'` must not render `L–` for the 253
records of `invanaCodeKg` that carry no line range. A resolver said this
with `p.lineRange ? … : ''`; this says it as data.

***

### unless?

> `optional` **unless?**: `string`

The inverse of [requires](#requires): draw this element only when this dotted
path resolves to a **nullish** value. Pair two variants of one element —
a card's name runs full width `unless: 'data.change'`, and narrower
`requires: 'data.change'`, leaving room for the change chip.

***

### x

> **x**: `number`

Top-left X relative to the card (1:1 with the designer canvas).

***

### y

> **y**: `number`

Top-left Y relative to the card.
