import { useCanvas } from './chunk-ND23TU4B.js';
import * as elk from '@invana/graph-layout-elkjs';
import { useEffect } from 'react';

function ElkLayout2({
  id,
  targetLayerId = "graph",
  fitPadding = 80,
  fitOptions,
  options
}) {
  const canvas = useCanvas();
  useEffect(() => {
    const layer = canvas.layers.get(targetLayerId);
    if (!layer) {
      console.warn(
        `[canvas-react] <ElkLayout> could not find layer "${targetLayerId}". Make sure the corresponding <GraphLayer> is mounted earlier in the JSX tree.`
      );
      return;
    }
    const layout = new elk.ElkLayout({
      ...options ?? {},
      ...id ? { id, targetLayerId } : {}
    });
    if (fitPadding != null) {
      layout.events.on("end", ({ reason }) => {
        if (reason === "stopped") return;
        if (layout.runOptions.preserveCamera) return;
        if (layout.runOptions.fitCamera) return;
        if (canvas.autoFitArmed) return;
        requestAnimationFrame(() => canvas.fitView(fitPadding, fitOptions));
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

export { ElkLayout2 as ElkLayout };
//# sourceMappingURL=elk.js.map
//# sourceMappingURL=elk.js.map