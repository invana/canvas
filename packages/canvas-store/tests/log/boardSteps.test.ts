/**
 * `boardSteps` — the history as a person reads it. See
 * `docs/rfcs/feat/2026-12-21-a-viewer-cannot-see-or-take-back-what-they-changed-on-a-board.md` (V3).
 */
import { describe, expect, it } from 'vitest';

import type { DataOpAdapter, Patch, StoreChange } from '@invana/canvas-core';

import { createMemoryStore } from '../../src/port/createMemoryStore';
import { createOperationLog, type ViewPatchMode } from '../../src/log/createOperationLog';
import { boardSteps } from '../../src/log/boardSteps';

interface S {
  definition: { color: string };
  interaction: { selection: Set<string> };
}

function setup() {
  let t = 0;
  const view = createMemoryStore<S>({ definition: { color: 'red' }, interaction: { selection: new Set() } });
  const classify = (patch: Patch, change: StoreChange<S>): ViewPatchMode => {
    if (change.action?.startsWith('edit:')) return patch.path[0] === 'definition' ? 'undoable' : 'skip';
    return patch.path[0] === 'interaction' ? 'record' : 'skip';
  };
  const log = createOperationLog<S>({ view, classify, actor: () => 'user', now: () => (t += 1000) });
  const ids = new Set<string>();
  const adapter: DataOpAdapter = {
    sourceId: 'data',
    recordsReplay: true,
    applyOps(ops, direction, opts) {
      for (const op of ops as Array<{ add: string }>) {
        if (direction === 'forward') ids.add(op.add);
        else ids.delete(op.add);
        if (opts?.record) log.recordData('data', [{ add: op.add }]);
      }
    },
  };
  log.registerSource(adapter);
  return { log, view, ids };
}

describe('boardSteps', () => {
  it('lists people’s steps newest first, with titles, clock times and a kind', () => {
    const { log, view } = setup();
    log.group({ title: 'Expanded Dublin Airport (+3)', actor: 'engine' }, () => log.recordData('data', [{ add: 'a' }]));
    log.group({ title: 'Hid Dubai' }, () => view.update((d) => void (d.definition.color = 'x'), 'edit:x'));
    view.update((d) => void (d.definition.color = 'y'), 'edit:y');
    view.update((d) => void d.interaction.selection.add('n'), 'select');
    log.recordData('data', [{ add: 'feed' }], 'feed:live', { coalesce: true });

    const steps = boardSteps(log, { timeOrigin: 1_000_000 });
    expect(steps.map((s) => [s.title, s.kind, s.actor])).toEqual([
      ['Changed the board', 'change', 'user'],
      ['Hid Dubai', 'remove', 'user'],
      ['Expanded Dublin Airport (+3)', 'add', 'engine'],
    ]);
    expect(steps[2]!.at).toBe(1_000_000 + log.entries()[0]!.at);
    expect(steps.every((s) => s.canTakeBack && !s.takenBack)).toBe(true);
  });

  it('marks a step taken back, and lists the take-back', () => {
    const { log } = setup();
    log.group({ title: 'Added A' }, () => log.recordData('data', [{ add: 'a' }]));
    const a = log.entries()[0]!.id;
    log.takeBack(a);
    const [back, added] = boardSteps(log, { timeOrigin: 0 });
    expect(back).toMatchObject({ title: 'Took back: Added A', takesBack: a, kind: 'change' });
    expect(added).toMatchObject({ id: a, takenBack: true, canTakeBack: false });
  });

  it('keeps the newest `limit` steps', () => {
    const { log, view } = setup();
    for (const c of ['a', 'b', 'c']) log.group({ title: c }, () => view.update((d) => void (d.definition.color = c), 'edit:c'));
    expect(boardSteps(log, { limit: 2 }).map((s) => s.title)).toEqual(['c', 'b']);
  });
});
