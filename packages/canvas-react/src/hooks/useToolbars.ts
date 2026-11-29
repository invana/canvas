import { useCallback, useSyncExternalStore, type ReactNode } from 'react';
import type { Canvas, CanvasView, ToolbarSpec } from '@invana/canvas';

import { toolbarSlots } from '../toolbar/slots';
import { useResolvedCanvas } from './useResolvedCanvas';
import { useStore } from './useStore';

const selectToolbars = (s: CanvasView): Record<string, ToolbarSpec> => s.definition.toolbars;

/**
 * Every toolbar in `definition.toolbars`, keyed by id — re-renders
 * only when that slice changes.
 */
export function useToolbars(canvas?: Canvas | null): Record<string, ToolbarSpec> {
  const resolved = useResolvedCanvas(canvas);
  return useStore(resolved.store.view, selectToolbars);
}

/** The runtime node registered for slot `name` (see `Toolbar` children), or `undefined`. */
export function useToolbarSlot(name: string, canvas?: Canvas | null): ReactNode {
  const resolved = useResolvedCanvas(canvas);
  const slots = toolbarSlots(resolved);
  const get = useCallback(() => slots.get(name), [slots, name]);
  return useSyncExternalStore(slots.subscribe, get, get);
}
