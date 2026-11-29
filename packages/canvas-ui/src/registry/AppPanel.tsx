import type { ReactNode } from 'react';
import type { Canvas, PanelSpec } from '@invana/canvas';
import { useCommandStates } from '@invana/canvas-react';
import { FloatingPanel } from '@invana/ui';

import { ToolbarItems } from '../toolbar/ToolbarItems';
import { useAppRegistry } from './AppRegistry';

export interface AppPanelProps {
  /** The panel to draw. */
  spec: PanelSpec;
  /** The app's live canvas. */
  canvas: Canvas;
  /** Closes the panel — its ✕, and the `close` its component receives. */
  onClose: () => void;
  /** Class on the card. */
  className?: string;
}

/**
 * Draws one {@link PanelSpec} on the kit's `FloatingPanel`: its title, the
 * value of its `count` command beside it, its `actions` items, and its body —
 * the component its `component` names in the app's registry, handed `options`.
 * A name the registry lacks draws a line saying so.
 */
export function AppPanel({ spec, canvas, onClose, className }: AppPanelProps): ReactNode {
  const { panels } = useAppRegistry();
  const Body = panels[spec.component];
  const { states } = useCommandStates(spec.count ? [{ command: spec.count }] : [], canvas);
  const count = states[0]?.value;

  return (
    <FloatingPanel
      title={spec.title}
      aside={count ?? undefined}
      actions={spec.actions && spec.actions.length > 0 ? <ToolbarItems items={spec.actions} canvas={canvas} /> : undefined}
      onClose={onClose}
      className={className}
    >
      {Body ? (
        <Body canvas={canvas} options={spec.options ?? {}} close={onClose} />
      ) : (
        <p className="text-muted-foreground p-3 text-sm">No panel is registered as “{spec.component}”.</p>
      )}
    </FloatingPanel>
  );
}
