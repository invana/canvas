import { createContext, useContext } from 'react';

// src/CanvasContext.ts
var CanvasContext = createContext(null);
function useCanvas() {
  const canvas = useContext(CanvasContext);
  if (!canvas) {
    throw new Error("useCanvas() must be called inside a <Canvas> component");
  }
  return canvas;
}

export { CanvasContext, useCanvas };
//# sourceMappingURL=chunk-ND23TU4B.js.map
//# sourceMappingURL=chunk-ND23TU4B.js.map