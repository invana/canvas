/**
 * The view dock every floating app draws bottom-left — the minimap over a
 * `zoom-field · fit · lock` bar, one width — and the margin it and the other
 * floating chrome keep from the board's edge. Shared, so the Explorer and the
 * Modeller dock look the same.
 *
 * | Name | Value | Used for |
 * |---|---|---|
 * | `APP_EDGE` | 12 px | every floating toolbar's `offset`, the minimap's margin |
 * | `APP_DOCK.width` | 232 px | the minimap and the bar under it |
 * | `APP_DOCK.minimapHeight` | 116 px | the minimap |
 * | `APP_DOCK.barHeight` | 32 px | the bar — the minimap sits this much higher |
 */

/** The board's edge margin for floating chrome, in px. */
export const APP_EDGE = 12;

/** The view dock's size: the minimap over a bar, one width. */
export const APP_DOCK = { width: 232, minimapHeight: 116, barHeight: 32 } as const;
