import { useCanvas } from './chunk-ND23TU4B.js';
import * as d3Sankey from '@invana/graph-layout-d3-sankey';
import { useEffect } from 'react';

function D3SankeyLayout2({
  id,
  targetLayerId = "graph",
  fitPadding = 80,
  options
}) {
  const canvas = useCanvas();
  useEffect(() => {
    const layer = canvas.layers.get(targetLayerId);
    if (!layer) {
      console.warn(
        `[canvas-react] <D3SankeyLayout> could not find layer "${targetLayerId}". Make sure the corresponding <GraphLayer> is mounted earlier in the JSX tree.`
      );
      return;
    }
    const layout = new d3Sankey.D3SankeyLayout({
      ...options ?? {},
      ...id ? { id, targetLayerId } : {}
    });
    if (fitPadding != null) {
      layout.events.on("end", ({ reason }) => {
        if (reason === "stopped") return;
        if (layout.runOptions.preserveCamera) return;
        if (layout.runOptions.fitCamera) return;
        if (canvas.autoFitArmed) return;
        requestAnimationFrame(() => canvas.fitView(fitPadding));
      });
    }
    if (id) {
      canvas.layouts.add(layout);
      return () => {
        canvas.layouts.remove(id);
      };
    }
    void layout.apply(layer);
    return () => {
      layout.stop();
    };
  }, [canvas, id, targetLayerId]);
  return null;
}

export { D3SankeyLayout2 as D3SankeyLayout };
//# sourceMappingURL=sankey.js.map
//# sourceMappingURL=sankey.js.map