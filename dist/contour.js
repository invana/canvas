import { useCanvas } from './chunk-ND23TU4B.js';
import * as contour from '@invana/graph-layer-d3-contour';
import { useRef, useEffect, useMemo } from 'react';

function DensityContourFillLayer2({
  id = "density",
  graphLayerId = "graph",
  zIndex = -1,
  recomputeOnLayout = true,
  ...options
}) {
  const canvas = useCanvas();
  const layerRef = useRef(null);
  useEffect(() => {
    const layer = new contour.DensityContourFillLayer({
      id,
      zIndex,
      options: { graphLayerId, ...options }
    });
    canvas.layers.add(layer);
    layerRef.current = layer;
    let offEnd;
    if (recomputeOnLayout) {
      offEnd = canvas.events.on("layout:run:end", ({ id: layoutId, reason }) => {
        if (reason !== "settled") return;
        if (typeof recomputeOnLayout === "string" && layoutId !== recomputeOnLayout) return;
        layerRef.current?.recompute();
      });
    }
    return () => {
      offEnd?.();
      canvas.layers.remove(id);
      layerRef.current = null;
    };
  }, [canvas, id, graphLayerId, zIndex, recomputeOnLayout]);
  const optionsKey = useMemo(() => JSON.stringify(options), [options]);
  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;
    layer.setOptions(options);
    layer.recompute();
  }, [optionsKey]);
  return null;
}
function DensityContourStrokeLayer2({
  id = "density-stroke",
  graphLayerId = "graph",
  zIndex = -1,
  recomputeOnLayout = true,
  ...options
}) {
  const canvas = useCanvas();
  const layerRef = useRef(null);
  useEffect(() => {
    const layer = new contour.DensityContourStrokeLayer({
      id,
      zIndex,
      options: { graphLayerId, ...options }
    });
    canvas.layers.add(layer);
    layerRef.current = layer;
    let offEnd;
    if (recomputeOnLayout) {
      offEnd = canvas.events.on("layout:run:end", ({ id: layoutId, reason }) => {
        if (reason !== "settled") return;
        if (typeof recomputeOnLayout === "string" && layoutId !== recomputeOnLayout) return;
        layerRef.current?.recompute();
      });
    }
    return () => {
      offEnd?.();
      canvas.layers.remove(id);
      layerRef.current = null;
    };
  }, [canvas, id, graphLayerId, zIndex, recomputeOnLayout]);
  const optionsKey = useMemo(() => JSON.stringify(options), [options]);
  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;
    layer.setOptions(options);
    layer.recompute();
  }, [optionsKey]);
  return null;
}

export { DensityContourFillLayer2 as DensityContourFillLayer, DensityContourStrokeLayer2 as DensityContourStrokeLayer };
//# sourceMappingURL=contour.js.map
//# sourceMappingURL=contour.js.map