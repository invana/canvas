import { boardDensity, ModellerApp, VisualiserApp, CanvasDensityProvider, ExplorerApp, useApplyTypeStyling, EXPLORER_IDS } from './chunk-N4MKBRFH.js';
export { EXPAND_PAGE_SIZE } from './chunk-N4MKBRFH.js';
import { createContext, useState, useCallback, useMemo, useEffect, useRef, useContext } from 'react';
import { usePanelExpand, usePanelHeader, PanelHeaderActions } from '@invana/boards';
import { useStepper, Presenter, Button } from '@invana/ui';
import { SlidersHorizontal } from 'lucide-react';
import { jsx, jsxs } from 'react/jsx-runtime';
import { GraphCanvas, ThemeBehaviour, CanvasThemeSync, GraphLayer, NodeScaleLODBehaviour, EdgeScaleLODBehaviour, HoverActivateBehaviour, ClickSelectBehaviour, FocusBehaviour, useGraphCanvas } from '@invana/canvas-react';
import { MapLayer } from '@invana/canvas-react/maplibre';
import { projectLngLat } from '@invana/graph-layer-maplibre';

// src/apps/panel/types.ts
var DEFAULT_CANVAS_ID = "canvas";
var AppPanelsContext = createContext(null);
function AppPanelsProvider({ resolveData, expand, typeName, menus, children }) {
  const [engines, setEngines] = useState({});
  const register = useCallback((canvasId, canvas) => {
    setEngines((prev) => prev[canvasId] === canvas ? prev : { ...prev, [canvasId]: canvas });
  }, []);
  const value = useMemo(
    () => ({ resolveData, expand, typeName, menus, engines, register }),
    [resolveData, expand, typeName, menus, engines, register]
  );
  return /* @__PURE__ */ jsx(AppPanelsContext.Provider, { value, children });
}
function useAppPanelsContext(kind) {
  const value = useContext(AppPanelsContext);
  if (!value) {
    throw new Error(
      `A "${kind}" panel must be rendered inside a <AppPanelsProvider>.`
    );
  }
  return value;
}
function usePanelApp(canvasId = DEFAULT_CANVAS_ID) {
  return useAppPanelsContext("canvas-*").engines[canvasId] ?? null;
}
var NARROW_PX = 480;
function AppCanvasPanel({ options }) {
  const { resolveData, register, expand, typeName, menus } = useAppPanelsContext("canvas");
  const canvasId = options.canvasId ?? DEFAULT_CANVAS_ID;
  const data = useMemo(() => resolveData(options.dataRef), [resolveData, options.dataRef]);
  const onReady = useCallback((canvas) => register(canvasId, canvas), [register, canvasId]);
  const seed = JSON.stringify(options.styling ?? {});
  const [styling, setStyling] = useState(() => options.styling ?? {});
  useEffect(() => setStyling(JSON.parse(seed)), [seed]);
  const railKey = options.panels?.join("\0");
  const pickPanels = useMemo(() => {
    const ids = railKey === void 0 ? null : railKey.split("\0");
    return ids ? (defaults) => ids.flatMap((id) => defaults.filter((p) => p.id === id)) : void 0;
  }, [railKey]);
  const rest = options.density ?? "quiet";
  const [controls, setControls] = useState(rest === "on");
  useEffect(() => setControls(rest === "on"), [rest]);
  const { expanded: maximised, setExpanded } = usePanelExpand();
  const { hasHeader } = usePanelHeader();
  const canMaximise = hasHeader && setExpanded != null;
  const [pointerOver, setPointerOver] = useState(false);
  const [narrow, setNarrow] = useState(false);
  const footprint = useRef(null);
  const maximisedRef = useRef(maximised);
  maximisedRef.current = maximised;
  useEffect(() => {
    const el = footprint.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const watch = new ResizeObserver(([entry]) => {
      if (entry && !maximisedRef.current) setNarrow(entry.contentRect.width <= NARROW_PX);
    });
    watch.observe(el);
    return () => watch.disconnect();
  }, []);
  const density = boardDensity({
    density: controls ? "on" : rest === "on" ? "quiet" : rest,
    maximised,
    narrow,
    pointerOver
  });
  if (!data) {
    return /* @__PURE__ */ jsxs("p", { className: "text-muted-foreground p-3 text-base", children: [
      "No graph for ",
      /* @__PURE__ */ jsx("span", { className: "font-mono", children: options.dataRef }),
      "."
    ] });
  }
  const shared = {
    data,
    onReady,
    ...options.config ? { config: options.config } : {},
    ...options.preference ? { preference: options.preference } : {}
  };
  const app = options.app ?? "explorer";
  if (app === "modeller") {
    return /* @__PURE__ */ jsx("div", { className: "min-h-0 flex-1", children: /* @__PURE__ */ jsx(ModellerApp, { ...shared }) });
  }
  if (app === "visualiser") {
    return /* @__PURE__ */ jsx("div", { className: "min-h-0 flex-1", children: /* @__PURE__ */ jsx(VisualiserApp, { ...shared }) });
  }
  const controlsButton = maximised || narrow && !canMaximise ? null : /* @__PURE__ */ jsx(
    Button,
    {
      variant: "ghost",
      size: "icon-xs",
      "aria-label": "Controls",
      "aria-pressed": controls && !narrow,
      title: narrow ? "Controls \u2014 opens the full view" : "Controls",
      onClick: () => narrow ? setExpanded?.(true) : setControls((on) => !on),
      children: /* @__PURE__ */ jsx(SlidersHorizontal, {})
    }
  );
  const headerActions = !controlsButton ? null : hasHeader ? /* @__PURE__ */ jsx(PanelHeaderActions, { children: controlsButton }) : /* @__PURE__ */ jsx("div", { className: "absolute top-1 right-1 z-10 flex items-center gap-1", children: controlsButton });
  return /* @__PURE__ */ jsx(
    "div",
    {
      ref: footprint,
      className: "relative min-h-0 flex-1",
      onPointerEnter: () => setPointerOver(true),
      onPointerLeave: () => setPointerOver(false),
      children: /* @__PURE__ */ jsxs("div", { className: "flex h-full flex-col", children: [
        headerActions,
        /* @__PURE__ */ jsx("div", { className: "min-h-0 flex-1", children: /* @__PURE__ */ jsx(CanvasDensityProvider, { density, children: /* @__PURE__ */ jsx(
          ExplorerApp,
          {
            ...shared,
            styling,
            onStylingChange: setStyling,
            defaultPanel: options.defaultPanel ?? null,
            canvasId,
            policies: { inspect: narrow ? "none" : "popover" },
            ...expand ? { expand } : {},
            ...typeName ? { typeName } : {},
            ...menus ? { menus } : {},
            ...pickPanels ? { panels: pickPanels } : {}
          }
        ) }) })
      ] })
    }
  );
}
AppCanvasPanel.expandable = true;
var degrees = (value) => {
  const n = typeof value === "string" ? Number(value) : value;
  return typeof n === "number" && Number.isFinite(n) ? n : void 0;
};
function placeOnMap(data, geo) {
  const at = [];
  const nodes = data.nodes.flatMap((n) => {
    const g = geo[n.type ?? ""];
    const values = n.data ?? {};
    const lat = g && degrees(values[g.lat]);
    const lng = g && degrees(values[g.lon]);
    if (lat === void 0 || lng === void 0 || Math.abs(lat) > 90 || Math.abs(lng) > 180) return [];
    at.push({ lng, lat });
    const { x, y } = projectLngLat([lng, lat]);
    return [{ ...n, position: { x, y } }];
  });
  const kept = new Set(nodes.map((n) => n.id));
  const edges = data.edges.filter((e) => kept.has(e.source) && kept.has(e.target));
  return { graph: { nodes, edges }, at };
}
function mapView(at) {
  if (!at.length) return { center: [0, 20], zoom: 1 };
  const lngs = at.map((p) => p.lng);
  const lats = at.map((p) => p.lat);
  const [west, east, south, north] = [Math.min(...lngs), Math.max(...lngs), Math.min(...lats), Math.max(...lats)];
  const span = Math.max(east - west, (north - south) * 1.6, 0.5);
  return { center: [(west + east) / 2, (south + north) / 2], zoom: Math.min(10, Math.max(1, Math.log2(300 / span))) };
}
function MapReady({ onReady }) {
  const canvas = useGraphCanvas();
  useEffect(() => {
    onReady(canvas);
    return () => onReady(null);
  }, [canvas, onReady]);
  return null;
}
function MapPanel({ options }) {
  const board = useAppPanelsContext("map");
  const canvasId = options.canvasId ?? DEFAULT_CANVAS_ID;
  const { resolveData, register } = board;
  const data = useMemo(() => resolveData(options.dataRef), [resolveData, options.dataRef]);
  const geoKey = JSON.stringify(options.geo);
  const placed = useMemo(() => data ? placeOnMap(data, options.geo) : void 0, [data, geoKey]);
  const viewKey = JSON.stringify(mapView(placed?.at ?? []));
  const view = useMemo(() => JSON.parse(viewKey), [viewKey]);
  const [canvas, setCanvas] = useState(null);
  const onReady = useCallback(
    (c) => {
      setCanvas(c);
      register(canvasId, c);
    },
    [register, canvasId]
  );
  const stylingKey = JSON.stringify(options.styling ?? {});
  const styling = useMemo(() => options.styling ?? {}, [stylingKey]);
  useApplyTypeStyling(canvas, EXPLORER_IDS.graph, styling, true);
  const config = useMemo(() => {
    return {
      activeLayout: "none",
      // positions are geographic
      fitOnLoad: false,
      // the map owns the camera
      layers: {
        map: options.basemap === "none" ? { styleUrl: null } : { basemap: "themed", styleUrl: options.styleUrl || null },
        graph: {
          node: {
            style: {
              shape: { kind: "circle", radius: 4 },
              bgStrokeColor: 16777215,
              bgStrokeWidth: 0.8,
              labelFontSize: 10,
              labelPlacement: "bottom",
              labelOffsetY: 4,
              labelMinZoom: 64
              // camera scale is 2 ** map zoom: labels from map zoom 6
            }
          },
          edge: {
            style: {
              shape: { pathType: "bezier", pathStyleOpts: { axis: "h", tension: 0.35 } },
              strokeWidth: 0.8,
              strokeAlpha: 0.5,
              arrowTargetShape: "none"
            }
          }
        }
      }
    };
  }, [options.basemap, options.styleUrl]);
  if (!data || !placed) {
    return /* @__PURE__ */ jsxs("p", { className: "text-muted-foreground p-3 text-base", children: [
      "No graph for ",
      /* @__PURE__ */ jsx("span", { className: "font-mono", children: options.dataRef }),
      "."
    ] });
  }
  return /* @__PURE__ */ jsxs("div", { className: "flex min-h-0 flex-1 flex-col", children: [
    /* @__PURE__ */ jsx("div", { className: "relative min-h-0 flex-1", children: /* @__PURE__ */ jsxs(GraphCanvas, { autoResize: true, config, className: "h-full w-full", children: [
      /* @__PURE__ */ jsx(ThemeBehaviour, { id: "theme" }),
      /* @__PURE__ */ jsx(CanvasThemeSync, { source: "library" }),
      /* @__PURE__ */ jsx(MapLayer, { id: "map", center: view.center, zoom: view.zoom }),
      /* @__PURE__ */ jsx(GraphLayer, { id: EXPLORER_IDS.graph, data: placed.graph }),
      /* @__PURE__ */ jsx(NodeScaleLODBehaviour, { id: "node-scale-lod", layers: [{ targetLayerId: EXPLORER_IDS.graph, sizePx: 3 }] }),
      /* @__PURE__ */ jsx(EdgeScaleLODBehaviour, { id: "edge-scale-lod", layers: [{ targetLayerId: EXPLORER_IDS.graph, strokeWidthPx: 0.8 }] }),
      /* @__PURE__ */ jsx(HoverActivateBehaviour, { id: "hover", targetLayerId: EXPLORER_IDS.graph, state: "highlighted" }),
      /* @__PURE__ */ jsx(ClickSelectBehaviour, { id: EXPLORER_IDS.clickSelect, targetLayerId: EXPLORER_IDS.graph }),
      /* @__PURE__ */ jsx(FocusBehaviour, { id: "focus", targetLayerId: EXPLORER_IDS.graph }),
      /* @__PURE__ */ jsx(MapReady, { onReady })
    ] }) }),
    options.note && /* @__PURE__ */ jsx("p", { className: "text-muted-foreground border-t px-3 py-1 text-xs", children: options.note })
  ] });
}
var INTENT = { fit: "all", focus: "focus" };
function useCanvasScript() {
  const { engines } = useAppPanelsContext("canvas script");
  const live = useRef(engines);
  live.current = engines;
  const seen = useRef(/* @__PURE__ */ new Map());
  const clear = useCallback((canvasId) => {
    live.current[canvasId]?.store.actions.focus.clear();
  }, []);
  const show = useCallback(
    (lit) => {
      for (const id of Object.keys(live.current)) if (id !== lit?.canvasId) clear(id);
      if (!lit) return;
      const canvas = live.current[lit.canvasId];
      if (!canvas) return;
      if (!seen.current.has(lit.canvasId))
        seen.current.set(lit.canvasId, { x: canvas.camera.x, y: canvas.camera.y, zoom: canvas.camera.scale });
      if (lit.ids.length) canvas.store.actions.focus.set(lit.ids, true);
      else canvas.store.actions.focus.clear();
      if (lit.camera) canvas.store.actions.cameraIntent.request(INTENT[lit.camera]);
    },
    [clear]
  );
  const release = useCallback(() => {
    for (const id of Object.keys(live.current)) clear(id);
    for (const [id, was] of seen.current) live.current[id]?.camera.animateTo(was, { durationMs: 450 });
    seen.current.clear();
  }, [clear]);
  return useMemo(() => ({ show, release }), [show, release]);
}
function AppStory({ steps, onStep, onClose, label, playEvery = 5e3 }) {
  const stepper = useStepper({ count: steps.length, initial: 0, playEvery });
  const script = useCanvasScript();
  const step = steps[Math.max(stepper.index, 0)];
  const told = useRef(onStep);
  told.current = onStep;
  useEffect(() => {
    if (!step) return;
    told.current(step);
    script.show(step.canvas);
  }, [step, script]);
  useEffect(
    () => () => {
      script.release();
      told.current(null);
    },
    [script]
  );
  const shown = steps.map((s) => ({ id: s.id, title: s.title, narration: s.narration }));
  return /* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center p-3", children: /* @__PURE__ */ jsx(
    Presenter,
    {
      stepper,
      steps: shown,
      ...label ? { label } : {},
      onClose,
      className: "pointer-events-auto w-full max-w-2xl shadow-lg"
    }
  ) });
}

// src/apps/panel/index.ts
var APP_PANELS = {
  canvas: AppCanvasPanel,
  map: MapPanel
};

export { APP_PANELS, AppCanvasPanel, AppPanelsProvider, AppStory, DEFAULT_CANVAS_ID, MapPanel, mapView, placeOnMap, useCanvasScript, usePanelApp };
//# sourceMappingURL=app-panels.js.map
//# sourceMappingURL=app-panels.js.map