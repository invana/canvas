import { useCanvas } from './chunk-ND23TU4B.js';
import * as maplibre from '@invana/graph-layer-maplibre';
import { useRef, useEffect, useMemo } from 'react';

function MapLayer2({ id = "map", zIndex = -100, ...options }) {
  const canvas = useCanvas();
  const layerRef = useRef(null);
  useEffect(() => {
    const layer = new maplibre.MapLayer({ id, zIndex, options });
    canvas.layers.add(layer);
    layerRef.current = layer;
    return () => {
      canvas.layers.remove(id);
      layerRef.current = null;
    };
  }, [canvas, id, zIndex]);
  const optionsKey = useMemo(() => JSON.stringify(options), [options]);
  useEffect(() => {
    layerRef.current?.setOptions(options);
  }, [optionsKey]);
  return null;
}
function GeoFeaturesLayer2({ id = "geo-features", zIndex = 5, mapLayerId, ...options }) {
  const canvas = useCanvas();
  const layerRef = useRef(null);
  useEffect(() => {
    const layer = new maplibre.GeoFeaturesLayer({ id, zIndex, options: { ...options, mapLayerId } });
    canvas.layers.add(layer);
    layerRef.current = layer;
    return () => {
      canvas.layers.remove(id);
      layerRef.current = null;
    };
  }, [canvas, id, zIndex, mapLayerId]);
  const optionsKey = useMemo(() => JSON.stringify(options), [options]);
  useEffect(() => {
    layerRef.current?.setOptions(options);
  }, [optionsKey]);
  return null;
}

export { GeoFeaturesLayer2 as GeoFeaturesLayer, MapLayer2 as MapLayer };
//# sourceMappingURL=maplibre.js.map
//# sourceMappingURL=maplibre.js.map