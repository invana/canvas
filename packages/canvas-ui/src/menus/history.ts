/**
 * The history entry a plain Undo would revert — what the board's status lines
 * check before offering *Undo*, so an Undo never takes back a later step.
 */

import type { Canvas } from '@invana/canvas';

/** The id of the entry plain undo would revert, or `undefined`. */
export function newestUndoableId(canvas: Canvas): string | undefined {
  const entries = canvas.history.entries();
  for (let i = entries.length - 1; i >= 0; i--) {
    const e = entries[i]!;
    if (e.coalesced) continue;
    if (e.parts.some((p) => p.kind === 'data' || p.undoable)) return e.id;
  }
  return undefined;
}
