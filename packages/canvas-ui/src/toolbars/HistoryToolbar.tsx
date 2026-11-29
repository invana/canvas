import type { Canvas, ToolbarItemSpec } from '@invana/canvas';

import { ToolbarControls, applyIconOverrides } from '../components';
import type { ToolbarIcon } from '../components';
import { useToolbarItems } from '../toolbar/ToolbarItems';
import { catalogItems } from '../toolbar/catalog';

export interface HistoryToolbarProps {
  /** Override the baked icons, by item key. */
  icons?: Partial<Record<'undo' | 'redo' | 'redraw', ToolbarIcon>>;
  /** Stack direction. Default `'horizontal'`. */
  orientation?: 'horizontal' | 'vertical';
  /** Append a redraw button after undo/redo. Default `true`. */
  showRedraw?: boolean;
  /** Layer the history / redraw target. Default `'graph'`. */
  layerId?: string;
  /** Explicit canvas instance; defaults to the context canvas. */
  canvas?: Canvas | null;
  className?: string;
}

/**
 * History bar — undo / redo (`history.*`) plus an optional redraw button
 * (`graph.redraw`), drawn from control specs like a saved panel. Undo / redo
 * are `canvas.history` on any canvas — graph and definition edits alike.
 */
export function HistoryToolbar({
  icons,
  orientation = 'horizontal',
  showRedraw = true,
  layerId,
  canvas,
  className,
}: HistoryToolbarProps) {
  const specs: ToolbarItemSpec[] = [
    ...catalogItems(['undo', 'redo']),
    ...(showRedraw
      ? [{ type: 'command', key: 'redraw', command: 'graph.redraw', ...(layerId ? { args: { layerId } } : {}), icon: 'refresh', label: 'Redraw' } as ToolbarItemSpec]
      : []),
  ];
  const items = useToolbarItems(specs, { canvas });
  return <ToolbarControls items={applyIconOverrides(items, icons)} orientation={orientation} className={className} />;
}
