/** Shared by the Showcase stories: run a change once a board's data has landed. */

import type { GraphCanvas, GraphLayer } from '@invana/graph';

/**
 * Run `apply` on the `graph` layer once it holds data — now if it does, else on
 * its first `data:changed`. The data may land after the canvas is ready.
 */
export function whenLoaded(canvas: GraphCanvas | null, apply: (layer: GraphLayer) => void, layerId = 'graph'): void {
  const layer = canvas?.layers.get<GraphLayer>(layerId);
  if (!layer) return;
  if ([...layer.store.nodes()].length > 0) apply(layer);
  else {
    const off = layer.events.on('data:changed', () => {
      off();
      apply(layer);
    });
  }
}
