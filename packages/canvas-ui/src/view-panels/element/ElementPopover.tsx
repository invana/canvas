// ElementPopover — the Element card at the node: the card's `popover` size, placed
// beside the node it reads and kept there as the camera pans and zooms and the
// layout moves the node.
//
// | Placement | Rule |
// |---|---|
// | side | right of the node, vertically centred on it |
// | flip | left of the node when the right side would leave the canvas |
// | clamp | inside the canvas, `margin` from every edge |
// | off screen | not drawn while the node is off screen; back with it |
// | size | `width` wide; at most 60% of the canvas tall, scrolling past that |
//
// Headless about *which* node: the host passes `nodeId` (Explorer passes the
// inspected node) and decides what closes it. Esc calls `onClose`. Render it as
// an in-canvas child (inside `GraphCanvasApp`), where the screen rect
// `useElementScreenRect` reports is measured from.
import type { Canvas } from '@invana/canvas';
import { useElementScreenRect } from '@invana/canvas-react';
import { cn } from '@invana/ui';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import type { PropertyRenderer } from '../../components';
import { ElementCard } from './ElementCard';

export interface ElementPopoverProps {
  /** The live canvas engine. */
  canvas: Canvas | null;
  /** The node to draw the card for; `null` draws nothing. */
  nodeId: string | null;
  /** GraphLayer the node is read from. Default `'graph'`. */
  layerId?: string;
  /** Closes the popover — the card's ✕ and Esc. */
  onClose: () => void;
  /** Opens the same element in the rail's Element panel — draws *Open in panel* when given. */
  onOpenPanel?: () => void;
  /** Keys the host keeps out of sight. */
  hiddenKeys?: (key: string) => boolean;
  /** Extra property renderers, tried before the built-ins. */
  renderers?: PropertyRenderer[];
  /** A renderer kind forced for a key (`'masked'` draws `••••`). */
  hints?: Record<string, string>;
  /** Card width, px. Default `300`. */
  width?: number;
  /** Space between the node and the card, px. Default `12`. */
  gap?: number;
  /** Space kept from the canvas edges, px. Default `12`. */
  margin?: number;
  /** Extra classes on the card. */
  className?: string;
}

/** Most of the canvas height the card may take before it scrolls. */
const MAX_HEIGHT_SHARE = 0.6;

/** The Element card at `nodeId`, following it. */
export function ElementPopover({
  canvas,
  nodeId,
  layerId = 'graph',
  onClose,
  onOpenPanel,
  hiddenKeys,
  renderers,
  hints,
  width = 300,
  gap = 12,
  margin = 12,
  className,
}: ElementPopoverProps): ReactNode {
  const rect = useElementScreenRect(nodeId, { layerId }, canvas);
  const box = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const [area, setArea] = useState({ width: 0, height: 0 });
  const [cardHeight, setCardHeight] = useState(0);

  // The canvas area, for flipping and clamping.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const read = (): void => setArea({ width: el.clientWidth, height: el.clientHeight });
    read();
    const observer = new ResizeObserver(read);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Esc closes — never while typing in a field.
  useEffect(() => {
    if (nodeId === null) return;
    const onKey = (e: KeyboardEvent): void => {
      if (e.key !== 'Escape') return;
      if (e.target instanceof HTMLElement && e.target.closest('input, textarea, select, [contenteditable]')) return;
      onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [nodeId, onClose]);

  let placement: { left: number; top: number; maxHeight: number } | null = null;
  if (nodeId !== null && rect && area.width > 0) {
    const right = rect.x + rect.width + gap;
    const fitsRight = right + width <= area.width - margin;
    const x = fitsRight ? right : rect.x - gap - width;
    const left = Math.max(margin, Math.min(x, area.width - width - margin));
    const maxHeight = Math.round(area.height * MAX_HEIGHT_SHARE);
    const h = Math.min(cardHeight, maxHeight);
    const y = rect.y + rect.height / 2 - h / 2;
    const top = Math.max(margin, Math.min(y, area.height - h - margin));
    placement = { left, top, maxHeight };
  }

  // The card's own height, for centring and clamping; it changes with the element.
  const shown = placement !== null;
  useEffect(() => {
    const el = card.current;
    if (!shown || !el) return;
    const read = (): void => setCardHeight(el.offsetHeight);
    read();
    const observer = new ResizeObserver(read);
    observer.observe(el);
    return () => observer.disconnect();
  }, [shown, nodeId]);

  return (
    <div ref={box} className="pointer-events-none absolute inset-0 z-[4] overflow-hidden">
      {nodeId !== null && placement && (
        <div
          ref={card}
          role="dialog"
          aria-label="Element card"
          className={cn(
            'bg-popover text-popover-foreground border-border pointer-events-auto absolute overflow-y-auto rounded-md border shadow-md',
            className,
          )}
          style={{ left: placement.left, top: placement.top, width, maxHeight: placement.maxHeight }}
        >
          <ElementCard
            canvas={canvas}
            elementId={nodeId}
            size="popover"
            layerId={layerId}
            onClose={onClose}
            {...(onOpenPanel ? { onOpenPanel } : {})}
            {...(hiddenKeys ? { hiddenKeys } : {})}
            {...(renderers ? { renderers } : {})}
            {...(hints ? { hints } : {})}
          />
        </div>
      )}
    </div>
  );
}
