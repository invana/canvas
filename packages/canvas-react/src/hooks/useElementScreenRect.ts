import { useContext, useEffect, useState } from 'react';
import type { Canvas, IElementRenderer, Rect } from '@invana/canvas';

import { CanvasContext } from '../CanvasContext';

export interface UseElementScreenRectOptions {
  /** The layer that draws the element — its renderer knows the drawn bounds. */
  layerId: string;
}

/** A layer that hands out its element renderer (`GraphLayer` does). */
interface RendererLayer {
  getRenderer(): IElementRenderer | undefined;
}

/**
 * The box an element (a node's shape) is drawn in, **on screen** — CSS pixels
 * relative to the canvas host's top-left — kept live as the camera pans and
 * zooms, a layout moves the element and the data changes. `null` while the
 * element is not drawn (not yet placed, removed, or `id` is `null`) and while
 * it lies wholly outside the viewport.
 *
 * Headless: it returns a rect and draws nothing. A host positions its own UI
 * over the element with it — an inline name field over a just-placed node,
 * a badge, a callout.
 *
 * Reads the layer renderer's world bounds (`getShapeWorldBounds`) through the
 * camera once per rendered frame (`render:loop:tick`, after the layers drew)
 * and re-renders only when the rect changed, so a still board costs one bounds
 * read per frame and no React work.
 *
 * @param id The element (shape) id; `null` reads nothing.
 * @param options `layerId` — the layer that draws it.
 * @param canvas Explicit engine; defaults to the enclosing `<Canvas>`. Unlike
 *   most hooks it does not throw with neither: a host beside the root (an
 *   overlay sibling) passes its engine once the root's ref has it, and reads
 *   `null` until then.
 */
export function useElementScreenRect(
  id: string | null,
  options: UseElementScreenRectOptions,
  canvas?: Canvas | null,
): Rect | null {
  const fromContext = useContext(CanvasContext);
  const resolved = canvas ?? fromContext;
  const { layerId } = options;
  const [rect, setRect] = useState<Rect | null>(null);

  useEffect(() => {
    if (id === null || !resolved) {
      setRect(null);
      return;
    }
    const read = (): void => {
      const next = screenRectOf(resolved, layerId, id);
      setRect((prev) => (sameRect(prev, next) ? prev : next));
    };
    read();
    return resolved.events.on('render:loop:tick', read);
  }, [resolved, layerId, id]);

  return rect;
}

/** The element's drawn bounds projected to the screen, or `null` when undrawn or off-screen. */
function screenRectOf(canvas: Canvas, layerId: string, id: string): Rect | null {
  const layer = canvas.layers.get(layerId) as unknown as Partial<RendererLayer> | undefined;
  const bounds = typeof layer?.getRenderer === 'function' ? layer.getRenderer()?.getShapeWorldBounds(id) : null;
  if (!bounds) return null;
  const cam = canvas.camera;
  const tl = cam.toScreen(bounds.x, bounds.y);
  const rect = { x: tl.x, y: tl.y, width: bounds.width * cam.scale, height: bounds.height * cam.scale };
  const offScreen = rect.x + rect.width < 0 || rect.y + rect.height < 0 || rect.x > cam.screenWidth || rect.y > cam.screenHeight;
  return offScreen ? null : rect;
}

/** Equal to the half pixel — a sub-pixel jitter does not re-render. */
function sameRect(a: Rect | null, b: Rect | null): boolean {
  if (a === null || b === null) return a === b;
  return (
    Math.abs(a.x - b.x) < 0.5 &&
    Math.abs(a.y - b.y) < 0.5 &&
    Math.abs(a.width - b.width) < 0.5 &&
    Math.abs(a.height - b.height) < 0.5
  );
}
