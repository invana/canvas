/**
 * `boardSteps` — the history as a person reads it: what was done on the board,
 * one step per entry, newest first. The Changes panel's rows in Explore.
 *
 * | Kept | Left out |
 * |---|---|
 * | every applied entry with an undoable part — a person's edits, pins, hides, filters, expansions | streamed entries (live feeds), record-only entries (selection, focus), anything never recorded (layout runs, the camera) |
 *
 * A step's sentence is the entry's `title`, written with the change ("Hid
 * Dubai", "Expanded Dublin Airport (+12)"); an untitled entry reads "Changed
 * the board" (view only) or "Changed the graph". Its `at` is a clock time
 * (`performance.timeOrigin + entry.at`). A step another entry took back is
 * `takenBack` and cannot be taken back again.
 */

import type { LogEntry } from '@invana/canvas-core';

/** How a step's row is signed: it brought something in, took something away, or changed it. */
export type BoardStepKind = 'add' | 'remove' | 'change';

/** One step on the board. */
export interface BoardStep {
  /** The entry's id — what `history.takeBack` takes. */
  id: string;
  /** What was done, as a sentence. */
  title: string;
  /** When, as epoch milliseconds (`new Date(at)`). */
  at: number;
  /** Who: `'user'`, `'engine'` (an expansion), `'assistant'`… */
  actor: string;
  kind: BoardStepKind;
  /** `history.takeBack` would reverse it. */
  canTakeBack: boolean;
  /** A later step took it back. */
  takenBack: boolean;
  /** Set on a take-back: the step it reversed. */
  takesBack?: string;
}

/** What `boardSteps` reads: `canvas.history` or an operation log. */
export interface BoardStepsSource {
  entries(): readonly LogEntry[];
  canTakeBack(entryId: string): boolean;
}

export interface BoardStepsOptions {
  /** Epoch ms of `performance.now()`'s zero. Default `performance.timeOrigin`. */
  timeOrigin?: number;
  /** Keep only the newest `limit` steps. Default all. */
  limit?: number;
}

/** The board's steps, newest first. */
export function boardSteps(history: BoardStepsSource, options: BoardStepsOptions = {}): BoardStep[] {
  const origin = options.timeOrigin ?? defaultTimeOrigin();
  const entries = history.entries();
  const takenBack = new Set<string>();
  for (const e of entries) if (e.takesBack) takenBack.add(e.takesBack);
  const out: BoardStep[] = [];
  for (let i = entries.length - 1; i >= 0; i--) {
    const entry = entries[i]!;
    if (entry.coalesced || !hasUndoablePart(entry)) continue;
    const title = entry.title ?? (entry.parts.some((p) => p.kind === 'data') ? 'Changed the graph' : 'Changed the board');
    const gone = takenBack.has(entry.id);
    out.push({
      id: entry.id,
      title,
      at: origin + entry.at,
      actor: entry.actor,
      kind: entry.takesBack ? 'change' : kindOf(title),
      canTakeBack: !gone && history.canTakeBack(entry.id),
      takenBack: gone,
      ...(entry.takesBack ? { takesBack: entry.takesBack } : {}),
    });
    if (options.limit !== undefined && out.length >= options.limit) break;
  }
  return out;
}

function hasUndoablePart(entry: LogEntry): boolean {
  return entry.parts.some((p) => p.kind === 'data' || p.undoable);
}

/** The row's sign, read from the sentence's verb. */
function kindOf(title: string): BoardStepKind {
  if (/^(Hid|Removed|Deleted|Collapsed|Unpinned|Cleared)\b/.test(title)) return 'remove';
  if (/^(Showed|Expanded|Added|Pinned|Connected)\b/.test(title)) return 'add';
  return 'change';
}

function defaultTimeOrigin(): number {
  const perf = (globalThis as { performance?: { timeOrigin?: number; now(): number } }).performance;
  if (perf?.timeOrigin !== undefined) return perf.timeOrigin;
  return Date.now() - (perf?.now() ?? 0);
}
