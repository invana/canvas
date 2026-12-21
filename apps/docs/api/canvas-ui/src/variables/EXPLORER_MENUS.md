# Variable: EXPLORER\_MENUS

> `const` **EXPLORER\_MENUS**: `Required`\<[`SpecStore`](../../../canvas/src/variables/SpecStore.md)\>

The board's right-click menus, as item-catalog keys: every verb it offers on
its own — layout, fit, history, the minimap and grid, hide, focus, copy, and
in Edit add · edit · delete. The expand rows — Expand · out · in · along ▸ ·
Collapse on a node, Expand along on a relationship, Expand all · Collapse all
on a selection — appear once the board has an `ExpandSource` (`ExplorerApp`'s
`expand`). A host changes them by key (`ExplorerApp`'s `menus`).
