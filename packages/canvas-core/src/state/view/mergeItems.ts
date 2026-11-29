/**
 * **Merge item lists by key** — how an app's default items and a host's
 * overrides combine, for toolbars now and rails and menus later.
 *
 * - A default and an override with the same `key` merge: the override changes
 *   only the fields it names.
 * - `hidden: true` on an override removes the item.
 * - `before` / `after` place a new or moved item next to another key; an item
 *   that names neither goes at the end. Neither field is kept on the result.
 * - A plain string is the catalog item of that name with its defaults
 *   (`'fit'` ≡ `{ key: 'fit' }`); an entry with no `type` takes the catalog
 *   item of its key as its base, so `{ key: 'fit', args: { layerId } }` is the
 *   catalog's Fit with other args.
 * - An item with no key is matched by its type and its index among the keyless
 *   items of that type (the second keyless divider matches the second).
 *
 * Pure: imports nothing. The catalog arrives as a `resolve` function, so this
 * layer never knows which items exist.
 */

import type { ToolbarItemBase, ToolbarItemSpec } from './toolbars';

/**
 * An override for one item, matched by {@link key}: the fields to change, with
 * no `type`. The catalog item of the same key is its base when nothing else is.
 */
export interface ToolbarItemPatch extends Partial<ToolbarItemBase> {
  key: string;
  type?: undefined;
  [field: string]: unknown;
}

/** One entry in an item list as an author writes it: a full item, a patch by key, or a catalog key. */
export type ToolbarItemEntry = ToolbarItemSpec | ToolbarItemPatch | string;

/** Looks a catalog item up by name; `undefined` for a name the catalog lacks. */
export type ToolbarItemResolver = (key: string) => ToolbarItemSpec | undefined;

type Slot = { id: string; item: ToolbarItemSpec | ToolbarItemPatch | string };

const PLACEMENT = new Set(['before', 'after']);

/** The entry's key; a string is its own key. */
function keyOf(entry: ToolbarItemEntry): string | undefined {
  return typeof entry === 'string' ? entry : entry.key;
}

/** Drop `before` / `after`: they place an item, they are not part of it. */
function withoutPlacement<T extends object>(item: T): T {
  if (!('before' in item) && !('after' in item)) return item;
  return Object.fromEntries(Object.entries(item).filter(([k]) => !PLACEMENT.has(k))) as T;
}

/** Ids for a list: the key, or `type#n` for the n-th keyless item of that type. */
function identify(entries: readonly ToolbarItemEntry[]): string[] {
  const seen = new Map<string, number>();
  return entries.map((entry) => {
    const key = keyOf(entry);
    if (key !== undefined) return key;
    const type = (entry as { type?: string }).type ?? '';
    const n = seen.get(type) ?? 0;
    seen.set(type, n + 1);
    return `${type}#${n}`;
  });
}

/** Insert at `before` / `after` when that key is present, else at the end. */
function place(slots: Slot[], slot: Slot, before?: string, after?: string): void {
  const anchor = before ?? after;
  const at = anchor === undefined ? -1 : slots.findIndex((s) => s.id === anchor);
  if (at < 0) slots.push(slot);
  else slots.splice(before !== undefined ? at : at + 1, 0, slot);
}

/** Turn a string or a typeless patch into a full item through the catalog; `undefined` when it can't. */
function resolveEntry(entry: Slot['item'], resolve: ToolbarItemResolver): ToolbarItemSpec | undefined {
  if (typeof entry === 'string') return resolve(entry);
  if (entry.type !== undefined) return entry as ToolbarItemSpec;
  const base = resolve(entry.key);
  return base ? ({ ...base, ...entry, type: base.type } as ToolbarItemSpec) : undefined;
}

/**
 * Merge `overrides` into `defaults` by key. With `resolve`, every string and
 * typeless patch becomes a full item and one the catalog lacks is dropped;
 * without it they stay as written, for a later merge or the renderer to
 * resolve.
 */
export function mergeItems(
  defaults: readonly ToolbarItemEntry[],
  overrides: readonly ToolbarItemEntry[],
  resolve: ToolbarItemResolver,
): ToolbarItemSpec[];
export function mergeItems(
  defaults: readonly ToolbarItemEntry[],
  overrides: readonly ToolbarItemEntry[],
  resolve?: ToolbarItemResolver,
): ToolbarItemEntry[];
export function mergeItems(
  defaults: readonly ToolbarItemEntry[],
  overrides: readonly ToolbarItemEntry[],
  resolve?: ToolbarItemResolver,
): ToolbarItemEntry[] {
  const defaultIds = identify(defaults);
  const slots: Slot[] = defaults.map((item, i) => ({ id: defaultIds[i] as string, item }));
  const overrideIds = identify(overrides);

  overrides.forEach((override, i) => {
    const id = overrideIds[i] as string;
    const at = slots.findIndex((s) => s.id === id);
    const patch = typeof override === 'string' ? undefined : override;

    if (patch?.hidden === true) {
      if (at >= 0) slots.splice(at, 1);
      return;
    }
    const before = patch?.before;
    const after = patch?.after;

    if (at < 0) {
      place(slots, { id, item: patch ? withoutPlacement(patch) : override }, before, after);
      return;
    }
    const current = slots[at] as Slot;
    // A string matching a present key is that item with its defaults: nothing to change.
    const merged: Slot['item'] = patch
      ? (withoutPlacement(typeof current.item === 'string' ? { ...patch, key: current.item } : { ...current.item, ...patch }) as Slot['item'])
      : current.item;
    // Keep a full item's type when the patch names none.
    if (typeof merged !== 'string' && typeof current.item !== 'string' && merged.type === undefined) {
      (merged as { type?: string }).type = current.item.type;
    }
    if (before === undefined && after === undefined) {
      slots[at] = { id, item: merged };
      return;
    }
    slots.splice(at, 1);
    place(slots, { id, item: merged }, before, after);
  });

  if (!resolve) return slots.map((s) => s.item);
  const out: ToolbarItemSpec[] = [];
  for (const s of slots) {
    const item = resolveEntry(s.item, resolve);
    if (item) out.push(item);
  }
  return out;
}
