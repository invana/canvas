import type { Canvas, ToolbarItemSpec } from '@invana/canvas';

import { ToolbarControls, applyIconOverrides } from '../components';
import type { ToolbarIcon } from '../components';
import { useToolbarItems } from '../toolbar/ToolbarItems';
import { catalogItems } from '../toolbar/catalog';

export interface EditToolbarProps {
  /** Override the baked icons, by item key. */
  icons?: Partial<Record<'cut' | 'copy' | 'paste' | 'erase', ToolbarIcon>>;
  /** Stack direction. Default `'horizontal'`. */
  orientation?: 'horizontal' | 'vertical';
  /** Show the erase button. Default `true`. */
  showClear?: boolean;
  /** Id of the `ClickSelectBehaviour` selection is read from. Default `'click-select'`. */
  clickSelectId?: string;
  /** Layer that erase / clipboard target. Default `'graph'`. */
  layerId?: string;
  /** Explicit canvas instance; defaults to the context canvas. */
  canvas?: Canvas | null;
  className?: string;
}

/**
 * Editor bar — cut / copy / paste / erase (`clipboard.*` + `graph.erase`),
 * drawn from control specs like a saved panel. Erase is selection-aware (deletes the selection when something is
 * selected, otherwise clears the layer). Needs a `ClickSelectBehaviour`;
 * the clipboard is built into `GraphCanvas` (on a plain `Canvas`, mount
 * `<GraphClipboardProvider>`); undo is `canvas.history` everywhere.
 */
export function EditToolbar({
  icons,
  orientation = 'horizontal',
  showClear = true,
  clickSelectId,
  layerId,
  canvas,
  className,
}: EditToolbarProps) {
  const selection = clickSelectId ? { clickSelectId } : undefined;
  const specs: ToolbarItemSpec[] = [
    { type: 'command', key: 'cut', command: 'clipboard.cut', ...(selection ? { args: selection } : {}), icon: 'scissors', label: 'Cut' },
    { type: 'command', key: 'copy', command: 'clipboard.copy', ...(selection ? { args: selection } : {}), icon: 'copy', label: 'Copy' },
    { type: 'command', key: 'paste', command: 'clipboard.paste', ...(selection ? { args: selection } : {}), icon: 'clipboard-paste', label: 'Paste' },
    ...(showClear
      ? catalogItems([
          {
            key: 'erase',
            ...(layerId || clickSelectId
              ? { args: { ...(layerId ? { layerId } : {}), ...(clickSelectId ? { clickSelectId } : {}) } }
              : {}),
          },
        ])
      : []),
  ];
  const items = useToolbarItems(specs, { canvas });
  return (
    <ToolbarControls items={applyIconOverrides(items, icons)} orientation={orientation} className={className} />
  );
}
