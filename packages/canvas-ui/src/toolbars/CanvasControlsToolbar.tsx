import type { ReactNode } from 'react';
import type { Canvas } from '@invana/canvas';
import { Lock, LockOpen } from 'lucide-react';

import { ToolbarControls, applyIconOverrides } from '../components';
import type { ToolbarIcon, ToolbarControl } from '../components';
import { useToolbarItems } from '../toolbar/ToolbarItems';
import { catalogItems } from '../toolbar/catalog';

export interface CanvasControlsToolbarProps {
  /** Override the baked icons, by item key. */
  icons?: Partial<Record<'zoom-in' | 'zoom-out' | 'fit' | 'lock', ToolbarIcon>>;
  /** Stack direction. Default `'vertical'`. */
  orientation?: 'horizontal' | 'vertical';
  /** Layer id the fit-to-content button targets. Default `'graph'`. */
  fitLayerId?: string;
  /** Show zoom +/- buttons. Default `true`. */
  showZoom?: boolean;
  /** Show the fit-to-content button. Default `true`. */
  showFit?: boolean;
  /**
   * Controlled lock state. Lock is **not** auto-wired (what "locked" disables —
   * pan, node-drag, … — is app policy). Provide both `locked` and `onToggleLock`
   * to render the toggle.
   */
  locked?: boolean;
  onToggleLock?: () => void;
  /** Explicit canvas instance; forwarded to each smart control. Defaults to context canvas. */
  canvas?: Canvas | null;
  /** Extra controls appended after the presets — any React node. */
  children?: ReactNode;
  className?: string;
}

/**
 * Turnkey view controls — the canvas equivalent of React Flow's `<Controls>`.
 * Zoom +/- and fit are control specs (`camera.zoomIn` / `camera.zoomOut` /
 * `camera.fit`); lock stays **controlled** (pass `locked` + `onToggleLock`). Append extra
 * controls as `children`.
 *
 * @example
 * // in a header slot
 * header={{ right: <CanvasControlsToolbar orientation="horizontal" /> }}
 * // floating over the canvas
 * <Toolbar id="controls" position="bottom-left"><CanvasControlsToolbar /></Toolbar>
 */
export function CanvasControlsToolbar({
  icons,
  orientation = 'vertical',
  fitLayerId = 'graph',
  showZoom = true,
  showFit = true,
  locked,
  onToggleLock,
  canvas,
  children,
  className,
}: CanvasControlsToolbarProps) {
  // Zoom + fit only (no auto-lock — this overlay's lock is controlled).
  const specs = catalogItems([...(showZoom ? ['zoom-in', 'zoom-out'] : []), ...(showFit ? [{ key: 'fit', args: { layerId: fitLayerId } }] : [])]);
  const items: ToolbarControl[] = [...useToolbarItems(specs, { canvas })];
  // The lock is the host's state (`locked` + `onToggleLock`), not a command.
  if (locked !== undefined && onToggleLock) {
    items.push({
      type: 'toggle',
      key: 'lock',
      icon: LockOpen,
      activeIcon: Lock,
      label: 'Lock view',
      activeLabel: 'Unlock view',
      active: locked,
      onToggle: onToggleLock,
    });
  }
  if (children) {
    items.push({ type: 'custom', key: 'children', render: () => children });
  }
  return (
    <ToolbarControls items={applyIconOverrides(items, icons)} orientation={orientation} className={className} />
  );
}
