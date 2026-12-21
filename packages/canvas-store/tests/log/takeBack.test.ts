/**
 * `OperationLog.takeBack` — one applied entry reversed on its own, as a new
 * undoable entry. See
 * `docs/rfcs/feat/2026-12-21-a-viewer-cannot-see-or-take-back-what-they-changed-on-a-board.md`
 * (F1; V1, V2).
 */
import { describe, expect, it } from 'vitest';

import type { DataOpAdapter, Patch, StoreChange } from '@invana/canvas-core';

import { createMemoryStore } from '../../src/port/createMemoryStore';
import { createOperationLog, type ViewPatchMode } from '../../src/log/createOperationLog';

interface S {
  definition: { color: string; size: number };
  interaction: { selection: Set<string> };
}

const classify = (patch: Patch, change: StoreChange<S>): ViewPatchMode => {
  if (change.action?.startsWith('edit:')) return patch.path[0] === 'definition' ? 'undoable' : 'skip';
  if (patch.path[0] === 'interaction') return 'record';
  return 'skip';
};

/** A toy source of ids whose `record: true` replay records its own ops, as a graph store does. */
function setup({ recordsReplay = true }: { recordsReplay?: boolean } = {}) {
  const view = createMemoryStore<S>({ definition: { color: 'red', size: 1 }, interaction: { selection: new Set() } });
  const log = createOperationLog<S>({ view, classify, actor: () => 'user' });
  const ids = new Set<string>();
  type Op = { add?: string; remove?: string };
  const write = (op: Op, record: boolean): void => {
    if (op.add) ids.add(op.add);
    if (op.remove) ids.delete(op.remove);
    if (record) log.recordData('data', [op]);
  };
  const adapter: DataOpAdapter = {
    sourceId: 'data',
    recordsReplay,
    applyOps(ops, direction, opts) {
      const list = (direction === 'forward' ? ops : [...ops].reverse()) as Op[];
      for (const op of list) {
        write(direction === 'forward' ? op : { ...(op.remove ? { add: op.remove } : {}), ...(op.add ? { remove: op.add } : {}) }, opts?.record === true);
      }
    },
  };
  log.registerSource(adapter);
  const add = (id: string, title: string): string => {
    log.group({ title }, () => write({ add: id }, true));
    return log.entries().at(-1)!.id;
  };
  const color = (c: string, title: string): string => {
    log.group({ title }, () => view.update((d) => void (d.definition.color = c), 'edit:color'));
    return log.entries().at(-1)!.id;
  };
  return { view, log, ids, add, color };
}

describe('takeBack', () => {
  it('reverses one older entry and leaves the others, as a new undoable entry', () => {
    const { log, ids, add, color, view } = setup();
    const a = add('A', 'Added A');
    const b = color('blue', 'Coloured blue');
    add('C', 'Added C');

    expect(log.canTakeBack(a)).toBe(true);
    expect(log.takeBack(a)).toBe(true);
    expect([...ids]).toEqual(['C']);
    expect(view.getState().definition.color).toBe('blue');
    const entries = log.entries();
    expect(entries).toHaveLength(4);
    expect(entries.at(-1)).toMatchObject({ title: 'Took back: Added A', takesBack: a });

    // The take-back undoes like any entry.
    log.undo();
    expect([...ids].sort()).toEqual(['A', 'C']);
    log.redo();
    expect([...ids]).toEqual(['C']);

    // A view entry, too.
    log.takeBack(b);
    expect(view.getState().definition.color).toBe('red');
  });

  it('writes the old value over a later change to the same field (as git revert)', () => {
    const { log, color, view } = setup();
    const first = color('blue', 'Blue');
    color('green', 'Green');
    log.takeBack(first);
    expect(view.getState().definition.color).toBe('red');
  });

  it('refuses an entry that is not applied, unknown, or held by a source that cannot record a replay', () => {
    const { log, add } = setup();
    const a = add('A', 'Added A');
    log.undo();
    expect(log.takeBack(a)).toBe(false);
    expect(log.takeBack('nope')).toBe(false);

    const other = setup({ recordsReplay: false });
    const b = other.add('B', 'Added B');
    expect(other.log.canTakeBack(b)).toBe(false);
    expect(other.log.takeBack(b)).toBe(false);
    expect([...other.ids]).toEqual(['B']);
  });

  it('refuses a streamed entry and one with nothing undoable', () => {
    const { log, view } = setup();
    log.recordData('data', [{ add: 'S' }], 'feed', { coalesce: true });
    const streamed = log.entries().at(-1)!.id;
    expect(log.takeBack(streamed)).toBe(false);
    view.update((d) => void d.interaction.selection.add('x'), 'select');
    const recordOnly = log.entries().at(-1)!.id;
    expect(log.takeBack(recordOnly)).toBe(false);
  });
});
