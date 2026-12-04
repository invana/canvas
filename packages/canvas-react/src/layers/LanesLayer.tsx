import * as graph from '@invana/graph';
import { useEffect, useMemo, useRef } from 'react';
import type { LanesLayerOptions } from '@invana/graph';

import { useCanvas } from '../CanvasContext';

export interface LanesLayerProps extends Omit<LanesLayerOptions, 'graphLayerId'> {
  /** Layer id; default `'lanes'`. Changing this remounts the layer. */
  id?: string;
  /** Source `GraphLayer` id whose nodes the lanes hold; default `'graph'`. */
  graphLayerId?: string;
  /** Paint order; default `-1`, under the graph. Changing it remounts the layer. */
  zIndex?: number;
}

/**
 * Declarative wrapper for `@invana/graph` `LanesLayer` — one titled band per
 * lane behind the graph.
 *
 * Reactive: every option but the identity props (`lanes`, `laneBy`, padding,
 * colours) applies live via `layer.setOptions(...)`. `id`, `graphLayerId` and
 * `zIndex` are identity — changing any remounts.
 */
export function LanesLayer({ id = 'lanes', graphLayerId = 'graph', zIndex = -1, ...options }: LanesLayerProps) {
  const canvas = useCanvas();
  const layerRef = useRef<graph.LanesLayer | null>(null);

  useEffect(() => {
    const layer = new graph.LanesLayer({ id, zIndex, options: { graphLayerId, ...options } });
    canvas.layers.add(layer);
    layerRef.current = layer;
    return () => {
      canvas.layers.remove(id);
      layerRef.current = null;
    };
    // Options are applied reactively below; identity recreates.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canvas, id, graphLayerId, zIndex]);

  const optionsKey = useMemo(() => JSON.stringify(options), [options]);
  useEffect(() => {
    layerRef.current?.setOptions(options);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [optionsKey]);

  return null;
}
