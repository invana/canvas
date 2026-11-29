import { useEffect, type ReactNode } from 'react';
import type { ToolbarItemSpec, ToolbarSpec } from '@invana/canvas';

import { useCanvas } from '../CanvasContext';
import { toolbarSlots } from './slots';

export interface ToolbarProps extends Omit<ToolbarSpec, 'kind' | 'items'> {
  /** Panel id — its key in `definition.toolbars`. Changing it re-registers the panel. */
  id: string;
  /** Serialisable items (commands, toggles, widgets, dividers, text). */
  items?: readonly ToolbarItemSpec[];
  /**
   * Arbitrary React content, rendered **after** {@link items}. Not persisted:
   * the stored spec carries a `{ type: 'slot', slot: id }` placeholder and the
   * node lives in the canvas's runtime slot registry.
   */
  children?: ReactNode;
}

/**
 * Declares a **toolbar** — floating UI chrome pinned over the canvas — as
 * a child of `<Canvas>` / `<GraphCanvas>` / `<GraphCanvasApp>`, the same way
 * behaviours are declared.
 *
 * Headless: it renders `null`. On mount it writes its {@link ToolbarSpec}
 * to `canvas.store.view.definition.toolbars[id]` (via
 * `store.actions.toolbars`), replaces it whenever the props change, and
 * removes it on unmount. Drawing is done by the UI kit's `<Toolbars>`
 * projection (mounted automatically by `GraphCanvasApp`), so panels written any
 * other way — `canvas.update({ toolbars })`, an imported state, the Studio —
 * draw identically.
 *
 * `children` render through the slot registry, under the `<Canvas>` providers
 * but not under any provider placed between `<Canvas>` and this component.
 *
 * @example
 * <Toolbar id="view" position="bottom-right" orientation="vertical" items={[
 *   { type: 'command', command: 'camera.zoomIn', icon: 'zoom-in', label: 'Zoom in' },
 *   { type: 'command', command: 'camera.fit', icon: 'maximize', label: 'Fit' },
 * ]} />
 */
export function Toolbar({ id, items, children, ...layout }: ToolbarProps) {
  const canvas = useCanvas();
  const hasChildren = children !== undefined && children !== null && children !== false;

  const spec: ToolbarSpec = {
    kind: 'toolbar',
    ...layout,
    items: [...(items ?? []), ...(hasChildren ? [{ type: 'slot' as const, slot: id, key: 'children' }] : [])],
  };
  // Props arrive as fresh objects every render; compare by value.
  const specKey = JSON.stringify(spec);

  // Remove on unmount / id change. Declared before the writer so a changed id
  // drops the old panel before the new one is written.
  useEffect(() => () => canvas.store.actions.toolbars.remove(id), [canvas, id]);

  useEffect(() => {
    canvas.store.actions.toolbars.add(id, JSON.parse(specKey) as ToolbarSpec);
  }, [canvas, id, specKey]);

  useEffect(() => {
    if (!hasChildren) return;
    const slots = toolbarSlots(canvas);
    slots.set(id, children);
    return () => slots.delete(id, children);
  }, [canvas, id, hasChildren, children]);

  return null;
}
