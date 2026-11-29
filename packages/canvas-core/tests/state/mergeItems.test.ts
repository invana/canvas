/**
 * `mergeItems` — an app's default items and a host's overrides combine by key
 * (`docs/graph-canvas-apps-plan.md` §3.1, M1–M4).
 */

import { describe, expect, it } from 'vitest';

import { mergeItems, type ToolbarItemResolver } from '../../src/state/view/mergeItems';
import type { ToolbarItemSpec } from '../../src/state/view/toolbars';

const zoomIn: ToolbarItemSpec = { type: 'command', key: 'zoom-in', command: 'camera.zoomIn', icon: 'zoom-in', label: 'Zoom in' };
const fit: ToolbarItemSpec = { type: 'command', key: 'fit', command: 'camera.fit', icon: 'maximize', label: 'Fit to content' };
const lock: ToolbarItemSpec = { type: 'toggle', key: 'lock', command: 'view.lock', icon: 'lock-open', label: 'Lock view' };
const CATALOG: Record<string, ToolbarItemSpec> = { 'zoom-in': zoomIn, fit, lock };
const resolve: ToolbarItemResolver = (key) => CATALOG[key];

const keys = (items: readonly unknown[]) => items.map((i) => (typeof i === 'string' ? i : (i as { key?: string; type: string }).key ?? i));

describe('mergeItems', () => {
  it('overrides only the fields an override names', () => {
    const out = mergeItems([zoomIn, fit], [{ key: 'fit', args: { layerId: 'graph' }, label: 'Fit' }], resolve);
    expect(out[1]).toEqual({ ...fit, args: { layerId: 'graph' }, label: 'Fit' });
    expect(out[0]).toBe(zoomIn);
  });

  it('removes an item an override hides', () => {
    expect(keys(mergeItems([zoomIn, fit, lock], [{ key: 'fit', hidden: true }], resolve))).toEqual(['zoom-in', 'lock']);
  });

  it('places a new or moved item at before / after, else at the end', () => {
    const added = mergeItems([zoomIn, fit], [{ ...lock, before: 'fit' }], resolve);
    expect(keys(added)).toEqual(['zoom-in', 'lock', 'fit']);
    expect(added[1]).not.toHaveProperty('before');
    expect(keys(mergeItems([zoomIn, fit, lock], [{ key: 'zoom-in', after: 'lock' }], resolve))).toEqual(['fit', 'lock', 'zoom-in']);
    expect(keys(mergeItems([zoomIn], [{ ...lock, after: 'missing' }], resolve))).toEqual(['zoom-in', 'lock']);
  });

  it('resolves a string to the catalog item with its defaults', () => {
    expect(mergeItems(['zoom-in'], ['fit', { key: 'lock', label: 'Freeze' }], resolve)).toEqual([zoomIn, fit, { ...lock, label: 'Freeze' }]);
  });

  it('drops a key the catalog lacks, and keeps it unresolved without a catalog', () => {
    expect(mergeItems([zoomIn], ['nope', { key: 'gone', label: 'Gone' }], resolve)).toEqual([zoomIn]);
    expect(mergeItems(['fit'], ['nope'])).toEqual(['fit', 'nope']);
  });

  it('matches keyless dividers by type and index', () => {
    const defaults: ToolbarItemSpec[] = [zoomIn, { type: 'divider' }, fit, { type: 'divider' }, lock];
    expect(keys(mergeItems(defaults, [{ type: 'divider' }, { type: 'divider', hidden: true }], resolve))).toEqual([
      'zoom-in',
      { type: 'divider' },
      'fit',
      'lock',
    ]);
  });
});
