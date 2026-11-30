/**
 * Board density — which toolbar items a canvas on a board draws at each density,
 * and what sets the density.
 *
 * An item shows from the density it names up (default `'on'`); a canvas outside a
 * board has no density and shows everything.
 */
import { describe, expect, it } from 'vitest';
import type { CanvasDensity, ToolbarItemSpec } from '@invana/canvas';

import { boardDensity, itemsAtDensity, showsAtDensity } from '../src/toolbar/density';

const item = (key: string, density?: CanvasDensity): ToolbarItemSpec => ({
  type: 'command',
  key,
  command: 'camera.fit',
  label: key,
  ...(density ? { density } : {}),
});
const keys = (items: readonly ToolbarItemSpec[]) => items.map((i) => i.key);

describe('items by density', () => {
  const items = [item('legend', 'quiet'), item('fit', 'hover'), item('undo'), item('stepper', 'full')];

  it('an item shows from its density up; one naming none shows from "on"', () => {
    expect(keys(itemsAtDensity(items, 'quiet'))).toEqual(['legend']);
    expect(keys(itemsAtDensity(items, 'hover'))).toEqual(['legend', 'fit']);
    expect(keys(itemsAtDensity(items, 'on'))).toEqual(['legend', 'fit', 'undo']);
    expect(keys(itemsAtDensity(items, 'full'))).toEqual(['legend', 'fit', 'undo', 'stepper']);
  });

  it('no density — a canvas not on a board — shows every item', () => {
    expect(keys(itemsAtDensity(items, null))).toEqual(['legend', 'fit', 'undo', 'stepper']);
  });

  it('an unknown density falls back: an item shows from "on", a canvas shows everything', () => {
    expect(showsAtDensity('loud' as CanvasDensity, 'hover')).toBe(false);
    expect(showsAtDensity('loud' as CanvasDensity, 'on')).toBe(true);
    expect(showsAtDensity('fit' as CanvasDensity, 'on')).toBe(true);
    expect(showsAtDensity(undefined, 'loud' as CanvasDensity)).toBe(true);
  });

  it('a divider left leading or doubled by the hidden items goes with them', () => {
    const row: ToolbarItemSpec[] = [item('a', 'quiet'), { type: 'divider', key: 'd' }, item('b')];
    expect(keys(itemsAtDensity(row, 'quiet'))).toEqual(['a']);
  });
});

describe('what sets the density', () => {
  const rest = { maximised: false, narrow: false, pointerOver: false };

  it('rests at the panel’s density; hover shows only under the pointer', () => {
    expect(boardDensity({ ...rest, density: 'quiet' })).toBe('quiet');
    expect(boardDensity({ ...rest, density: 'on' })).toBe('on');
    expect(boardDensity({ ...rest, density: 'hover' })).toBe('quiet');
    expect(boardDensity({ ...rest, density: 'hover', pointerOver: true })).toBe('hover');
  });

  it('maximised is full; a narrow panel stays quiet', () => {
    expect(boardDensity({ ...rest, density: 'quiet', maximised: true })).toBe('full');
    expect(boardDensity({ ...rest, density: 'on', narrow: true })).toBe('quiet');
    expect(boardDensity({ ...rest, density: 'hover', narrow: true, pointerOver: true })).toBe('quiet');
    expect(boardDensity({ ...rest, density: 'on', narrow: true, maximised: true })).toBe('full');
  });
});
