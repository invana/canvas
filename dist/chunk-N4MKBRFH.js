import { mergeItems, select, boardSteps, mergeConfig, deepMerge } from '@invana/canvas';
import { jsx, jsxs, Fragment as Fragment$1 } from 'react/jsx-runtime';
import { createContext, useState, useEffect, useMemo, Fragment, useRef, useLayoutEffect, useContext, isValidElement, useCallback, createElement, useSyncExternalStore, useReducer } from 'react';
import { Accordion, AccordionItem, AccordionTrigger, Badge, AccordionContent, cn, TooltipProvider, Tooltip, TooltipTrigger, TooltipContent, Separator, NavVertical, NavHorizontal, Button, Toggle, Eyebrow, PropertyList, PropertyRow, Alert, AlertDescription, ClampedText, AlertTitle, MenuItem, HoverCard, HoverCardTrigger, HoverCardContent, SegmentedControl, useStepper, StepperControls, Legend, LegendItem, FloatingPanel, DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuSeparator, DropdownMenuLabel, DropdownMenuRadioItem, DropdownMenuItem, DropdownMenuShortcut, Popover, PopoverTrigger, PopoverContent, EmptyState, AnnotationRow, AuthorMark, DiffList, DiffRow, Spinner, Card, RichSelect, TreeView, ScrollArea, CardContent, PanelStack, CardHeader, CardTitle, Presenter, ToggleGroup, ToggleGroupItem, Kbd, TabbedPanel } from '@invana/ui';
import { useCanvas, useGraphCanvasUpdate, useCanvasMessage, useResolvedCanvas, useZoom, useSelection, useCanvasEvent, CanvasContext, DevInfoLayer, useCanvasImageExport, useCanvasStateJson, MiniMapLayer, usePlaybook, useGraphCanvas, useAppMode, GraphCanvasContext, useCommandStates, APP_MODE_COMMAND, useUnsavedChanges, useEntityEditor, useInspectTarget, useElementScreenRect, useHistoryEntries, useToolbars, useStore, useContextMenu, ContextMenuBehaviour, inAppMode, GraphCanvas, BackgroundLayer, ThemeBehaviour, CanvasThemeSync, GraphLayer, WheelZoomBehaviour, DragPanBehaviour, DragNodeBehaviour, ParallelEdgeBehaviour, TextResolutionLODBehaviour, HoverActivateBehaviour, Toolbar, D3ForceLayout, NodeCentralityBehaviour, EdgeLODBehaviour, PinchZoomBehaviour, FocusBehaviour, ClickSelectBehaviour, BrushSelectBehaviour, LassoSelectBehaviour, ClickViewBehaviour, KeyboardShortcutsBehaviour, AppModes, AppToolKeys, ClickInspectBehaviour, UnsavedChangesBehaviour, UnsavedGhostLayer, CreateNodeBehaviour, DrawEdgeBehaviour, useUnsavedGuard, HoverElementPreviewBehaviour, useViewContext, useStyleEditorSection, useClipboard, useClearGraph, GraphClipboardProvider, useLayoutsSection, useSelectMode, useTool, CollapseExpandBehaviour, NodeLabelLODBehaviour, hasWebGPUApi, hasWebGL, canUseWebGPU, useBehaviourInstance, useToolbarSlot, ColorByBehaviour, EntranceBehaviour, useLayout, LabelCollisionBehaviour } from '@invana/canvas-react';
export { CanvasThemeSync } from '@invana/canvas-react';
import { List, Globe, Share2, Hexagon, GitCommitVertical, CircleDot, Highlighter, Type, ArrowUpRight, SquarePen, Spline, CirclePlus, Map as Map$1, Diff, Rows3, History, Palette, Filter, Presentation, ScanEye, MessageSquareText, BoxSelect, StickyNote, Pencil, Compass, Cable, Waypoints, CornerDownRight, Minus, Grid3x3, Lasso, SquareDashedMousePointer, Trash2, Eraser, ClipboardPaste, Copy, Scissors, Keyboard, Mouse, Move, Pin, LocateFixed, ArrowRight, ArrowLeft, ArrowDown, ArrowUp, Hand, MousePointer2, Image, Download, Info, Layers, Settings, Search, X, Plus, Moon, Sun, Redo2, Undo2, RefreshCw, Play, LockOpen, Lock, Crosshair, Shrink, Expand, Scan, Maximize, ZoomOut, ZoomIn, ArrowUpDown, TriangleAlert, MonitorX, Zap, Gauge, ImageDown, FileJson, Upload, RotateCcw, Square, ChevronDown, LayoutGrid, Orbit, Workflow, Network, EyeOff, Eye, CircleCheck, CircleAlert, MousePointerClick, HelpCircle, PinOff, PanelRight, Maximize2, Circle, Check, Link2, MapPin, Ruler, SquareDashed, ChevronLeft, Table, MoreHorizontal, Frame, Boxes } from 'lucide-react';
import { FormField, Input, Textarea, Select, SelectTrigger, SelectValue, SelectContent, SelectItem, ColorSwatches, Switch, SettingsPanel } from '@invana/forms';
import { useForm, useWatch, FormProvider, useFieldArray } from 'react-hook-form';
import { remapLayoutPresets, DEFAULT_LAYOUT_PRESETS, DEFAULT_EDGE_STATES, edgesThinned, EDGE_DENSITY, readableLabel, isAnnotationElement, ANNOTATION_COUNT_TYPE, activeRules, findNodes, resolveField, readValueKey, readCssColor, BUILT_IN_STYLINGS, BUILT_IN_STRUCTURES, UNKNOWN_TYPE, schemaSignature, UNSAVED_COUNT_COMMAND, edgeAlphaForCount, thinsEdges, schemaCardStructure, deriveSchema, selectedElementIds, filterFields, FILTER_OPS, NUMERIC_FILTER_OPS, recordsOnly, schemaTableCard, annotationTemplates, GroupFramesLayer, ANNOTATION_VALUE_TYPE, ANNOTATION_NODE_TYPE, ANNOTATION_VALUE_CARD_HEIGHT, ANNOTATION_CARD_HEIGHT, ANNOTATION_CARD_WIDTH, ANNOTATION_EDGE_TYPE, placeBeside, resolveNodeSize, ANNOTATION_TYPES } from '@invana/graph';
export { defaultEdgeTypeOf, defaultNodeTypeOf, deriveSchema, schemaSignature } from '@invana/graph';
import { colorSlotByString, dataVar } from '@invana/styling/color';
import { useTheme, AppLayoutV2 } from '@invana/themes';
import { ElkLayout } from '@invana/canvas-react/elk';
import { D3ForceLayout as D3ForceLayout$1 } from '@invana/graph-layout-d3-force';

// src/toolbar/defineToolbarItems.ts
function defineToolbarItems(items) {
  return items;
}
var PAN_STEP = 80;
var ITEMS = defineToolbarItems([
  // Camera
  { type: "command", key: "zoom-in", command: "camera.zoomIn", icon: "zoom-in", label: "Zoom in" },
  { type: "command", key: "zoom-out", command: "camera.zoomOut", icon: "zoom-out", label: "Zoom out" },
  { type: "widget", key: "zoom", widget: "zoom-readout" },
  { type: "choice", key: "zoom-level", command: "camera.zoomTo", label: "Zoom" },
  { type: "command", key: "zoom-100", command: "camera.zoomTo", args: { value: 1 }, label: "Zoom to 100%", text: "100%" },
  { type: "command", key: "fit", command: "camera.fit", icon: "maximize", label: "Fit to content" },
  { type: "command", key: "fit-pinned", command: "graph.fitPinned", icon: "pin", label: "Show all pinned", shortcut: "\u21E72" },
  { type: "command", key: "reset", command: "camera.reset", icon: "locate", label: "Reset view" },
  // Each arrow reveals what lies that way, so the content moves the other way.
  { type: "command", key: "pan-left", command: "camera.pan", args: { dx: PAN_STEP }, icon: "arrow-left", label: "Pan left" },
  { type: "command", key: "pan-up", command: "camera.pan", args: { dy: PAN_STEP }, icon: "arrow-up", label: "Pan up" },
  { type: "command", key: "pan-down", command: "camera.pan", args: { dy: -PAN_STEP }, icon: "arrow-down", label: "Pan down" },
  { type: "command", key: "pan-right", command: "camera.pan", args: { dx: -PAN_STEP }, icon: "arrow-right", label: "Pan right" },
  { type: "widget", key: "pan-pad", widget: "pan-pad" },
  // View + input
  {
    type: "toggle",
    key: "lock",
    command: "view.lock",
    icon: "lock-open",
    activeIcon: "lock",
    label: "Lock view",
    activeLabel: "Unlock view"
  },
  { type: "toggle", key: "grid", command: "background.grid", icon: "grid", label: "Toggle grid" },
  { type: "toggle", key: "input-pan", command: "behaviour.toggle", args: { id: "pan" }, icon: "hand", label: "Drag to pan" },
  { type: "toggle", key: "input-zoom", command: "behaviour.toggle", args: { id: "zoom" }, icon: "mouse", label: "Wheel zoom" },
  {
    type: "toggle",
    key: "input-keyboard",
    command: "behaviour.toggle",
    args: { id: "keyboard-camera" },
    icon: "keyboard",
    label: "Keyboard camera"
  },
  {
    type: "toggle",
    key: "theme",
    command: "theme.toggle",
    icon: "moon",
    activeIcon: "sun",
    label: "Switch to dark theme",
    activeLabel: "Switch to light theme"
  },
  // History + edit
  { type: "command", key: "undo", command: "history.undo", icon: "undo", label: "Undo" },
  { type: "command", key: "redo", command: "history.redo", icon: "redo", label: "Redo" },
  { type: "command", key: "cut", command: "clipboard.cut", icon: "scissors", label: "Cut" },
  { type: "command", key: "copy", command: "clipboard.copy", icon: "copy", label: "Copy" },
  { type: "command", key: "paste", command: "clipboard.paste", icon: "clipboard-paste", label: "Paste" },
  { type: "command", key: "delete", command: "clipboard.delete", icon: "eraser", label: "Delete selection" },
  { type: "command", key: "clear", command: "graph.clear", icon: "trash", label: "Clear canvas" },
  // "Clear canvas", or "Erase selection" with a "Selection" caption while something is selected.
  {
    type: "command",
    key: "erase",
    command: "graph.erase",
    icon: "eraser",
    label: "Clear canvas",
    activeLabel: "Erase selection",
    activeText: "Selection"
  },
  // Graph
  { type: "choice", key: "select-mode", command: "select.mode", label: "Select" },
  { type: "choice", key: "edge-type", command: "graph.edgeType", label: "Edges" },
  { type: "choice", key: "layout", command: "layout.activate", label: "Layout" },
  {
    type: "command",
    key: "run-layout",
    command: "layout.toggle",
    icon: "play",
    activeIcon: "stop",
    label: "Run layout",
    activeLabel: "Stop layout"
  },
  { type: "command", key: "redraw", command: "graph.redraw", icon: "refresh", label: "Redraw" },
  // Modeller
  { type: "choice", key: "tool", command: "tool.active", label: "Tool", display: "segmented" },
  { type: "choice", key: "node-kind", command: "tool.nodeKind", label: "Shape" },
  // One tool each, on `tool.active` — pressed while it is in hand. N · C are `<AppToolKeys>`' defaults.
  { type: "toggle", key: "node-tool", command: "tool.active", args: { value: "add" }, icon: "node-add", label: "Add node (N)" },
  { type: "toggle", key: "connect-tool", command: "tool.active", args: { value: "connect" }, icon: "connect", label: "Connect (C)" },
  // App modes — the board's `<AppModes>` holds `app.mode`; Esc comes back.
  { type: "toggle", key: "present", command: "app.mode", args: { value: "present" }, icon: "presentation", label: "Present", shortcut: "\u2318\\" },
  // Menu verbs — a right-click menu adds `args.target` (what was clicked); `{type}` in a label is the target's.
  { type: "command", key: "add-here", command: "element.add", label: "Add a node here", shortcut: "N" },
  { type: "command", key: "edit-element", command: "element.edit", label: "Edit" },
  { type: "command", key: "layout-menu", command: "app.layoutPresets", label: "Layout\u2026" },
  { type: "command", key: "expand", command: "graph.expand", label: "Expand neighbours" },
  { type: "command", key: "focus", command: "graph.focus", label: "Centre on it" },
  // 'Pin' on an unpinned target, 'Unpin' once it is pinned.
  { type: "command", key: "pin", command: "graph.pin", icon: "pin", label: "Pin", activeLabel: "Unpin", shortcut: "P" },
  { type: "toggle", key: "only-pinned", command: "graph.onlyPinned", icon: "pin", label: "Only pinned" },
  { type: "command", key: "hide", command: "graph.hide", label: "Hide" },
  { type: "command", key: "hide-type", command: "graph.hideType", label: "Hide every {type}" },
  { type: "panel", key: "style-type", panel: "styling", icon: "palette", label: "Style {type}\u2026" },
  { type: "command", key: "copy-id", command: "graph.copyId", label: "Copy id" },
  { type: "command", key: "select-ends", command: "graph.selectEnds", label: "Select its two nodes" },
  { type: "command", key: "clear-selection", command: "select.clear", label: "Clear selection", shortcut: "Esc" },
  { type: "toggle", key: "show-minimap", command: "layer.visible", args: { id: "minimap" }, icon: "minimap", label: "Minimap" },
  { type: "toggle", key: "show-background", command: "layer.visible", args: { id: "background" }, icon: "grid", label: "Background grid" },
  { type: "toggle", key: "highlight-neighbours", command: "behaviour.toggle", args: { id: "hover" }, icon: "highlight", label: "Highlight neighbours" },
  { type: "command", key: "collapse-all", command: "graph.collapseAll", label: "Collapse all groups" },
  { type: "command", key: "expand-all", command: "graph.expandAll", label: "Expand all groups" },
  { type: "panel", key: "export", panel: "export", icon: "download", label: "Export\u2026", shortcut: "\u21E7\u2318E" },
  // Widgets — each draws itself; `options` override by key (`{ key: 'export-image', options: { filename } }`).
  { type: "widget", key: "export-image", widget: "export-image" },
  { type: "widget", key: "export-state", widget: "export-state" },
  { type: "widget", key: "minimap-toggle", widget: "minimap-toggle" },
  { type: "widget", key: "devinfo-toggle", widget: "devinfo-toggle" },
  { type: "widget", key: "layout-presets", widget: "layout-presets" },
  { type: "widget", key: "playbook-stepper", widget: "playbook-stepper" },
  { type: "widget", key: "view-readout", widget: "view-readout" },
  { type: "widget", key: "fullscreen", widget: "fullscreen" },
  { type: "widget", key: "graph-legend", widget: "graph-legend" },
  { type: "widget", key: "hidden-chip", widget: "hidden-chip" },
  { type: "widget", key: "app-mode", widget: "app-mode" },
  { type: "widget", key: "pointer-tools", widget: "pointer-tools" },
  { type: "widget", key: "zoom-field", widget: "zoom-field" }
]);
var TOOLBAR_ITEM_CATALOG = Object.freeze(
  Object.fromEntries(ITEMS.map((item) => [item.key, item]))
);
function resolveToolbarItem(key) {
  return Object.hasOwn(TOOLBAR_ITEM_CATALOG, key) ? TOOLBAR_ITEM_CATALOG[key] : void 0;
}
function catalogItems(entries) {
  return mergeItems([], entries, resolveToolbarItem);
}

// src/toolbar/presets.ts
var divider = (key) => ({ type: "divider", key });
var preset = (entries) => Object.freeze(catalogItems(entries));
var LAYOUT = ["layout", "run-layout"];
var ZOOM_TOOLBAR_ITEMS = preset(["zoom-in", "zoom", "zoom-out"]);
var VIEW_TOOLBAR_ITEMS = preset(["zoom-in", "zoom-out", "fit", "lock"]);
var HISTORY_TOOLBAR_ITEMS = preset(["undo", "redo"]);
var EDIT_TOOLBAR_ITEMS = preset(["cut", "copy", "paste", "delete"]);
var SELECT_MODE_TOOLBAR_ITEMS = preset(["select-mode"]);
var EDGE_TYPE_TOOLBAR_ITEMS = preset(["edge-type"]);
var LAYOUT_TOOLBAR_ITEMS = preset(LAYOUT);
var GRID_TOOLBAR_ITEMS = preset(["grid"]);
var GRAPH_TOOLBAR_ITEMS = preset([
  ...LAYOUT,
  divider("d-history"),
  "undo",
  "redo",
  divider("d-select"),
  "select-mode",
  "edge-type",
  "delete",
  divider("d-view"),
  "fit",
  "lock",
  "grid"
]);
var PAN_TOOLBAR_ITEMS = preset(["pan-left", "pan-up", "pan-down", "pan-right", "reset"]);
var PAN_PAD_TOOLBAR_ITEMS = preset(["pan-pad"]);
var ZOOM_LEVEL_TOOLBAR_ITEMS = preset(["zoom-out", "zoom-level", "zoom-in", "zoom-100"]);
var INPUT_TOOLBAR_ITEMS = preset(["input-pan", "input-zoom", "input-keyboard"]);
var NAVIGATION_TOOLBAR_ITEMS = preset(["pan-pad", divider("d-zoom"), "zoom-in", "zoom", "zoom-out", divider("d-fit"), "fit"]);
var THEME_TOOLBAR_ITEMS = preset(["theme"]);
var CANVAS_TOOLBAR_ITEMS = preset(["zoom-in", "zoom-out", "fit", "reset", divider("d-lock"), "lock", "grid"]);
var EXPLORER_TOOLBAR_ITEMS = preset([...LAYOUT, divider("d-select"), "select-mode", "edge-type", divider("d-view"), "fit", "lock"]);
var MODELLER_TOOLBAR_ITEMS = preset(["tool", "node-kind", divider("d-history"), "undo", "redo", divider("d-edit"), "delete", "clear", divider("d-view"), "fit"]);
function pinStyle(position, offset) {
  if (position === "left" || position === "right") {
    return { position: "absolute", top: offset, bottom: offset, [position]: offset };
  }
  const [vertical, horizontal] = position.split("-");
  const style = { position: "absolute", [vertical]: offset };
  if (horizontal === "center") {
    style.left = "50%";
    style.transform = "translateX(-50%)";
  } else {
    style[horizontal] = offset;
  }
  return style;
}
function Panel({
  position = "top-left",
  orientation = "vertical",
  offset = 8,
  gap = 4,
  zIndex = 5,
  className,
  style,
  children
}) {
  const isSide = position === "left" || position === "right";
  return /* @__PURE__ */ jsx(
    "div",
    {
      style: {
        ...pinStyle(position, offset),
        zIndex,
        pointerEvents: "none",
        ...isSide && style ? style : {}
      },
      children: /* @__PURE__ */ jsx(
        "div",
        {
          className,
          style: {
            display: "flex",
            flexDirection: orientation === "vertical" ? "column" : "row",
            gap,
            pointerEvents: "auto",
            // A side dock fills the available height; the child manages scroll.
            ...isSide ? { height: "100%" } : {},
            ...isSide ? {} : style
          },
          children
        }
      )
    }
  );
}
var SECTION_LABEL = {
  layers: "Layers",
  behaviours: "Behaviours",
  layouts: "Layouts"
};
var DEFAULT_SECTIONS = ["layers", "behaviours", "layouts"];
function readOptions(instance, descriptor) {
  if (descriptor?.read) return descriptor.read(instance);
  const getOptions = instance.getOptions;
  if (typeof getOptions === "function") {
    const opts = getOptions.call(instance);
    if (opts && typeof opts === "object") return { ...opts };
  }
  const options = instance.options;
  if (options && typeof options === "object") return { ...options };
  return {};
}
function CanvasSettingsBrowser({
  registry = [],
  sections = DEFAULT_SECTIONS,
  activeLayoutId,
  className
}) {
  const canvas = useCanvas();
  const update = useGraphCanvasUpdate();
  const [rows, setRows] = useState([]);
  useEffect(() => {
    const collect = [];
    for (const section of sections) {
      const instances = section === "layers" ? canvas.layers.list() : section === "behaviours" ? canvas.behaviours.list() : canvas.layouts.list();
      for (const instance of instances) {
        const id = instance.id;
        const descriptor = registry.find((d) => d.section === section && d.match(instance));
        collect.push({
          section,
          id,
          typeName: descriptor?.typeLabel ?? instance.constructor.name,
          instance,
          enabled: section === "behaviours" ? instance.enabled : void 0,
          descriptor
        });
      }
    }
    setRows(collect);
  }, [canvas, registry, sections]);
  const rowsBySection = useMemo(() => {
    const map = /* @__PURE__ */ new Map();
    for (const section of sections) map.set(section, []);
    for (const row of rows) map.get(row.section)?.push(row);
    return map;
  }, [rows, sections]);
  return /* @__PURE__ */ jsx("div", { className: cn("flex flex-col gap-1 p-2 text-base", className), children: /* @__PURE__ */ jsx(Accordion, { type: "multiple", defaultValue: sections, children: sections.map((section) => {
    const sectionRows = rowsBySection.get(section) ?? [];
    return /* @__PURE__ */ jsxs(AccordionItem, { value: section, className: "border-b", children: [
      /* @__PURE__ */ jsx(AccordionTrigger, { className: "py-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground hover:no-underline", children: /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-2", children: [
        SECTION_LABEL[section],
        /* @__PURE__ */ jsx(Badge, { variant: "secondary", className: "px-1.5 py-0 text-[10px]", children: sectionRows.length })
      ] }) }),
      /* @__PURE__ */ jsx(AccordionContent, { className: "pb-1 pl-1", children: sectionRows.length === 0 ? /* @__PURE__ */ jsx("p", { className: "px-2 py-1 text-sm italic text-muted-foreground", children: "None registered" }) : /* @__PURE__ */ jsx(Accordion, { type: "multiple", children: sectionRows.map((row) => /* @__PURE__ */ jsxs(
        AccordionItem,
        {
          value: `${section}:${row.id}`,
          className: "last:border-b-0",
          children: [
            /* @__PURE__ */ jsx(AccordionTrigger, { className: "py-2 hover:no-underline", children: /* @__PURE__ */ jsxs("span", { className: "flex min-w-0 items-center gap-2", children: [
              /* @__PURE__ */ jsx("span", { className: "truncate font-medium", children: row.id }),
              /* @__PURE__ */ jsx("span", { className: "truncate text-sm text-muted-foreground", children: row.typeName }),
              row.enabled !== void 0 && /* @__PURE__ */ jsx(
                Badge,
                {
                  variant: row.enabled ? "default" : "outline",
                  className: "px-1.5 py-0 text-[10px]",
                  children: row.enabled ? "on" : "off"
                }
              ),
              section === "layouts" && row.id === activeLayoutId && /* @__PURE__ */ jsx(Badge, { variant: "secondary", className: "px-1.5 py-0 text-[10px]", children: "active" }),
              !row.descriptor && /* @__PURE__ */ jsx(Badge, { variant: "outline", className: "px-1.5 py-0 text-[10px] opacity-60", children: "no editor" })
            ] }) }),
            /* @__PURE__ */ jsx(AccordionContent, { className: "p-0", children: row.descriptor ? row.descriptor.render({
              instance: row.instance,
              id: row.id,
              section,
              options: readOptions(row.instance, row.descriptor),
              apply: (patch) => update({ [section]: { [row.id]: patch } }, `edit:settings:${section}:${row.id}`)
            }) : /* @__PURE__ */ jsxs("p", { className: "px-3 py-2 text-sm italic text-muted-foreground", children: [
              "No settings editor registered for ",
              row.typeName,
              "."
            ] }) })
          ]
        },
        row.id
      )) }) })
    ] }, section);
  }) }) });
}
function Tooltipped({ label, side, delayDuration = 0, children }) {
  if (label == null || label === "") return children;
  return /* @__PURE__ */ jsx(TooltipProvider, { delayDuration, children: /* @__PURE__ */ jsxs(Tooltip, { children: [
    /* @__PURE__ */ jsx(TooltipTrigger, { asChild: true, children }),
    /* @__PURE__ */ jsx(TooltipContent, { side, children: label })
  ] }) });
}

// src/components/styles.ts
var ACTIVE_CLASS = "bg-primary/15 text-primary ring-1 ring-primary/25";
var ACTIVE_MENU_ITEM_CLASS = "text-primary font-medium";
var ACTIVE_SEGMENT_STYLE = {
  color: "var(--color-primary)",
  backgroundColor: "color-mix(in oklab, var(--color-primary) 15%, transparent)",
  boxShadow: "inset 0 0 0 1px color-mix(in oklab, var(--color-primary) 25%, transparent)"
};
var ToolbarSizeContext = createContext("md");
function useToolbarSize() {
  return useContext(ToolbarSizeContext);
}
function iconButtonSize(size) {
  return size === "sm" ? "icon-sm" : "icon";
}
var MUTED_CLASS = "aria-disabled:cursor-not-allowed aria-disabled:opacity-50 aria-disabled:hover:bg-transparent";
function tip(label, disabled, reason, shortcut) {
  const text2 = disabled && reason ? reason : label;
  if (!shortcut) return text2;
  return /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-2", children: [
    text2,
    /* @__PURE__ */ jsx(Kbd, { children: shortcut })
  ] });
}
function nameOf(label, disabled, reason) {
  return disabled && reason ? `${label} (${reason})` : label;
}
function renderButton(key, opts) {
  const { icon: Icon, iconClass, label, text: text2, active = false, pressable = false, disabled = false, disabledReason, shortcut, badge, onClick, tooltipSide, size } = opts;
  const name = nameOf(label, disabled, disabledReason);
  return /* @__PURE__ */ jsx(Tooltipped, { label: tip(label, disabled, disabledReason, shortcut), side: tooltipSide, children: /* @__PURE__ */ jsxs(
    Button,
    {
      variant: "ghost",
      size: text2 ? "sm" : iconButtonSize(size),
      "aria-label": badge ? `${name} (${badge})` : name,
      "aria-disabled": disabled || void 0,
      ...pressable ? { "aria-pressed": active } : {},
      onClick: disabled ? void 0 : onClick,
      className: cn(MUTED_CLASS, active && ACTIVE_CLASS, badge && "relative overflow-visible"),
      children: [
        /* @__PURE__ */ jsx(Icon, { className: iconClass }),
        text2 ?? null,
        badge ? /* @__PURE__ */ jsx(
          "span",
          {
            "aria-hidden": "true",
            className: "bg-warning text-warning-foreground ring-background pointer-events-none absolute -top-1.5 -right-1.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] leading-none font-semibold tabular-nums ring-2",
            children: badge
          }
        ) : null
      ]
    }
  ) }, key);
}
function renderLink(key, item, tooltipSide, size) {
  const { icon: Icon, label, text: text2, href, target, disabled = false, disabledReason, shortcut } = item;
  const external = target === "_blank";
  const name = `${nameOf(label, disabled, disabledReason)}${external ? " (opens in a new tab)" : ""}`;
  return /* @__PURE__ */ jsx(Tooltipped, { label: tip(label, disabled, disabledReason, shortcut), side: item.tooltipSide ?? tooltipSide, children: /* @__PURE__ */ jsx(Button, { asChild: true, variant: "ghost", size: text2 ? "sm" : iconButtonSize(size), className: cn(MUTED_CLASS, external && "relative"), children: /* @__PURE__ */ jsxs(
    "a",
    {
      "aria-label": name,
      ...disabled ? { "aria-disabled": true, role: "link", tabIndex: 0 } : { href, ...external ? { target, rel: "noopener noreferrer" } : {} },
      children: [
        /* @__PURE__ */ jsx(Icon, {}),
        text2 ?? null,
        external ? /* @__PURE__ */ jsx(ArrowUpRight, { "aria-hidden": "true", className: "text-muted-foreground absolute top-0.5 right-0.5 size-2.5" }) : null
      ]
    }
  ) }) }, key);
}
function renderSelect(key, item, tipSide, inline) {
  const { label, value, options, icons, descriptions, onChange, align = "start", tooltip, renderTrigger, triggerLabelOnly, disabled } = item;
  const richOptions = Object.keys(options).map((k) => ({
    value: k,
    label: options[k] ?? k,
    icon: icons?.[k],
    ...descriptions?.[k] ? { description: descriptions[k] } : {}
  }));
  return /* @__PURE__ */ jsx(
    RichSelect,
    {
      options: richOptions,
      value,
      onChange: (v) => onChange(v),
      label,
      align,
      tooltip: disabled && item.disabledReason || tooltip || label,
      tooltipSide: item.tooltipSide ?? tipSide,
      disabled,
      ...inline ? { appearance: "inline" } : {},
      renderValue: renderTrigger ? () => renderTrigger() : (selected) => {
        const only = selected[0];
        const ActiveIcon = only?.icon;
        return /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1.5", children: [
          ActiveIcon && /* @__PURE__ */ jsx(ActiveIcon, { size: 16, className: item.iconClass }),
          triggerLabelOnly ? label : `${label}: ${only?.label ?? value}`
        ] });
      },
      renderOption: (option, { selected }) => {
        const Icon = option.icon;
        return /* @__PURE__ */ jsxs("span", { className: cn("flex items-center gap-1.5", selected && ACTIVE_MENU_ITEM_CLASS), children: [
          Icon && /* @__PURE__ */ jsx(Icon, { size: 14 }),
          option.description ? /* @__PURE__ */ jsxs("span", { className: "flex flex-col", children: [
            /* @__PURE__ */ jsx("span", { children: option.label }),
            /* @__PURE__ */ jsx("span", { className: "text-muted-foreground text-xs font-normal", children: option.description })
          ] }) : option.label
        ] });
      }
    },
    key
  );
}
function renderSegmented(key, item, tipSide) {
  const { label, value, options, icons, onChange, tooltip, disabled } = item;
  const side = item.tooltipSide ?? tipSide;
  return /* @__PURE__ */ jsx(
    ToggleGroup,
    {
      type: "single",
      value,
      onValueChange: (v) => v && onChange(v),
      size: "sm",
      disabled,
      "aria-label": tooltip ?? label,
      className: item.className,
      children: Object.keys(options).map((k) => {
        const optLabel = options[k] ?? k;
        const Icon = icons?.[k];
        return /* @__PURE__ */ jsx(Tooltipped, { label: optLabel, side, children: /* @__PURE__ */ jsx(
          ToggleGroupItem,
          {
            value: k,
            size: "sm",
            "aria-label": optLabel,
            style: k === value ? ACTIVE_SEGMENT_STYLE : void 0,
            children: Icon ? /* @__PURE__ */ jsx(Icon, { className: item.iconClass }) : optLabel
          }
        ) }, k);
      })
    },
    key
  );
}
function ToolbarControls({
  items,
  orientation = "horizontal",
  tooltipSide,
  className,
  bare = false,
  size: sizeProp
}) {
  const regionSize = useToolbarSize();
  const size = sizeProp ?? regionSize;
  const tipSide = tooltipSide ?? (orientation === "vertical" ? "right" : "bottom");
  const nodes = items.map((item, i) => {
    const key = item.key ?? `${item.type}-${i}`;
    switch (item.type) {
      case "button": {
        const it = item;
        return renderButton(key, {
          icon: it.icon,
          ...it.iconClass !== void 0 ? { iconClass: it.iconClass } : {},
          label: it.label,
          ...it.text !== void 0 ? { text: it.text } : {},
          ...it.disabled !== void 0 ? { disabled: it.disabled } : {},
          ...it.disabledReason !== void 0 ? { disabledReason: it.disabledReason } : {},
          ...it.shortcut !== void 0 ? { shortcut: it.shortcut } : {},
          onClick: it.onClick,
          tooltipSide: it.tooltipSide ?? tipSide,
          size
        });
      }
      case "toggle": {
        const it = item;
        const Icon = it.active ? it.activeIcon ?? it.icon : it.icon;
        const label = it.active ? it.activeLabel ?? it.label : it.label;
        return renderButton(key, {
          icon: Icon,
          ...it.iconClass !== void 0 ? { iconClass: it.iconClass } : {},
          label,
          ...it.text !== void 0 ? { text: it.text } : {},
          active: it.active,
          pressable: true,
          ...it.badge ? { badge: it.badge } : {},
          ...it.disabled !== void 0 ? { disabled: it.disabled } : {},
          ...it.disabledReason !== void 0 ? { disabledReason: it.disabledReason } : {},
          ...it.shortcut !== void 0 ? { shortcut: it.shortcut } : {},
          onClick: it.onToggle,
          tooltipSide: it.tooltipSide ?? tipSide,
          size
        });
      }
      case "link":
        return renderLink(key, item, tipSide, size);
      case "select":
        return item.display === "segmented" ? renderSegmented(key, item, tipSide) : renderSelect(key, item, tipSide, bare);
      case "divider":
        return /* @__PURE__ */ jsx(
          Separator,
          {
            orientation: orientation === "vertical" ? "horizontal" : "vertical",
            className: orientation === "vertical" ? cn(size === "sm" ? "w-4" : "w-6", "self-center") : cn(size === "sm" ? "h-4" : "h-6", "self-center")
          },
          key
        );
      case "custom":
        return /* @__PURE__ */ jsx(Fragment, { children: item.render() }, key);
    }
  });
  const content = /* @__PURE__ */ jsx(Fragment$1, { children: nodes });
  if (bare) return content;
  return orientation === "vertical" ? /* @__PURE__ */ jsx(NavVertical, { top: content, className }) : /* @__PURE__ */ jsx(NavHorizontal, { left: content, className });
}

// src/components/ToolbarControl.ts
function applyIconOverrides(items, icons) {
  if (!icons) return items;
  return items.map(
    (item) => (item.type === "button" || item.type === "toggle" || item.type === "link") && item.key && icons[item.key] ? { ...item, icon: icons[item.key] } : item
  );
}
var EXPORT_IMAGE_FORMAT_OPTIONS = [
  { value: "png", label: "PNG" },
  { value: "jpeg", label: "JPG" },
  { value: "webp", label: "WebP" },
  { value: "svg", label: "SVG" }
];
var EXPORT_IMAGE_AREA_OPTIONS = [
  { value: "viewport", label: "Viewport" },
  { value: "content", label: "Content" }
];
var EXPORT_IMAGE_BACKGROUND_OPTIONS = [
  { value: "canvas", label: "Canvas" },
  { value: "transparent", label: "None" },
  { value: "#ffffff", label: "White" },
  { value: "#0b1220", label: "Dark" }
];
var EXPORT_IMAGE_SCALE_OPTIONS = [1, 2, 3, 4, 5];
var EXPORT_IMAGE_RATIO_OPTIONS = [
  { value: 0, label: "Free" },
  { value: 1, label: "1:1" },
  { value: 16 / 9, label: "16:9" },
  { value: 4 / 3, label: "4:3" },
  { value: 3 / 2, label: "3:2" },
  { value: 9 / 16, label: "9:16" }
];
function Field({ label, children }) {
  return /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-1.5", children: [
    /* @__PURE__ */ jsx("span", { className: "text-sm font-medium text-muted-foreground", children: label }),
    children
  ] });
}
function Segmented({
  value,
  options,
  onValueChange,
  disabled,
  columns
}) {
  return /* @__PURE__ */ jsx(
    ToggleGroup,
    {
      type: "single",
      value,
      disabled,
      onValueChange: (v) => {
        if (v) onValueChange(v);
      },
      variant: "outline",
      size: "sm",
      className: "grid w-full gap-1",
      style: { gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` },
      children: options.map((o) => /* @__PURE__ */ jsx(
        ToggleGroupItem,
        {
          value: o.value,
          "aria-label": o.label,
          className: "w-full min-w-0 px-1 text-sm",
          children: o.label
        },
        o.value
      ))
    }
  );
}
function ExportImagePanel({
  value,
  onChange,
  onSave,
  title = "Export",
  saveLabel = "Save as Image",
  saveIcon: SaveIcon,
  formats = EXPORT_IMAGE_FORMAT_OPTIONS,
  areas = EXPORT_IMAGE_AREA_OPTIONS,
  backgrounds = EXPORT_IMAGE_BACKGROUND_OPTIONS,
  scales = EXPORT_IMAGE_SCALE_OPTIONS,
  ratios = EXPORT_IMAGE_RATIO_OPTIONS,
  className
}) {
  const isSvg = value.format === "svg";
  const scaleOptions = scales.map((s) => ({ value: String(s), label: `${s}\xD7` }));
  const ratioOptions = ratios.map((r) => ({ value: String(r.value), label: r.label }));
  return /* @__PURE__ */ jsxs("div", { className: cn("flex w-full flex-col gap-3", className), children: [
    title != null && title !== "" && /* @__PURE__ */ jsx("div", { className: "text-base font-semibold text-foreground", children: title }),
    /* @__PURE__ */ jsx(Field, { label: "Format", children: /* @__PURE__ */ jsx(
      Segmented,
      {
        value: value.format,
        options: formats,
        columns: formats.length,
        onValueChange: (v) => onChange({ format: v })
      }
    ) }),
    /* @__PURE__ */ jsx(Field, { label: "Area", children: /* @__PURE__ */ jsx(
      Segmented,
      {
        value: value.area,
        options: areas,
        columns: areas.length,
        onValueChange: (v) => onChange({ area: v })
      }
    ) }),
    /* @__PURE__ */ jsx(Field, { label: "Background", children: /* @__PURE__ */ jsx(
      Segmented,
      {
        value: value.background,
        options: backgrounds,
        columns: backgrounds.length,
        onValueChange: (v) => onChange({ background: v })
      }
    ) }),
    /* @__PURE__ */ jsx(Field, { label: "Scale", children: /* @__PURE__ */ jsx(
      Segmented,
      {
        value: String(value.scale),
        options: scaleOptions,
        columns: scaleOptions.length,
        onValueChange: (v) => onChange({ scale: Number(v) }),
        disabled: isSvg
      }
    ) }),
    /* @__PURE__ */ jsx(Field, { label: "Aspect ratio", children: /* @__PURE__ */ jsx(
      Segmented,
      {
        value: String(value.aspectRatio),
        options: ratioOptions,
        columns: Math.min(ratioOptions.length, 3),
        onValueChange: (v) => onChange({ aspectRatio: Number(v) })
      }
    ) }),
    /* @__PURE__ */ jsxs(Button, { variant: "default", size: "sm", className: "mt-1 w-full gap-2", onClick: onSave, children: [
      SaveIcon ? /* @__PURE__ */ jsx(SaveIcon, { size: 16 }) : null,
      saveLabel
    ] })
  ] });
}
function ExportStatePanel({
  onExport,
  onImport,
  restoreView,
  onRestoreViewChange,
  title = "Canvas State",
  exportLabel = "Download JSON",
  importLabel = "Load JSON\u2026",
  exportIcon: ExportIcon,
  importIcon: ImportIcon,
  className
}) {
  const inputRef = useRef(null);
  const onPick = (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (file) onImport(file);
  };
  return /* @__PURE__ */ jsxs("div", { className: cn("flex w-full flex-col gap-3", className), children: [
    title != null && title !== "" && /* @__PURE__ */ jsx("div", { className: "text-base font-semibold text-foreground", children: title }),
    /* @__PURE__ */ jsxs(Button, { variant: "default", size: "sm", className: "w-full gap-2", onClick: onExport, children: [
      ExportIcon ? /* @__PURE__ */ jsx(ExportIcon, { size: 16 }) : null,
      exportLabel
    ] }),
    /* @__PURE__ */ jsxs(
      Button,
      {
        variant: "outline",
        size: "sm",
        className: "w-full gap-2",
        onClick: () => inputRef.current?.click(),
        children: [
          ImportIcon ? /* @__PURE__ */ jsx(ImportIcon, { size: 16 }) : null,
          importLabel
        ]
      }
    ),
    /* @__PURE__ */ jsx(
      "input",
      {
        ref: inputRef,
        type: "file",
        accept: "application/json,.json",
        className: "hidden",
        onChange: onPick
      }
    ),
    onRestoreViewChange && /* @__PURE__ */ jsxs(Fragment$1, { children: [
      /* @__PURE__ */ jsx(Separator, {}),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-2", children: [
        /* @__PURE__ */ jsx("span", { className: "text-sm font-medium text-muted-foreground", children: "Restore view (camera & selection)" }),
        /* @__PURE__ */ jsx(
          Toggle,
          {
            size: "sm",
            pressed: restoreView ?? true,
            onPressedChange: onRestoreViewChange,
            "aria-label": "Restore view on import",
            className: "text-sm",
            children: restoreView ?? true ? "On" : "Off"
          }
        )
      ] })
    ] })
  ] });
}
function fieldsFor({ showLabel, showType, requireType, typeSuggestions, types, keys, strict }) {
  const label = showLabel ? [{ name: "label", type: "text", label: "Label", placeholder: "Label text" }] : [];
  const required = requireType ? { rules: { validate: (v) => typeof v === "string" && v.trim() !== "" || requireType } } : {};
  const pick = strict && types.length > 0;
  const offered = [.../* @__PURE__ */ new Set([...types, ...typeSuggestions])];
  const type = showType ? [
    pick ? { name: "type", type: "select", label: "Type", placeholder: "Pick a type", options: types.map((t) => ({ label: t, value: t })), ...required } : {
      name: "type",
      type: "text",
      label: "Type",
      placeholder: requireType ? "Pick or type a type" : "Type",
      ...offered.length ? { options: offered.map((t) => ({ label: t, value: t })) } : {},
      ...requireType ? { autoFocus: true } : {},
      ...required
    }
  ] : [];
  return [
    ...requireType ? [...type, ...label] : [...label, ...type],
    {
      name: "properties",
      type: "keyvalue",
      label: "Properties",
      keyPlaceholder: "Key",
      valuePlaceholder: "Value",
      addLabel: "Add property",
      emptyLabel: requireType && keys.length === 0 && pick ? "Pick a type to see its keys." : "No properties yet.",
      ...keys.length ? { options: keys.map((k) => ({ label: k.key, value: k.key, ...k.kind ? { description: k.kind } : {} })) } : {},
      ...strict ? { strictKeys: true } : {}
    }
  ];
}
function formOf(v) {
  return {
    element: {
      label: v?.label ?? "",
      type: v?.type ?? "",
      properties: Object.entries(v?.data ?? {}).map(([key, value]) => ({ key, value }))
    }
  };
}
function valuesOf(element, withType) {
  const data = {};
  for (const { key, value } of element.properties ?? []) {
    const k = (key ?? "").trim();
    if (k && (value ?? "").trim() !== "") data[k] = value;
  }
  const label = element.label ?? "";
  return withType ? { label, type: (element.type ?? "").trim(), data } : { label, data };
}
function rowsForType(rows, keys, strict) {
  const value = new Map(rows.map((r) => [r.key.trim(), r.value]));
  if (strict) return keys.map((k) => ({ key: k.key, value: value.get(k.key) ?? "" }));
  const have = new Set(rows.map((r) => r.key.trim()));
  return [...rows, ...keys.filter((k) => !have.has(k.key)).map((k) => ({ key: k.key, value: "" }))];
}
function ElementEditorPanel({
  title,
  defaults,
  onSubmit,
  submitLabel = "Apply",
  showLabel = true,
  showType: showTypeProp = false,
  requireType,
  typeSuggestions = [],
  schema,
  strictSchema = false,
  endpoints,
  onReverse,
  onCancel,
  onReset,
  onDelete,
  values,
  onChange,
  className
}) {
  const showType = showTypeProp || !!requireType;
  const form = useForm({ defaultValues: formOf(values ?? defaults) });
  const valuesKey = values ? JSON.stringify(values) : null;
  useEffect(() => {
    if (valuesKey !== null) form.reset(formOf(JSON.parse(valuesKey)));
  }, [valuesKey, form]);
  const changed = useRef(onChange);
  changed.current = onChange;
  useEffect(() => {
    const sub = form.watch((all) => {
      const el = all.element;
      if (el && changed.current) changed.current(valuesOf(el, showTypeProp || !!requireType));
    });
    return () => sub.unsubscribe();
  }, [form, showTypeProp, requireType]);
  const types = schema?.map((t) => t.type) ?? [];
  const keysOf = (type) => schema?.find((t) => t.type === type.trim())?.keys ?? [];
  const strict = strictSchema && !!schema;
  const watchedType = useWatch({ control: form.control, name: "element.type" }) ?? "";
  const lastType = useRef(watchedType);
  const [dropped, setDropped] = useState([]);
  useEffect(() => {
    if (watchedType === lastType.current) return;
    lastType.current = watchedType;
    const keys = keysOf(watchedType);
    if (keys.length === 0 && !strict) return;
    const rows = form.getValues("element.properties");
    const next = rowsForType(rows, keys, strict);
    const kept = new Set(next.map((r) => r.key));
    setDropped(rows.filter((r) => r.key.trim() && r.value.trim() && !kept.has(r.key.trim())).map((r) => r.key.trim()));
    form.setValue("element.properties", next, { shouldDirty: true });
  }, [watchedType, strict]);
  const apply = ({ element }) => onSubmit(valuesOf(element, showType));
  const reset = () => {
    form.reset(formOf(values ?? defaults));
    setDropped([]);
    onReset?.();
  };
  const control = form.control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: cn("flex min-w-[240px] flex-col gap-3 p-3", className), children: [
    title && /* @__PURE__ */ jsx(Eyebrow, { children: title }),
    endpoints && /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ jsxs(PropertyList, { labelWidth: "auto", variant: "summary", className: "min-w-0 flex-1", children: [
        /* @__PURE__ */ jsx(PropertyRow, { label: "From", children: endpoints.from }),
        /* @__PURE__ */ jsx(PropertyRow, { label: "To", children: endpoints.to })
      ] }),
      onReverse && /* @__PURE__ */ jsx(Button, { variant: "ghost", size: "icon-sm", "aria-label": "Reverse direction", title: "Reverse direction", onClick: onReverse, children: /* @__PURE__ */ jsx(ArrowUpDown, {}) })
    ] }),
    /* @__PURE__ */ jsx(
      FormField.ObjectField,
      {
        control,
        columns: 1,
        labelPosition: "top",
        size: "xs",
        name: "element",
        fields: fieldsFor({ showLabel, showType, requireType, typeSuggestions, types, keys: keysOf(watchedType), strict })
      }
    ),
    dropped.length > 0 && /* @__PURE__ */ jsxs(Alert, { tone: "warning", role: "status", children: [
      /* @__PURE__ */ jsx(TriangleAlert, {}),
      /* @__PURE__ */ jsxs(AlertDescription, { children: [
        "A ",
        watchedType,
        " takes other keys: ",
        dropped.join(", "),
        " ",
        dropped.length === 1 ? "is" : "are",
        " dropped on Apply."
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: cn("flex flex-wrap items-center gap-1.5", onReverse && !endpoints ? "justify-between" : "justify-end"), children: [
      onReverse && !endpoints && /* @__PURE__ */ jsx(Button, { variant: "outline", size: "sm", onClick: onReverse, children: "Reverse direction" }),
      onDelete && /* @__PURE__ */ jsx(Button, { variant: "ghost", size: "sm", className: "text-destructive", onClick: onDelete, children: "Delete" }),
      /* @__PURE__ */ jsxs("div", { className: "ml-auto flex items-center gap-1.5", children: [
        onReset && /* @__PURE__ */ jsx(Button, { variant: "ghost", size: "sm", onClick: reset, children: "Reset" }),
        onCancel && /* @__PURE__ */ jsx(Button, { variant: "ghost", size: "sm", onClick: onCancel, children: "Cancel" }),
        /* @__PURE__ */ jsx(Button, { size: "sm", onClick: () => void form.handleSubmit(apply)(), children: submitLabel })
      ] })
    ] })
  ] }) });
}
function DetailCard({
  title,
  titleColor,
  subtitle,
  badge,
  rows,
  onClose,
  className,
  style,
  children
}) {
  return /* @__PURE__ */ jsxs(
    "div",
    {
      className: cn("flex w-full flex-col gap-3 p-3", className),
      ...style !== void 0 ? { style } : {},
      children: [
        (title || badge || onClose) && /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex min-w-0 items-center gap-2", children: [
            title && /* @__PURE__ */ jsx(
              "span",
              {
                className: "text-lg font-semibold",
                ...titleColor ? { style: { color: titleColor } } : {},
                children: title
              }
            ),
            badge && /* @__PURE__ */ jsx(Badge, { variant: "secondary", className: "text-[11px]", children: badge })
          ] }),
          onClose && /* @__PURE__ */ jsx(Button, { variant: "ghost", size: "icon", "aria-label": "Close", onClick: onClose, children: "\u2715" })
        ] }),
        subtitle && /* @__PURE__ */ jsx("div", { className: "-mt-1.5 break-all font-mono text-sm text-muted-foreground", children: subtitle }),
        rows && rows.length > 0 && /* @__PURE__ */ jsx("div", { className: "flex flex-col gap-1.5", children: rows.map((row) => /* @__PURE__ */ jsxs("div", { className: "flex items-baseline gap-2 text-[13px]", children: [
          /* @__PURE__ */ jsx("span", { className: "shrink-0 grow-0 basis-[38%] break-words text-muted-foreground", children: row.label }),
          /* @__PURE__ */ jsx("span", { className: cn("flex-1 break-words", row.mono && "font-mono text-sm"), children: row.value })
        ] }, row.label)) }),
        children
      ]
    }
  );
}
var LONG_TEXT_THRESHOLD = 140;
var TAG_MAX_LEN = 24;
var LIST_ITEM_CAP = 50;
var MAX_DEPTH = 2;
var CLAMP_LINES = 3;
function isPlainObject(v) {
  if (typeof v !== "object" || v === null || Array.isArray(v)) return false;
  const proto = Object.getPrototypeOf(v);
  return proto === Object.prototype || proto === null;
}
function isPrimitive(v) {
  const t = typeof v;
  return t === "string" || t === "number" || t === "boolean";
}
function isSafeHref(s) {
  const t = s.trim();
  if (t.startsWith("//")) return true;
  const m = /^([a-z][a-z0-9+.-]*):/i.exec(t);
  if (!m) return false;
  return ["http", "https", "file", "mailto"].includes(m[1].toLowerCase());
}
function isImageUrl(s) {
  const t = s.trim();
  if (/^data:image\//i.test(t)) return true;
  return isSafeHref(t) && /\.(png|jpe?g|gif|webp|avif|svg)(\?|#|$)/i.test(t);
}
function NumberValue({ value }) {
  return /* @__PURE__ */ jsx("span", { className: "block w-full text-right font-mono tabular-nums", children: String(value) });
}
function LinkValue({ href }) {
  if (!isSafeHref(href)) return /* @__PURE__ */ jsx("span", { className: "break-all", children: href });
  const external = /^https?:/i.test(href.trim());
  return /* @__PURE__ */ jsxs(
    "a",
    {
      href,
      ...external ? { target: "_blank" } : {},
      rel: "noopener noreferrer",
      className: "break-all text-primary hover:underline",
      children: [
        href,
        external ? " \u2197" : ""
      ]
    }
  );
}
function ImageValue({ url }) {
  if (!isImageUrl(url)) return /* @__PURE__ */ jsx("span", { className: "break-all", children: url });
  return /* @__PURE__ */ jsx("a", { href: url, target: "_blank", rel: "noopener noreferrer", children: /* @__PURE__ */ jsx(
    "img",
    {
      src: url,
      alt: "",
      loading: "lazy",
      className: "max-h-40 w-full rounded-md border border-border object-contain",
      onError: (e) => {
        e.currentTarget.style.display = "none";
      }
    }
  ) });
}
var TOGGLE_CLASS = "h-auto p-0 text-sm font-normal text-primary";
function TagList({ items }) {
  const shown = items.slice(0, LIST_ITEM_CAP);
  const extra = items.length - shown.length;
  return /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center gap-1", children: [
    shown.map((t, i) => /* @__PURE__ */ jsx(Badge, { variant: "secondary", className: "text-[11px]", children: String(t) }, i)),
    extra > 0 && /* @__PURE__ */ jsxs("span", { className: "text-sm text-muted-foreground", children: [
      "+",
      extra,
      " more"
    ] })
  ] });
}
function ListValue({
  items,
  renderValue
}) {
  const shown = items.slice(0, LIST_ITEM_CAP);
  const extra = items.length - shown.length;
  return /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-1", children: [
    shown.map((it, i) => /* @__PURE__ */ jsxs("div", { className: "flex gap-1.5", children: [
      /* @__PURE__ */ jsx("span", { className: "select-none text-muted-foreground", children: "\u2022" }),
      /* @__PURE__ */ jsx("span", { className: "min-w-0 flex-1 break-words", children: renderValue(it, { name: `[${i}]` }) })
    ] }, i)),
    extra > 0 && /* @__PURE__ */ jsxs("span", { className: "text-sm text-muted-foreground", children: [
      "+",
      extra,
      " more"
    ] })
  ] });
}
function JsonValue({
  value,
  depth,
  renderValue
}) {
  const [open, setOpen] = useState(false);
  const entries = Object.entries(value);
  if (depth >= MAX_DEPTH) {
    return /* @__PURE__ */ jsx("pre", { className: "overflow-x-auto rounded-md bg-muted/50 p-2 text-[11px] leading-snug", children: JSON.stringify(value, null, 2) });
  }
  return /* @__PURE__ */ jsxs("div", { children: [
    /* @__PURE__ */ jsx(Button, { variant: "link", size: "sm", className: TOGGLE_CLASS, onClick: () => setOpen((o) => !o), children: open ? "Hide" : `{ ${entries.length} ${entries.length === 1 ? "key" : "keys"} }` }),
    open && /* @__PURE__ */ jsx("div", { className: "mt-1 flex flex-col gap-1.5 border-l border-border pl-2", children: entries.map(([k, v]) => /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-0.5", children: [
      /* @__PURE__ */ jsx("span", { className: "text-sm text-muted-foreground", children: k }),
      /* @__PURE__ */ jsx("span", { className: "break-words", children: renderValue(v, { name: k }) })
    ] }, k)) })
  ] });
}
var defaultPropertyRenderers = [
  {
    kind: "number",
    layout: "inline",
    match: (v) => typeof v === "number" && Number.isFinite(v),
    render: ({ value }) => /* @__PURE__ */ jsx(NumberValue, { value })
  },
  {
    kind: "image",
    layout: "block",
    match: (v) => typeof v === "string" && isImageUrl(v),
    render: ({ value }) => /* @__PURE__ */ jsx(ImageValue, { url: value })
  },
  {
    kind: "url",
    layout: "inline",
    match: (v) => typeof v === "string" && isSafeHref(v),
    render: ({ value }) => /* @__PURE__ */ jsx(LinkValue, { href: value })
  },
  {
    kind: "longtext",
    layout: "block",
    match: (v) => typeof v === "string" && (v.length > LONG_TEXT_THRESHOLD || v.includes("\n")),
    render: ({ value }) => /* @__PURE__ */ jsx(ClampedText, { lines: CLAMP_LINES, className: "break-words", children: value })
  },
  {
    kind: "tags",
    layout: "block",
    match: (v) => Array.isArray(v) && v.length > 0 && v.every((it) => isPrimitive(it) && (typeof it !== "string" || it.length <= TAG_MAX_LEN)),
    render: ({ value }) => /* @__PURE__ */ jsx(TagList, { items: value })
  },
  {
    kind: "list",
    layout: "block",
    match: (v) => Array.isArray(v),
    render: ({ value, renderValue }) => /* @__PURE__ */ jsx(ListValue, { items: value, renderValue })
  },
  {
    kind: "json",
    layout: "block",
    match: (v) => isPlainObject(v),
    render: ({ value, depth, renderValue }) => /* @__PURE__ */ jsx(JsonValue, { value, depth, renderValue })
  },
  {
    // Never matched by value: a host masks a key with `hints: { key: 'masked' }`,
    // so the value never reaches the DOM.
    kind: "masked",
    layout: "inline",
    match: () => false,
    render: () => /* @__PURE__ */ jsx("span", { className: "text-muted-foreground tracking-widest", "aria-label": "Masked value", children: "\u2022\u2022\u2022\u2022" })
  },
  {
    kind: "text",
    layout: "inline",
    match: () => true,
    render: ({ value }) => /* @__PURE__ */ jsx("span", { className: "break-words", children: typeof value === "boolean" ? String(value) : value })
  }
];
var TEXT_RENDERER = defaultPropertyRenderers[defaultPropertyRenderers.length - 1];
function resolvePropertyRenderer(value, ctx, custom) {
  const all = custom && custom.length ? [...custom, ...defaultPropertyRenderers] : defaultPropertyRenderers;
  if (ctx.hint) {
    const forced = all.find((r) => r.kind === ctx.hint);
    if (forced) return forced;
  }
  return all.find((r) => r.match(value, ctx)) ?? TEXT_RENDERER;
}
function renderPropertyValue(value, opts) {
  const { name, hint, depth = 0, renderers } = opts;
  const renderer = resolvePropertyRenderer(value, { name, hint }, renderers);
  return renderer.render({
    name,
    value,
    ...hint !== void 0 ? { hint } : {},
    depth,
    renderValue: (v, o) => renderPropertyValue(v, {
      name: o?.name ?? name,
      ...o?.hint !== void 0 ? { hint: o.hint } : {},
      depth: depth + 1,
      ...renderers ? { renderers } : {}
    })
  });
}
function PropertyDetailView({
  data,
  renderers,
  hints,
  title = "Properties",
  emptyText = "No properties.",
  className
}) {
  const entries = Object.entries(data ?? {});
  return /* @__PURE__ */ jsxs("div", { className: cn("flex flex-col gap-1.5", className), children: [
    title && // Full-bleed section bar: negative horizontal margins (`-mx-2.5`) cancel
    // the card's padding so the muted band reaches both edges, while `px-3`
    // keeps the text aligned with the rows.
    /* @__PURE__ */ jsx("div", { className: "-mx-2.5 bg-muted px-3 py-1 font-medium uppercase text-muted-foreground", children: title }),
    entries.length === 0 && /* @__PURE__ */ jsx("span", { className: "text-sm text-muted-foreground", children: emptyText }),
    entries.map(([key, value]) => {
      const hint = hints?.[key];
      const renderer = resolvePropertyRenderer(value, { name: key, ...hint ? { hint } : {} }, renderers);
      const content = renderPropertyValue(value, {
        name: key,
        ...hint ? { hint } : {},
        ...renderers ? { renderers } : {}
      });
      if ((renderer.layout ?? "inline") === "block") {
        return /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-0.5 text-[13px]", children: [
          /* @__PURE__ */ jsx("span", { className: "break-words text-muted-foreground", children: key }),
          /* @__PURE__ */ jsx("div", { className: "min-w-0", children: content })
        ] }, key);
      }
      return /* @__PURE__ */ jsxs("div", { className: "flex items-baseline gap-2 text-[13px]", children: [
        /* @__PURE__ */ jsx("span", { className: "shrink-0 grow-0 basis-[38%] break-words text-muted-foreground", children: key }),
        /* @__PURE__ */ jsx("span", { className: "min-w-0 flex-1 break-words", children: content })
      ] }, key);
    })
  ] });
}
function Endpoint({ role, ep }) {
  const colorStyle = ep.color ? { style: { color: ep.color } } : {};
  return /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-0.5", children: [
    /* @__PURE__ */ jsx("span", { className: "text-sm font-medium text-muted-foreground", children: role }),
    (ep.label || ep.type) && /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
      ep.label && /* @__PURE__ */ jsx("span", { className: "text-[13px] font-medium", ...colorStyle, children: ep.label }),
      ep.type && /* @__PURE__ */ jsx(Badge, { variant: "secondary", className: "text-[11px]", children: ep.type })
    ] }),
    /* @__PURE__ */ jsx(
      "span",
      {
        className: "break-all font-mono text-sm text-muted-foreground",
        ...!ep.label && ep.color ? { style: { color: ep.color } } : {},
        children: ep.id
      }
    )
  ] });
}
function EdgeEndpoints({ source, target, directed = true }) {
  return /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-1.5", children: [
    /* @__PURE__ */ jsx(Endpoint, { role: "Source", ep: source }),
    /* @__PURE__ */ jsx(
      "div",
      {
        className: "text-base leading-none text-muted-foreground",
        "aria-label": directed ? "points to" : "connected to",
        children: directed ? "\u2193" : "|"
      }
    ),
    /* @__PURE__ */ jsx(Endpoint, { role: "Target", ep: target })
  ] });
}
function CanvasMessageBar({ icon: Icon, canvas, className, style }) {
  const { message: message2 } = useCanvasMessage(canvas);
  if (message2 === null) return null;
  return /* @__PURE__ */ jsxs(
    "div",
    {
      className: cn("flex items-center gap-1.5 whitespace-nowrap text-sm opacity-80", className),
      style,
      children: [
        Icon ? /* @__PURE__ */ jsx(Icon, { size: 13 }) : null,
        /* @__PURE__ */ jsx("span", { children: message2 })
      ]
    }
  );
}
function probe() {
  return { webgpu: canUseWebGPU(), webgl: hasWebGL(), webgpuApi: hasWebGPUApi() };
}
function RendererCapabilityBanner({
  capabilities,
  className
}) {
  const [dismissed, setDismissed] = useState(false);
  const { webgpu, webgl, webgpuApi } = capabilities ?? probe();
  if (webgpu) return null;
  if (!webgl) {
    return /* @__PURE__ */ jsx(Panel, { position: "top-center", offset: 12, zIndex: 10, className, children: /* @__PURE__ */ jsxs(Alert, { variant: "destructive", className: "max-w-xl shadow-lg", children: [
      /* @__PURE__ */ jsx(MonitorX, { className: "size-4" }),
      /* @__PURE__ */ jsx(AlertTitle, { children: "Graph canvas can't render" }),
      /* @__PURE__ */ jsx(AlertDescription, { children: "This browser supports neither WebGPU nor WebGL, which the graph canvas needs to draw. Try a recent version of Chrome, Edge, or Firefox, or enable hardware acceleration in your browser settings." })
    ] }) });
  }
  if (dismissed) return null;
  return /* @__PURE__ */ jsx(Panel, { position: "top-center", offset: 12, zIndex: 10, className, children: /* @__PURE__ */ jsxs(Alert, { className: "max-w-xl shadow-lg", children: [
    /* @__PURE__ */ jsx(Zap, { className: "size-4" }),
    /* @__PURE__ */ jsx(AlertTitle, { children: "Using WebGL \u2014 WebGPU unavailable" }),
    /* @__PURE__ */ jsxs(AlertDescription, { className: "flex items-start gap-2", children: [
      /* @__PURE__ */ jsxs("span", { children: [
        webgpuApi ? "This browser's WebGPU isn't supported by the renderer yet, so the canvas is using WebGL." : "WebGPU isn't available in this browser, so the canvas is using WebGL.",
        " ",
        "Rendering works as normal; very large graphs may be faster with WebGPU (available in recent Chrome / Edge)."
      ] }),
      /* @__PURE__ */ jsx(
        Button,
        {
          size: "icon",
          variant: "ghost",
          className: "-mr-1 -mt-1 shrink-0",
          onClick: () => setDismissed(true),
          "aria-label": "Dismiss",
          children: /* @__PURE__ */ jsx(X, { className: "size-4" })
        }
      )
    ] })
  ] }) });
}
function GraphStatusBar({
  layerId = "graph",
  clickSelectId,
  canvas,
  className,
  style
}) {
  const resolved = useResolvedCanvas(canvas);
  const { zoom } = useZoom(canvas);
  const { selectedNodeIds, selectedEdgeIds, count: selectionCount } = useSelection(
    clickSelectId ? { clickSelectId } : {},
    canvas
  );
  const [pan, setPan] = useState({ x: resolved.camera.x, y: resolved.camera.y });
  const [pointer, setPointer] = useState(null);
  const [hover, setHover] = useState(null);
  const [counts, setCounts] = useState({ nodes: 0, edges: 0 });
  useCanvasEvent("input:camera:pan", ({ x, y }) => setPan({ x, y }), canvas);
  useEffect(() => {
    const store = resolved.layers.get(layerId)?.store;
    if (!store) return;
    const sync = () => setCounts({ nodes: store.nodeCount(), edges: store.edgeCount() });
    sync();
    return store.events.on("flush", sync);
  }, [resolved, layerId]);
  useEffect(() => {
    const el = resolved.renderer?.canvasElement;
    if (!el) return;
    const onMove = (e) => setPointer(resolved.camera.toWorld(e.offsetX, e.offsetY));
    const onLeave = () => setPointer(null);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [resolved]);
  useEffect(() => {
    const layer = resolved.layers.get(layerId);
    const renderer = layer?.getRenderer();
    const store = layer?.store;
    if (!renderer || !store) return;
    const nodeLabel = (id) => {
      const node = store.getNode(id);
      if (!node) return id;
      return layer.resolveNodeStyle(node).labelText || id;
    };
    const edgeLabel = (id) => {
      const edge = store.getEdge(id);
      if (!edge) return id;
      return layer.resolveEdgeStyle(edge).labelText || edge.type || id;
    };
    const onShapeOver = (e) => setHover({ kind: "node", id: e.id, label: nodeLabel(e.id) });
    const onConnOver = (e) => setHover({ kind: "edge", id: e.id, label: edgeLabel(e.id) });
    const onOut = () => setHover(null);
    renderer.events.on("shape:pointerover", onShapeOver);
    renderer.events.on("shape:pointerout", onOut);
    renderer.events.on("connector:pointerover", onConnOver);
    renderer.events.on("connector:pointerout", onOut);
    return () => {
      renderer.events.off("shape:pointerover", onShapeOver);
      renderer.events.off("shape:pointerout", onOut);
      renderer.events.off("connector:pointerover", onConnOver);
      renderer.events.off("connector:pointerout", onOut);
    };
  }, [resolved, layerId]);
  const coord = (p) => p ? `${p.x.toFixed(0)}, ${p.y.toFixed(0)}` : "\u2014";
  return /* @__PURE__ */ jsxs(
    "div",
    {
      className: cn(
        "flex items-center gap-2 whitespace-nowrap text-sm tabular-nums opacity-80",
        className
      ),
      style,
      children: [
        /* @__PURE__ */ jsxs("span", { children: [
          counts.nodes,
          " nodes and ",
          counts.edges,
          " edges rendered"
        ] }),
        /* @__PURE__ */ jsx("span", { className: "opacity-40", children: "\xB7" }),
        /* @__PURE__ */ jsxs("span", { children: [
          "Zoom: ",
          Math.round(zoom * 100),
          "%"
        ] }),
        /* @__PURE__ */ jsx("span", { className: "opacity-40", children: "\xB7" }),
        /* @__PURE__ */ jsxs("span", { children: [
          "Pan: ",
          coord(pan)
        ] }),
        pointer && /* @__PURE__ */ jsxs(Fragment$1, { children: [
          /* @__PURE__ */ jsx("span", { className: "opacity-40", children: "\xB7" }),
          /* @__PURE__ */ jsxs("span", { children: [
            "Pointer: ",
            coord(pointer)
          ] })
        ] }),
        hover && /* @__PURE__ */ jsxs(Fragment$1, { children: [
          /* @__PURE__ */ jsx("span", { className: "opacity-40", children: "\xB7" }),
          /* @__PURE__ */ jsxs("span", { children: [
            "Hovered ",
            `${hover.kind.charAt(0).toUpperCase() + hover.kind.slice(1)} - ${hover.label} [ID: ${hover.id}]`
          ] })
        ] }),
        selectionCount > 0 && /* @__PURE__ */ jsxs(Fragment$1, { children: [
          /* @__PURE__ */ jsx("span", { className: "opacity-40", children: "\xB7" }),
          /* @__PURE__ */ jsxs("span", { children: [
            "Selected:",
            " ",
            [
              selectedNodeIds.length > 0 ? `${selectedNodeIds.length} nodes` : null,
              selectedEdgeIds.length > 0 ? `${selectedEdgeIds.length} edges` : null
            ].filter(Boolean).join(", ")
          ] })
        ] })
      ]
    }
  );
}
function MessageStatus({ canvas, layerId = "graph" }) {
  return canvas ? /* @__PURE__ */ jsx(MessageStatusLive, { canvas, layerId }) : null;
}
function MessageStatusLive({ canvas, layerId }) {
  const { message: message2 } = useCanvasMessage(canvas);
  const [hover, setHover] = useState(null);
  useEffect(() => {
    const layer = canvas.layers.get(layerId);
    const renderer = layer?.getRenderer();
    const store = layer?.store;
    if (!layer || !renderer || !store) return;
    const onNode = ({ id }) => {
      const node = store.getNode(id);
      const label = node ? layer.resolveNodeStyle(node).labelText : "";
      setHover([node?.type, label || id].filter(Boolean).join(" \xB7 "));
    };
    const onEdge = ({ id }) => setHover(store.getEdge(id)?.type ?? id);
    const onOut = () => setHover(null);
    renderer.events.on("shape:pointerover", onNode);
    renderer.events.on("shape:pointerout", onOut);
    renderer.events.on("connector:pointerover", onEdge);
    renderer.events.on("connector:pointerout", onOut);
    return () => {
      renderer.events.off("shape:pointerover", onNode);
      renderer.events.off("shape:pointerout", onOut);
      renderer.events.off("connector:pointerover", onEdge);
      renderer.events.off("connector:pointerout", onOut);
    };
  }, [canvas, layerId]);
  const text2 = hover ?? message2;
  if (!text2) return null;
  return /* @__PURE__ */ jsx("span", { title: text2, className: "border-border text-muted-foreground min-w-0 truncate border-l pl-3", children: text2 });
}
function ViewStatus({ canvas, layerId = "graph" }) {
  return canvas ? /* @__PURE__ */ jsx(ViewStatusLive, { canvas, layerId }) : null;
}
function ViewStatusLive({ canvas, layerId }) {
  const { zoom } = useZoom(canvas);
  const { count: count2 } = useSelection({}, canvas);
  const [edges, setEdges] = useState(0);
  useEffect(() => {
    const store = canvas.layers.get(layerId)?.store;
    if (!store) return;
    const sync = () => setEdges(store.edgeCount());
    sync();
    return store.events.on("flush", sync);
  }, [canvas, layerId]);
  return /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-3 px-2", children: [
    edgesThinned(edges, zoom) ? /* @__PURE__ */ jsxs("span", { className: "text-muted-foreground", children: [
      "About 1 in ",
      Math.round(1 / EDGE_DENSITY.thinKeep),
      " relationships drawn \xB7 zoom in for all"
    ] }) : null,
    count2 > 0 ? /* @__PURE__ */ jsxs("span", { children: [
      count2,
      " selected"
    ] }) : null,
    /* @__PURE__ */ jsxs("span", { className: "tabular-nums", children: [
      Math.round(zoom * 100),
      "%"
    ] })
  ] });
}
function RendererStatus({ canvas, backend }) {
  const [fps, setFps] = useState(null);
  useEffect(() => {
    if (!canvas) {
      setFps(null);
      return;
    }
    const read = () => {
      const stats = canvas.frames.stats();
      setFps(stats.count ? Math.round(stats.fps) : null);
    };
    read();
    const timer = window.setInterval(read, 1e3);
    return () => window.clearInterval(timer);
  }, [canvas]);
  return /* @__PURE__ */ jsxs("span", { className: "px-2", children: [
    backend === "webgpu" ? "WebGPU" : "WebGL",
    fps != null && ` \xB7 ${fps} fps`
  ] });
}
function MenuItemList({ items, header, className }) {
  return /* @__PURE__ */ jsxs("nav", { className: cn("w-[220px] !py-0 border bg-card text-card-foreground shadow-sm", className), role: "menubar", children: [
    header && /* @__PURE__ */ jsxs("div", { className: "text-muted-foreground flex items-center gap-1.5 px-3 pt-2 pb-1 text-xs", children: [
      header.swatch && // The swatch is the type's drawn colour — a runtime value.
      /* @__PURE__ */ jsx("span", { className: "size-2 shrink-0 rounded-full", style: { background: header.swatch } }),
      /* @__PURE__ */ jsx("span", { className: "text-foreground truncate font-semibold", children: header.title }),
      header.sub && /* @__PURE__ */ jsx("span", { className: "truncate font-mono", children: header.sub })
    ] }),
    /* @__PURE__ */ jsx("ul", { className: "space-y-0.5 p-0", role: "menu", children: items.map((item) => /* @__PURE__ */ jsx(MenuItem, { ...item, className: cn("px-3 py-1.5", item.className) }, item.id)) })
  ] });
}
function ContextMenuOverlay({ x, y, items, header, zIndex = 1e3, style }) {
  const ref = useRef(null);
  const [at, setAt] = useState({ left: x, top: y });
  useLayoutEffect(() => {
    const el = ref.current;
    const host = el?.offsetParent;
    if (!el || !host) return setAt({ left: x, top: y });
    const { offsetWidth: w, offsetHeight: h } = el;
    const left = x + w > host.clientWidth ? Math.max(4, x - w) : x;
    const top = y + h > host.clientHeight ? Math.max(4, host.clientHeight - h - 4) : y;
    setAt({ left, top });
  }, [x, y, items, header]);
  return /* @__PURE__ */ jsx(
    "div",
    {
      ref,
      style: { position: "absolute", left: at.left, top: at.top, zIndex, ...style },
      onPointerDown: (ev) => ev.stopPropagation(),
      onContextMenu: (ev) => ev.preventDefault(),
      children: /* @__PURE__ */ jsx(MenuItemList, { items, ...header ? { header } : {} })
    }
  );
}
function isSafeImageSrc(s) {
  const t = s.trim();
  return /^data:image\//i.test(t) || /^https:\/\//i.test(t);
}
function HoverElementPreviewCard({ card, className, style }) {
  const imageUrl = card.imageUrl && isSafeImageSrc(card.imageUrl) ? card.imageUrl : void 0;
  const hasIdentity = !!(imageUrl || card.title || card.subtitle);
  return (
    // Design-kit tokens + Tailwind utilities (`bg-card` / `text-card-foreground`
    // / `border` / `shadow-xl` / `w-72` / `p-3` / `rounded-[10px]`) — the same
    // chrome the other canvas-ui cards use.
    /* @__PURE__ */ jsxs(
      "div",
      {
        className: cn(
          "w-72 rounded-[10px] border bg-card p-3 text-card-foreground shadow-xl",
          className
        ),
        style,
        children: [
          hasIdentity ? /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-2.5", children: [
            imageUrl ? /* @__PURE__ */ jsx(
              "img",
              {
                src: imageUrl,
                alt: "",
                className: cn(
                  "h-12 w-12 shrink-0 bg-muted object-cover",
                  card.imageShape === "circle" ? "rounded-full" : "rounded-md"
                ),
                onError: (e) => {
                  e.currentTarget.style.display = "none";
                }
              }
            ) : null,
            /* @__PURE__ */ jsxs("div", { className: "min-w-0 flex-1", children: [
              card.title ? /* @__PURE__ */ jsx("div", { className: "text-base font-semibold text-foreground", children: card.title }) : null,
              card.subtitle ? /* @__PURE__ */ jsx(
                "div",
                {
                  className: "mt-0.5 overflow-hidden text-sm text-muted-foreground",
                  style: {
                    display: "-webkit-box",
                    WebkitBoxOrient: "vertical",
                    WebkitLineClamp: card.subtitleMaxLines
                  },
                  children: card.subtitle
                }
              ) : null
            ] })
          ] }) : null,
          card.rows.length > 0 ? /* @__PURE__ */ jsxs(Fragment$1, { children: [
            hasIdentity ? /* @__PURE__ */ jsx(Separator, { className: "my-2.5" }) : null,
            /* @__PURE__ */ jsx("div", { className: "flex flex-col gap-0.5", children: card.rows.map((row) => /* @__PURE__ */ jsxs("div", { className: "flex justify-between gap-3 text-sm", children: [
              /* @__PURE__ */ jsx("span", { className: "shrink-0 text-muted-foreground", children: row.label }),
              /* @__PURE__ */ jsx("span", { className: "truncate text-right text-foreground", title: row.value, children: row.value })
            ] }, row.label)) })
          ] }) : null
        ]
      }
    )
  );
}
var MIN_WIDTH = 140;
function InlineNameField({
  rect,
  defaultValue = "",
  placeholder = "Name",
  label = "Name",
  onKeep,
  onDrop,
  onChange,
  keepOpenOnBlurTo,
  className
}) {
  const input = useRef(null);
  const [value, setValue] = useState(defaultValue);
  const [refused, setRefused] = useState(false);
  const settled = useRef(false);
  const busy = useRef(false);
  useEffect(() => {
    input.current?.focus();
    input.current?.select();
  }, []);
  const keep = async () => {
    const name = value.trim();
    if (!name || busy.current || settled.current) return;
    busy.current = true;
    try {
      const refusal = await onKeep(name);
      if (refusal) {
        setRefused(true);
      } else {
        settled.current = true;
      }
    } finally {
      busy.current = false;
    }
  };
  const drop = () => {
    if (settled.current) return;
    settled.current = true;
    onDrop();
  };
  const onKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      void keep();
    } else if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      drop();
    }
  };
  const onBlur = (e) => {
    if (busy.current || settled.current) return;
    if (keepOpenOnBlurTo?.(e.relatedTarget)) return;
    if (value.trim()) void keep();
    else drop();
  };
  return /* @__PURE__ */ jsx(
    Input,
    {
      ref: input,
      inputSize: "sm",
      "aria-label": label,
      "aria-invalid": refused || void 0,
      placeholder,
      value,
      onChange: (e) => {
        setValue(e.target.value);
        setRefused(false);
        onChange?.(e.target.value);
      },
      onKeyDown,
      onBlur,
      className: cn("pointer-events-auto absolute bg-background font-bold shadow-sm", className),
      style: { left: rect.x, top: rect.y, width: Math.max(MIN_WIDTH, rect.width) }
    }
  );
}
function DevInfoToggleButton({
  defaultOn = false,
  canvas,
  ...layerOptions
}) {
  const [on, setOn] = useState(defaultOn);
  const contextCanvas = useContext(CanvasContext);
  const resolved = canvas ?? contextCanvas;
  return /* @__PURE__ */ jsxs(Fragment$1, { children: [
    /* @__PURE__ */ jsx(
      ToolbarControls,
      {
        orientation: "horizontal",
        bare: true,
        items: [
          {
            type: "toggle",
            key: "dev-info",
            icon: Gauge,
            label: "Dev overlay: off",
            activeLabel: "Dev overlay: on",
            active: on,
            onToggle: () => setOn((v) => !v)
          }
        ]
      }
    ),
    on && resolved ? /* @__PURE__ */ jsx(DevInfoLayer, { enabled: true, ...layerOptions }) : null
  ] });
}
var DEFAULT_VALUE = {
  format: "png",
  area: "content",
  background: "canvas",
  scale: 2,
  aspectRatio: 0
};
function ExportImageToolbar({
  formats,
  defaultValue,
  filename = "canvas",
  label = "Export",
  triggerText,
  triggerIcon: TriggerIcon = Download,
  align = "end",
  openDelay = 120,
  closeDelay = 200,
  canvas,
  className
}) {
  const toolbarSize = useToolbarSize();
  const { download } = useCanvasImageExport(canvas);
  const [value, setValue] = useState({ ...DEFAULT_VALUE, ...defaultValue });
  const onChange = (patch) => setValue((v) => ({ ...v, ...patch }));
  const onSave = () => {
    const opts = {
      format: value.format,
      area: value.area,
      background: value.background,
      scale: value.scale,
      filename: `${filename}-${value.area}`,
      ...value.aspectRatio > 0 ? { aspectRatio: value.aspectRatio } : {}
    };
    void download(opts);
  };
  const formatOptions = formats ? EXPORT_IMAGE_FORMAT_OPTIONS.filter((f) => formats.includes(f.value)) : void 0;
  return /* @__PURE__ */ jsxs(HoverCard, { openDelay, closeDelay, children: [
    /* @__PURE__ */ jsx(HoverCardTrigger, { asChild: true, children: /* @__PURE__ */ jsxs(
      Button,
      {
        variant: "ghost",
        size: triggerText ? "sm" : iconButtonSize(toolbarSize),
        "aria-label": label,
        className,
        children: [
          /* @__PURE__ */ jsx(TriggerIcon, {}),
          triggerText
        ]
      }
    ) }),
    /* @__PURE__ */ jsx(HoverCardContent, { align, className: "w-72 max-w-[calc(100vw-1rem)] p-3", children: /* @__PURE__ */ jsx(
      ExportImagePanel,
      {
        value,
        onChange,
        onSave,
        title: label,
        saveIcon: ImageDown,
        ...formatOptions ? { formats: formatOptions } : {}
      }
    ) })
  ] });
}
function ExportStateToolbar({
  filename = "canvas-state",
  label = "Canvas State",
  restoreView = true,
  showRestoreToggle = true,
  triggerText,
  triggerIcon: TriggerIcon = FileJson,
  align = "end",
  openDelay = 120,
  closeDelay = 200,
  canvas,
  className
}) {
  const toolbarSize = useToolbarSize();
  const { download, import: importState } = useCanvasStateJson(canvas);
  const [restore, setRestore] = useState(restoreView);
  const onExport = () => download(`${filename}.json`);
  const onImport = (file) => void importState(file, { skipInteraction: !restore });
  return /* @__PURE__ */ jsxs(HoverCard, { openDelay, closeDelay, children: [
    /* @__PURE__ */ jsx(HoverCardTrigger, { asChild: true, children: /* @__PURE__ */ jsxs(
      Button,
      {
        variant: "ghost",
        size: triggerText ? "sm" : iconButtonSize(toolbarSize),
        "aria-label": label,
        className,
        children: [
          /* @__PURE__ */ jsx(TriggerIcon, {}),
          triggerText
        ]
      }
    ) }),
    /* @__PURE__ */ jsx(HoverCardContent, { align, className: "w-64 max-w-[calc(100vw-1rem)] p-3", children: /* @__PURE__ */ jsx(
      ExportStatePanel,
      {
        title: label,
        onExport,
        onImport,
        exportIcon: Download,
        importIcon: Upload,
        ...showRestoreToggle ? { restoreView: restore, onRestoreViewChange: setRestore } : {}
      }
    ) })
  ] });
}
function MiniMapToggleButton({
  defaultOn = true,
  canvas,
  ...layerOptions
}) {
  const [on, setOn] = useState(defaultOn);
  const contextCanvas = useContext(CanvasContext);
  const resolved = canvas ?? contextCanvas;
  return /* @__PURE__ */ jsxs(Fragment$1, { children: [
    /* @__PURE__ */ jsx(
      ToolbarControls,
      {
        orientation: "horizontal",
        bare: true,
        items: [
          {
            type: "toggle",
            key: "minimap",
            icon: Map$1,
            label: "Minimap: off",
            activeLabel: "Minimap: on",
            active: on,
            onToggle: () => setOn((v) => !v)
          }
        ]
      }
    ),
    on && resolved ? /* @__PURE__ */ jsx(MiniMapLayer, { ...layerOptions }) : null
  ] });
}

// src/view-panels/layout-presets/defaults.ts
var DEFAULT_LAYOUT_PRESET_CARDS = [
  { id: "network", label: "Network", description: "Who is near whom", picture: "network" },
  { id: "tree", label: "Tree \u2193", description: "What sits under what", picture: "tree" },
  { id: "flow", label: "Flow \u2192", description: "What leads to what", picture: "flow" },
  { id: "radial", label: "Radial", description: "One node and its rings", picture: "radial" },
  { id: "packed", label: "Packed", description: "Groups in a block, no flow", picture: "packed" }
];
var DIRECTION = {
  key: "direction",
  label: "Direction",
  choices: [
    { value: "down", label: "\u2193" },
    { value: "right", label: "\u2192" },
    { value: "left", label: "\u2190" },
    { value: "up", label: "\u2191" }
  ]
};
var EDGES = {
  key: "edges",
  label: "Edges",
  choices: [
    { value: "straight", label: "Straight" },
    { value: "curved", label: "Curved" },
    { value: "orthogonal", label: "Orthogonal" }
  ]
};
var SPACING = {
  key: "spacing",
  label: "Spacing",
  choices: [
    { value: "compact", label: "Compact" },
    { value: "comfortable", label: "Comfortable" },
    { value: "roomy", label: "Roomy" }
  ]
};
var ROOT = {
  key: "root",
  label: "Root",
  choices: [
    { value: "auto", label: "Automatic" },
    { value: "selection", label: "Selection" }
  ]
};
var CENTRE = { ...ROOT, key: "centre", label: "Centre" };
var DEFAULT_LAYOUT_PRESET_OPTIONS = {
  network: [EDGES, SPACING],
  tree: [DIRECTION, EDGES, SPACING, ROOT],
  flow: [DIRECTION, EDGES, SPACING, ROOT],
  radial: [EDGES, SPACING, CENTRE]
};
var DEFAULT_LAYOUT_PRESET_DEFAULTS = {
  network: { edges: "straight", spacing: "comfortable" },
  tree: { direction: "down", edges: "orthogonal", spacing: "comfortable", root: "auto" },
  flow: { direction: "right", edges: "curved", spacing: "comfortable", root: "auto" },
  radial: { edges: "curved", spacing: "comfortable", centre: "auto" }
};
function LayoutPresetOptions({ title, options, defaults, overrides, onChange, className }) {
  return /* @__PURE__ */ jsxs("div", { className: cn("flex flex-col gap-1", className), children: [
    title && /* @__PURE__ */ jsx(Eyebrow, { children: title }),
    options.map((option) => /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 py-0.5", children: [
      /* @__PURE__ */ jsx("span", { className: "min-w-0 flex-1", children: option.label }),
      /* @__PURE__ */ jsx(
        SegmentedControl,
        {
          size: "xs",
          className: "shrink-0",
          "aria-label": option.label,
          options: option.choices.map((c) => ({ value: c.value, label: c.label })),
          value: overrides[option.key] ?? defaults[option.key] ?? null,
          onValueChange: (v) => onChange(option.key, v)
        }
      )
    ] }, option.key))
  ] });
}
function hasOverrides(defaults, overrides) {
  return Object.entries(overrides).some(([k, v]) => defaults[k] !== v);
}
function LayoutPresetReset({ presetLabel: presetLabel2, onReset }) {
  return /* @__PURE__ */ jsxs(Button, { variant: "link", size: "sm", className: "h-auto p-0", onClick: onReset, children: [
    "Reset to ",
    presetLabel2
  ] });
}
var RING_ANGLES = [0, 1, 2, 3, 4].map((i) => i * 2 * Math.PI / 5 - Math.PI / 2);
var PACKED_FRAMES = [
  [14, 6, 52, 24],
  [72, 6, 34, 24],
  [14, 36, 34, 22],
  [54, 36, 52, 22]
];
function LayoutPresetThumbnail({ picture, className }) {
  return /* @__PURE__ */ jsxs("svg", { viewBox: "0 0 120 64", "aria-hidden": "true", className: cn("h-16 w-full text-muted-foreground", className), children: [
    /* @__PURE__ */ jsxs("g", { fill: "none", stroke: "currentColor", strokeWidth: 1, children: [
      picture === "network" && /* @__PURE__ */ jsx(NetworkLines, {}),
      picture === "tree" && /* @__PURE__ */ jsx("path", { d: "M60 14V24M24 24H96M24 24V36M60 24V36M96 24V36M24 42V50M14 50H34M96 42V50M86 50H106" }),
      picture === "flow" && [12, 32, 52].map((y) => /* @__PURE__ */ jsxs("g", { children: [
        /* @__PURE__ */ jsx("path", { d: `M22 32C46 32 46 ${y} 70 ${y}` }),
        /* @__PURE__ */ jsx("path", { d: `M74 ${y}C88 ${y} 88 ${y - 6} 102 ${y - 6}M74 ${y}C88 ${y} 88 ${y + 6} 102 ${y + 6}` })
      ] }, y)),
      picture === "packed" && PACKED_FRAMES.map(([x, y, w, h]) => /* @__PURE__ */ jsx("rect", { x, y, width: w, height: h, rx: 3 }, `${x}-${y}`)),
      picture === "radial" && /* @__PURE__ */ jsxs(Fragment$1, { children: [
        /* @__PURE__ */ jsx("circle", { cx: 60, cy: 32, r: 14, strokeDasharray: "2 3" }),
        /* @__PURE__ */ jsx("circle", { cx: 60, cy: 32, r: 27, strokeDasharray: "2 3" }),
        RING_ANGLES.map((a) => /* @__PURE__ */ jsx("path", { d: `M60 32L${60 + 14 * Math.cos(a)} ${32 + 14 * Math.sin(a)}` }, a))
      ] })
    ] }),
    /* @__PURE__ */ jsxs("g", { className: "fill-primary", children: [
      picture === "network" && /* @__PURE__ */ jsx(NetworkNodes, {}),
      picture === "tree" && /* @__PURE__ */ jsxs(Fragment$1, { children: [
        /* @__PURE__ */ jsx("circle", { cx: 60, cy: 12, r: 5 }),
        [24, 60, 96].map((x) => /* @__PURE__ */ jsx("circle", { cx: x, cy: 40, r: 3.5 }, x)),
        [14, 34, 86, 106].map((x) => /* @__PURE__ */ jsx("circle", { cx: x, cy: 54, r: 2.5 }, x))
      ] }),
      picture === "flow" && /* @__PURE__ */ jsxs(Fragment$1, { children: [
        /* @__PURE__ */ jsx("circle", { cx: 18, cy: 32, r: 5 }),
        [12, 32, 52].map((y) => /* @__PURE__ */ jsxs("g", { children: [
          /* @__PURE__ */ jsx("circle", { cx: 72, cy: y, r: 3.5 }),
          /* @__PURE__ */ jsx("circle", { cx: 104, cy: y - 6, r: 2.2 }),
          /* @__PURE__ */ jsx("circle", { cx: 104, cy: y + 6, r: 2.2 })
        ] }, y))
      ] }),
      picture === "packed" && PACKED_FRAMES.map(([x, y, w, h]) => /* @__PURE__ */ jsxs("g", { children: [
        /* @__PURE__ */ jsx("circle", { cx: x + 9, cy: y + h / 2 + 2, r: 2.5 }),
        /* @__PURE__ */ jsx("circle", { cx: x + w - 9, cy: y + h / 2 + 2, r: 2.5 })
      ] }, `${x}-${y}`)),
      picture === "radial" && /* @__PURE__ */ jsxs(Fragment$1, { children: [
        /* @__PURE__ */ jsx("circle", { cx: 60, cy: 32, r: 5 }),
        RING_ANGLES.map((a) => /* @__PURE__ */ jsxs("g", { children: [
          /* @__PURE__ */ jsx("circle", { cx: 60 + 14 * Math.cos(a), cy: 32 + 14 * Math.sin(a), r: 3 }),
          /* @__PURE__ */ jsx("circle", { cx: 60 + 27 * Math.cos(a + 0.3), cy: 32 + 27 * Math.sin(a + 0.3), r: 2.2 }),
          /* @__PURE__ */ jsx("circle", { cx: 60 + 27 * Math.cos(a - 0.3), cy: 32 + 27 * Math.sin(a - 0.3), r: 2.2 })
        ] }, a))
      ] })
    ] })
  ] });
}
var NETWORK_POINTS = [
  [30, 16],
  [92, 14],
  [34, 50],
  [90, 50],
  [14, 32],
  [110, 34]
];
function NetworkLines() {
  return /* @__PURE__ */ jsx(Fragment$1, { children: NETWORK_POINTS.map(([x, y]) => /* @__PURE__ */ jsx("line", { x1: 60, y1: 32, x2: x, y2: y }, `${x}-${y}`)) });
}
function NetworkNodes() {
  return /* @__PURE__ */ jsxs(Fragment$1, { children: [
    /* @__PURE__ */ jsx("circle", { cx: 60, cy: 32, r: 5 }),
    NETWORK_POINTS.map(([x, y]) => /* @__PURE__ */ jsx("circle", { cx: x, cy: y, r: 3 }, `${x}-${y}`))
  ] });
}
function LayoutPresetPicker({ presets, value, onSelect, className }) {
  return /* @__PURE__ */ jsx("div", { role: "radiogroup", "aria-label": "Layout", className: cn("grid grid-cols-2 gap-2", className), children: presets.map((preset2) => {
    const card = /* @__PURE__ */ jsxs(
      "button",
      {
        type: "button",
        role: "radio",
        "aria-checked": preset2.id === value,
        "aria-disabled": preset2.disabledReason ? true : void 0,
        onClick: () => {
          if (!preset2.disabledReason && preset2.id !== value) onSelect(preset2.id);
        },
        className: cn(
          "flex flex-col gap-1 rounded-sm border p-1.5 text-left outline-none transition-colors",
          "focus-visible:ring-ring focus-visible:ring-2",
          preset2.id === value ? "border-primary bg-primary/5" : "border-border hover:bg-accent",
          preset2.disabledReason && "cursor-not-allowed opacity-40 hover:bg-transparent"
        ),
        children: [
          /* @__PURE__ */ jsx("span", { className: "bg-background rounded-sm", children: isPicture(preset2.picture) ? /* @__PURE__ */ jsx(LayoutPresetThumbnail, { picture: preset2.picture }) : preset2.picture }),
          /* @__PURE__ */ jsx("span", { className: cn("font-semibold", preset2.id === value && "text-primary"), children: preset2.label }),
          preset2.description && /* @__PURE__ */ jsx("span", { className: "text-muted-foreground text-sm", children: preset2.description })
        ]
      },
      preset2.id
    );
    if (!preset2.disabledReason) return card;
    return /* @__PURE__ */ jsxs(Tooltip, { children: [
      /* @__PURE__ */ jsx(TooltipTrigger, { asChild: true, children: card }),
      /* @__PURE__ */ jsx(TooltipContent, { children: preset2.disabledReason })
    ] }, preset2.id);
  }) });
}
function isPicture(p) {
  return typeof p === "string" && !isValidElement(p);
}
function LayoutPresetsViewPanel({
  value,
  onChange,
  onRunAgain,
  presets = DEFAULT_LAYOUT_PRESET_CARDS,
  options = DEFAULT_LAYOUT_PRESET_OPTIONS,
  defaults = DEFAULT_LAYOUT_PRESET_DEFAULTS,
  note: note2 = "The board keeps what you pick",
  className
}) {
  const active = presets.find((p) => p.id === value.presetId);
  const presetDefaults = defaults[value.presetId] ?? {};
  const rows = options[value.presetId] ?? [];
  const changed = hasOverrides(presetDefaults, value.overrides);
  const setOption = (key, v) => {
    const next = { ...value.overrides };
    if (presetDefaults[key] === v) delete next[key];
    else next[key] = v;
    onChange({ presetId: value.presetId, overrides: next });
  };
  return /* @__PURE__ */ jsxs("div", { className: cn("flex w-[22rem] flex-col", className), children: [
    /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-2 p-3", children: [
      /* @__PURE__ */ jsx(Eyebrow, { children: "Layout" }),
      /* @__PURE__ */ jsx(LayoutPresetPicker, { presets, value: value.presetId, onSelect: (id) => onChange({ presetId: id, overrides: {} }) })
    ] }),
    rows.length > 0 && /* @__PURE__ */ jsxs(Fragment$1, { children: [
      /* @__PURE__ */ jsx(Separator, {}),
      /* @__PURE__ */ jsx(
        LayoutPresetOptions,
        {
          className: "p-3",
          title: active ? `${active.label} options` : void 0,
          options: rows,
          defaults: presetDefaults,
          overrides: value.overrides,
          onChange: setOption
        }
      )
    ] }),
    /* @__PURE__ */ jsx(Separator, {}),
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 px-3 py-2", children: [
      changed && active ? /* @__PURE__ */ jsx(LayoutPresetReset, { presetLabel: active.label, onReset: () => onChange({ presetId: value.presetId, overrides: {} }) }) : /* @__PURE__ */ jsx("span", { className: "text-muted-foreground text-sm", children: note2 }),
      /* @__PURE__ */ jsx("span", { className: "flex-1" }),
      onRunAgain && /* @__PURE__ */ jsxs(Button, { variant: "ghost", size: "sm", onClick: onRunAgain, children: [
        /* @__PURE__ */ jsx(RotateCcw, {}),
        " Run again"
      ] })
    ] })
  ] });
}
function usePlaybookStepper(canvas, { playEvery } = {}) {
  const playbook = usePlaybook(canvas);
  const { steps, index, next, previous, goTo } = playbook;
  const stepper = useStepper({
    count: steps.length,
    index,
    before: true,
    playEvery,
    onMove: async (to) => {
      if (to === index + 1) return next();
      if (to === index - 1) return previous();
      if (to >= 0) return goTo(steps[to].id);
      await goTo(steps[0].id);
      return previous();
    }
  });
  return { stepper, playbook };
}
function PlaybookStepper({ canvas, ...rest }) {
  const fromContext = useContext(CanvasContext);
  const resolved = canvas === void 0 ? fromContext : canvas;
  if (!resolved) return null;
  return /* @__PURE__ */ jsx(PlaybookStepperContent, { canvas: resolved, ...rest });
}
function PlaybookStepperContent({ canvas, onClose, playEvery, className }) {
  const { stepper } = usePlaybookStepper(canvas, { playEvery });
  return /* @__PURE__ */ jsx(StepperControls, { stepper, onClose, closeLabel: "Close presenting", className });
}

// src/toolbar/commands.ts
var APP_PANEL_COMMAND = "app.panel";
var EXPLORER_MODES = [
  { id: "explore", label: "Explore", icon: "compass", description: "Look, ask and expand" },
  { id: "edit", label: "Edit", icon: "pencil", description: "Add, change and delete data" },
  { id: "annotate", label: "Annotate", icon: "sticky-note", description: "Annotate the data: records, values, paths" },
  {
    id: "focus",
    label: "Focus",
    icon: "scan-eye",
    description: "Just the graph \u2014 no tools",
    group: "view",
    shortcut: { key: "\\", mod: true }
  },
  { id: "present", label: "Present", icon: "presentation", description: "Walk through the answers", group: "view" }
];
var WORK_MODES = ["explore", "edit", "annotate"];
var VIEW_MODES = ["focus", "present"];
var EXPLORER_IDS = {
  graph: "graph",
  background: "background",
  layout: "board-force",
  elk: "elk",
  minimap: "minimap",
  sizeByConnections: "size-by-connections",
  edgeThin: "edge-thin",
  clickSelect: "click-select",
  /** The app's key bindings ({@link EXPLORER_SHORTCUTS}). */
  keys: "keys",
  clickInspect: "click-inspect",
  hoverPreview: "element-preview"
};
var EXPLORER_FIND_PANEL = "find";
var EXPLORER_SHORTCUTS = [
  { keys: "p", command: "graph.pin" },
  { keys: "shift+2", command: "graph.fitPinned" },
  { keys: "/", command: "app.panel", args: { value: EXPLORER_FIND_PANEL } }
];
var ANNOTATE_TOOL_KEYS = { a: "annotate", h: "highlight", g: "group" };
var ANNOTATE_TOOLS = [
  ["annotate", "sticky-note", "Annotate (A)"],
  ["highlight", "highlight", "Highlight (H)"],
  ["group", "annotation-group", "Group (G)"]
].map(([value, icon2, label]) => ({
  type: "toggle",
  key: `annotate-${value}`,
  command: "tool.active",
  args: { value },
  icon: icon2,
  label,
  modes: ["annotate"]
}));
var EXPLORER_ROW_ITEMS = catalogItems([
  "app-mode",
  { type: "divider" },
  "pointer-tools",
  // Find — a tool that opens the Find panel (`app.panel`); the panel is off the rail.
  { type: "panel", key: "find", panel: EXPLORER_FIND_PANEL, icon: "search", label: "Find (/)" },
  // Layout ▾ — the preset cards over `layout.preset`, the same binding as right-click *Layout…*.
  { type: "divider" },
  { key: "layout-presets", density: "full" },
  { type: "divider", modes: ["edit", "annotate"] },
  { type: "toggle", key: "add", command: "tool.active", args: { value: "add" }, icon: "node-add", label: "Add node (N)", modes: ["edit"] },
  { type: "toggle", key: "connect", command: "tool.active", args: { value: "connect" }, icon: "connect", label: "Connect (C)", modes: ["edit"] },
  ...ANNOTATE_TOOLS,
  { type: "divider", modes: ["edit", "annotate"] },
  { key: "undo", label: "Undo (\u2318Z)", modes: ["edit", "annotate"] },
  { key: "redo", label: "Redo (\u21E7\u2318Z)", modes: ["edit", "annotate"] },
  { key: "redraw", modes: ["edit", "annotate"] }
]);
var EXPLORER_VIEW_ROW_ITEMS = catalogItems([
  "app-mode",
  { type: "divider", modes: ["present"] },
  { key: "playbook-stepper", modes: ["present"], density: "full" }
]);
var EXPLORER_DOCK_ITEMS = catalogItems([
  { key: "zoom-field", density: "hover" },
  { key: "fit", icon: "fit", label: "Fit to screen (\u21E71)", density: "hover" },
  { key: "fit-pinned", density: "hover" },
  { key: "lock", label: "Lock the view", activeLabel: "Unlock the view" }
]);
var ERASE = { key: "erase", label: "Delete", shortcut: "\u232B", destructive: true, modes: ["edit"] };
var line = (key, modes) => ({ type: "divider", key, ...modes ? { modes } : {} });
var EXPAND_OUT = { type: "command", key: "expand-out", command: "graph.expand", args: { direction: "out" }, label: "Expand out", shortcut: "\u2192" };
var EXPAND_IN = { type: "command", key: "expand-in", command: "graph.expand", args: { direction: "in" }, label: "Expand in", shortcut: "\u2190" };
var slot = (name) => ({ type: "slot", key: name, slot: name });
var EXPLORER_MENUS = {
  canvas: [
    { key: "add-here", modes: ["edit"] },
    line("d-add", ["edit"]),
    "layout-menu",
    { key: "fit", label: "Fit to screen", shortcut: "\u21E71" },
    line("d-history"),
    { key: "undo", shortcut: "\u2318Z" },
    { key: "redo", shortcut: "\u21E7\u2318Z" },
    line("d-view"),
    "show-minimap",
    "show-background",
    { key: "lock", label: "Lock the view" },
    line("d-export"),
    "export"
  ],
  node: [
    { key: "expand", label: "Expand", shortcut: "25" },
    EXPAND_OUT,
    EXPAND_IN,
    slot("expand-along"),
    slot("collapse"),
    line("d-expand"),
    "focus",
    "pin",
    line("d-hide"),
    { key: "hide", shortcut: "H" },
    "hide-type",
    "style-type",
    line("d-copy"),
    "copy-id",
    line("d-edit", ["edit"]),
    { key: "edit-element", label: "Edit node", shortcut: "\u21B5", modes: ["edit"] },
    ERASE
  ],
  edge: [
    slot("expand-edge"),
    line("d-expand"),
    "select-ends",
    line("d-hide"),
    "hide",
    "hide-type",
    line("d-edit", ["edit"]),
    { key: "edit-element", label: "Edit relationship", modes: ["edit"] },
    ERASE
  ],
  selection: [
    { key: "expand", label: "Expand all", shortcut: "25 each" },
    EXPAND_OUT,
    EXPAND_IN,
    slot("collapse"),
    line("d-expand"),
    { key: "pin", label: "Pin all" },
    "hide",
    { key: "export", label: "Export the selection\u2026", shortcut: false },
    line("d-clear"),
    "clear-selection",
    line("d-edit", ["edit"]),
    ERASE
  ]
};
var EXPLORER_LAYOUT_PRESETS = remapLayoutPresets(DEFAULT_LAYOUT_PRESETS, {
  network: EXPLORER_IDS.layout
});
var NODE_RADIUS = 8;
var NODE_GAP = 22;
var EXPLORER_CENTRALITY = { minSize: NODE_RADIUS, maxSize: 28 };
function explorerConfig(colorFor) {
  const edgeColor = (e) => colorFor(String(e.type ?? ""), "edge");
  return {
    activeLayout: EXPLORER_IDS.layout,
    layers: {
      [EXPLORER_IDS.background]: { type: "pattern", patternType: "dots", alpha: 0.5 },
      [EXPLORER_IDS.minimap]: {
        borderColor: { role: "divider", fallback: 4473924 },
        viewportFill: { role: "accent", fallback: 4886745 },
        viewportStroke: { role: "accent", fallback: 2781369 }
      },
      [EXPLORER_IDS.graph]: {
        node: {
          style: {
            shape: { kind: "circle", radius: NODE_RADIUS },
            bgStrokeWidth: 1.5,
            labelFontSize: 11,
            labelPlacement: "bottom",
            labelOffsetY: 4,
            bgFill: (n) => colorFor(String(n.type ?? ""), "node"),
            labelText: (n) => readableLabel(n)
          }
        },
        edge: {
          style: {
            strokeWidth: 1,
            arrowTargetShape: "none",
            strokeColor: edgeColor,
            arrowTargetColor: edgeColor
          }
        }
      }
    },
    layouts: {
      [EXPLORER_IDS.layout]: {
        animate: false,
        charge: { strength: -600, distanceMax: 600 },
        link: { distance: 150 },
        center: { x: 0, y: 0 },
        collide: {
          radius: (node) => (node.style?.size ?? NODE_RADIUS) + NODE_GAP,
          iterations: 2
        },
        alphaDecay: 0.035,
        alphaMin: 5e-3,
        velocityDecay: 0.5
      }
    },
    behaviours: {
      pan: { enabled: true },
      "drag-node": { enabled: true },
      wheel: { enabled: true },
      pinch: { enabled: true },
      hover: { enabled: true },
      [EXPLORER_IDS.clickSelect]: { enabled: true },
      "brush-select": { enabled: false },
      "lasso-select": { enabled: false },
      "click-view": { enabled: true },
      "label-lod": { enabled: true },
      [EXPLORER_IDS.keys]: { enabled: true }
    }
  };
}
var EXPLORER_APP = {
  layout: "floating",
  regions: { "top-right": { rail: true, orientation: "vertical", surface: "hairline", modes: [...WORK_MODES] } }
};

// src/annotations/types.ts
var DEFAULT_ANNOTATION_VIEW = { density: "full", hidden: {} };
var ANNOTATION_TOKEN = {
  amber: "var(--color-warning)",
  blue: "var(--color-primary)",
  green: "var(--color-success)",
  red: "var(--color-destructive)",
  grey: "var(--color-muted-foreground)"
};
var DRAFT_ID = "__draft__";
var AnnotationsContext = createContext(null);
function useAnnotations() {
  const ctx = useAnnotationsOptional();
  if (!ctx) throw new Error("useAnnotations needs an AnnotationsProvider \u2014 a ExplorerApp has one.");
  return ctx;
}
function useAnnotationsOptional() {
  const own = useContext(AnnotationsContext);
  const bridged = useContext(AnnotationsBridgeContext);
  return own ?? bridged;
}
var AnnotationsBridgeContext = createContext(null);
function AnnotationsBridgeSource({ onValue }) {
  const ctx = useAnnotations();
  useEffect(() => onValue(ctx), [ctx, onValue]);
  return null;
}
var localSeq = 0;
var DEFAULT_ACTOR = { canWrite: true, canSaveView: true };
function AnnotationsProvider({
  annotations: annotationsProp,
  onCreate,
  onUpdate,
  onDelete,
  onLoadRecords,
  view: viewProp,
  onViewChange,
  actor = DEFAULT_ACTOR,
  children
}) {
  const canvas = useGraphCanvas();
  const mode = useAppMode(canvas);
  const [ownList, setOwnList] = useState([]);
  const raw = annotationsProp ?? ownList;
  const [ownView, setOwnView] = useState(DEFAULT_ANNOTATION_VIEW);
  const view = viewProp ?? ownView;
  const setView = useCallback((next) => (onViewChange ?? setOwnView)(next), [onViewChange]);
  const [draft, setDraft] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [panel, setPanel] = useState({ kind: "list" });
  const [error, setError] = useState(null);
  const loaded = useLoadedIds(canvas);
  const annotations = useMemo(() => {
    const layer = canvas.layers.get(EXPLORER_IDS.graph);
    return raw.map(
      (a) => a.records.every((r) => r.label) ? a : { ...a, records: a.records.map((r) => r.label || !loaded.has(r.id) ? r : { ...r, label: labelOf(layer, r.id, r.kind) }) }
    );
  }, [raw, loaded, canvas]);
  const isMine = useCallback(
    (a) => a.author.kind === "person" && (a.author.id ? a.author.id === actor.id : a.canEdit === true),
    [actor.id]
  );
  const onCanvas = useCallback((a) => a.records.some((r) => loaded.has(r.id)), [loaded]);
  const hidden = useCallback(
    (a) => {
      const h = view.hidden;
      if (h.all || view.hiddenIds?.includes(a.id)) return true;
      if (a.author.kind === "assistant" ? h.assistant : isMine(a) ? h.mine : h.others) return true;
      return a.kind === "highlight" && !!h.highlight || a.kind === "group" && !!h.group;
    },
    [view, isMine]
  );
  const openPanel = useCallback(
    (next) => {
      setPanel(next);
      if (canvas.commands.value(APP_PANEL_COMMAND) !== "annotations") void canvas.commands.run(APP_PANEL_COMMAND, { value: "annotations" });
    },
    [canvas]
  );
  const report = useCallback((p) => {
    if (p && typeof p.then === "function") {
      p.then(
        () => setError(null),
        (e) => setError(e instanceof Error ? e.message : "Couldn't save \u2014 try again")
      );
    }
  }, []);
  const begin = useCallback(
    (d) => {
      if (!actor.canWrite) return;
      setDraft({
        id: DRAFT_ID,
        kind: d.kind,
        records: d.records,
        prop: d.prop ?? null,
        valueThen: d.valueThen,
        text: d.text ?? "",
        label: d.label ?? "",
        color: d.color ?? (d.kind === "group" ? "blue" : "amber"),
        author: { id: actor.id ?? null, name: "You", kind: "person", initials: "Y" },
        meta: "just now",
        canEdit: true,
        canDelete: true
      });
      setSelectedId(DRAFT_ID);
      if (d.kind === "highlight") {
        setDraft(null);
        saveRef.current({ kind: "highlight", records: d.records, text: d.text ?? "", color: d.color ?? "amber" });
      }
    },
    [actor.canWrite, actor.id]
  );
  const save = useCallback(
    (d) => {
      if (onCreate) return report(onCreate(d));
      const a = {
        ...d,
        id: `local-${++localSeq}`,
        author: { id: actor.id ?? null, name: "You", kind: "person", initials: "Y" },
        meta: "just now",
        canEdit: true,
        canDelete: true
      };
      setOwnList((l) => [...l, a]);
      setSelectedId(a.id);
    },
    [onCreate, report, actor.id]
  );
  const saveRef = useRef(save);
  saveRef.current = save;
  const draftRef = useRef(draft);
  draftRef.current = draft;
  const commit = useCallback((text2, label) => {
    const d = draftRef.current;
    draftRef.current = null;
    setDraft(null);
    if (!d) return;
    const says = text2.trim();
    if ((d.kind === "note" || d.kind === "value") && !says) return;
    saveRef.current({
      kind: d.kind,
      records: [...d.records],
      ...d.prop ? { prop: d.prop } : {},
      ...d.valueThen !== void 0 ? { valueThen: d.valueThen } : {},
      text: says,
      label: (label ?? d.label ?? "").trim(),
      color: d.color
    });
  }, []);
  const cancel = useCallback(() => setDraft(null), []);
  const update = useCallback(
    (id, patch) => {
      if (id === DRAFT_ID) return setDraft((d) => d ? { ...d, ...patch } : d);
      if (onUpdate) return report(onUpdate(id, patch));
      setOwnList((l) => l.map((a) => a.id === id ? { ...a, ...patch } : a));
    },
    [onUpdate, report]
  );
  const remove = useCallback(
    (id) => {
      setSelectedId((s) => s === id ? null : s);
      setPanel((p) => p.kind === "detail" && p.id === id ? { kind: "list" } : p);
      if (onDelete) return report(onDelete(id));
      setOwnList((l) => l.filter((a) => a.id !== id));
    },
    [onDelete, report]
  );
  const toggleHide = useCallback(
    (key) => {
      const h = { ...view.hidden, [key]: !view.hidden[key] };
      if (key !== "all" && !h[key]) h.all = false;
      setView({ ...view, hidden: h });
    },
    [view, setView]
  );
  const toggleHideId = useCallback(
    (id) => {
      const ids = new Set(view.hiddenIds ?? []);
      if (ids.has(id)) ids.delete(id);
      else ids.add(id);
      setView({ ...view, hiddenIds: [...ids] });
    },
    [view, setView]
  );
  const showAll = useCallback(() => setView({ ...view, hidden: {}, hiddenIds: [] }), [view, setView]);
  const load = useCallback((ids) => onLoadRecords?.(ids), [onLoadRecords]);
  useEffect(() => {
    if (mode !== "annotate") {
      setDraft(null);
      setSelectedId(null);
    }
  }, [mode]);
  const modeRef = useRef(mode);
  modeRef.current = mode;
  useEffect(() => {
    const inspect = canvas.behaviours.get(EXPLORER_IDS.clickInspect);
    return inspect?.events.on("inspect:change", (t) => {
      if (!t) return;
      const layer = canvas.layers.get(EXPLORER_IDS.graph);
      const drawn = t.kind === "node" ? layer?.store.getNode(t.id) : void 0;
      if (drawn && isAnnotationElement(drawn)) {
        const id = annotationIdOf(drawn);
        const record = drawn.data?.recordId;
        setTimeout(() => {
          if (id) {
            setSelectedId(id);
            openPanel({ kind: "detail", id });
          } else if (record) openPanel({ kind: "record", recordId: record });
        }, 0);
        return;
      }
      if (modeRef.current !== "annotate") return;
      if (canvas.commands.value("tool.active") && canvas.commands.value("tool.active") !== "select") return;
      setTimeout(() => openPanel({ kind: "record", recordId: t.id }), 0);
    });
  }, [canvas, openPanel]);
  const value = useMemo(
    () => ({
      annotations,
      draft,
      view,
      actor,
      loaded,
      selectedId,
      panel,
      error,
      canLoad: onLoadRecords !== void 0,
      isMine,
      onCanvas,
      hidden,
      select: setSelectedId,
      openPanel,
      begin,
      commit,
      cancel,
      update,
      remove,
      setView,
      toggleHide,
      toggleHideId,
      showAll,
      load
    }),
    [annotations, draft, view, actor, loaded, selectedId, panel, error, onLoadRecords, isMine, onCanvas, hidden, openPanel, begin, commit, cancel, update, remove, setView, toggleHide, toggleHideId, showAll, load]
  );
  return /* @__PURE__ */ jsx(AnnotationsContext.Provider, { value, children });
}
function useLoadedIds(canvas) {
  const [ids, setIds] = useState(() => /* @__PURE__ */ new Set());
  useEffect(() => {
    let frame2 = null;
    let layer;
    const read = () => {
      frame2 = null;
      layer ??= canvas.layers.get(EXPLORER_IDS.graph);
      if (!layer) return;
      const next = /* @__PURE__ */ new Set();
      for (const n of layer.store.nodes()) if (!isAnnotationElement(n)) next.add(n.id);
      for (const e of layer.store.edges()) if (!isAnnotationElement(e)) next.add(e.id);
      setIds((prev) => same(prev, next) ? prev : next);
    };
    const schedule = () => {
      if (frame2 === null) frame2 = requestAnimationFrame(read);
    };
    const offs = [];
    const attach = () => {
      layer = canvas.layers.get(EXPLORER_IDS.graph);
      if (!layer || offs.length) return;
      for (const ev of ["node:add", "node:remove", "edge:add", "edge:remove"]) offs.push(layer.store.events.on(ev, schedule));
      offs.push(layer.events.on("data:changed", schedule));
      schedule();
    };
    attach();
    const retry = requestAnimationFrame(attach);
    return () => {
      cancelAnimationFrame(retry);
      if (frame2 !== null) cancelAnimationFrame(frame2);
      for (const off of offs) off();
    };
  }, [canvas]);
  return ids;
}
function same(a, b) {
  if (a.size !== b.size) return false;
  for (const x of b) if (!a.has(x)) return false;
  return true;
}
function authorGroup(a, isMine) {
  return a.author.kind === "assistant" ? "assistant" : isMine(a) ? "mine" : "others";
}
function whereOf(a) {
  if (a.kind === "note" || a.kind === "value") {
    const r = a.records[0];
    const name = r?.label || r?.id || "";
    return a.kind === "value" && a.prop ? `${name} \xB7 ${a.prop}` : name;
  }
  return `${a.records.length} record${a.records.length === 1 ? "" : "s"}`;
}
function recordsOf(canvas, ids, kind) {
  const layer = canvas.layers.get(EXPLORER_IDS.graph);
  return ids.map((id) => ({ id, kind, label: labelOf(layer, id, kind) }));
}
function labelOf(layer, id, kind) {
  if (kind === "edge") {
    const e = layer?.store.getEdge(id);
    return e ? `${labelOf(layer, e.source, "node")}\u2013${labelOf(layer, e.target, "node")}` : id;
  }
  const rec = layer?.store.getNode(id);
  if (!rec) return id;
  const drawn = layer.resolveNodeStyle(rec).labelText;
  if (typeof drawn === "string" && drawn) return drawn;
  const data = rec.data ?? {};
  for (const k of ["label", "name", "title", "code", "id"]) {
    const v = data[k];
    if (typeof v === "string" && v) return v;
  }
  return rec.type || id;
}

// src/annotations/AnnotationsProjection.tsx
var COLORS = ["amber", "blue", "green", "red", "grey"];
var FALLBACK = {
  amber: 14251782,
  blue: 2450411,
  green: 1483594,
  red: 14427686,
  grey: 7041664
};
var COUNT_SIZE = { width: 28, height: 20 };
var NO_LABEL = { labelText: "" };
var annotationNodeId = (id) => `${ANNOTATION_NODE_TYPE}:${id}`;
var ANNOTATION_FRAMES_LAYER = "annotation-frames";
function annotationIdOf(node) {
  if (!node || !isAnnotationElement(node) || node.type === ANNOTATION_COUNT_TYPE) return null;
  return (node.data ?? {}).annotationId ?? null;
}
var stateOf = (c) => `annotation-${c}`;
var colorOf = (c) => readCssColor(ANNOTATION_TOKEN[c]) ?? FALLBACK[c];
function fmt(v) {
  if (v === null || v === void 0 || v === "") return "\u2014";
  if (typeof v === "number") return v.toLocaleString();
  if (typeof v === "object") return JSON.stringify(v);
  return String(v);
}
var colorMap = () => Object.fromEntries(COLORS.map((c) => [c, colorOf(c)]));
function install(layer, done) {
  if (done.has(layer)) return;
  layer.setOptions({ ...annotationTemplates(colorMap()), exportSkipTypes: ANNOTATION_TYPES });
  layer.setStateConfigs(ringStyles());
  done.add(layer);
}
function ringStyles() {
  const node = {};
  const edge = {};
  for (const c of COLORS) {
    const color = colorOf(c);
    node[stateOf(c)] = { decorations: [{ kind: "ring", id: `annotation-ring-${c}`, color, width: 3, gap: 5, alpha: 1 }] };
    edge[stateOf(c)] = { strokeColor: color, strokeWidth: 4, strokeAlpha: 0.7 };
  }
  return { node, edge };
}
function AnnotationsProjection() {
  const canvas = useGraphCanvas();
  const ctx = useAnnotations();
  const mode = useAppMode(canvas) ?? "explore";
  const [themeStamp, setThemeStamp] = useState(0);
  const installed = useRef(/* @__PURE__ */ new WeakSet());
  const toFree = useRef(/* @__PURE__ */ new Set());
  const freeFrame = useRef(null);
  useEffect(
    () => () => {
      if (freeFrame.current !== null) cancelAnimationFrame(freeFrame.current);
    },
    []
  );
  useEffect(() => {
    const layer = canvas.layers.get(EXPLORER_IDS.graph);
    if (!layer) return;
    if (installed.current.has(layer)) layer.setOptions(annotationTemplates(colorMap()));
    install(layer, installed.current);
    layer.setStateConfigs(ringStyles());
  }, [canvas, themeStamp]);
  const { select: select2, openPanel } = ctx;
  useEffect(() => {
    const frames = new GroupFramesLayer({ id: ANNOTATION_FRAMES_LAYER, zIndex: -1, options: { graphLayerId: EXPLORER_IDS.graph } });
    canvas.layers.add(frames);
    const off = frames.events.on("frame:click", ({ frameId }) => {
      select2(frameId);
      openPanel({ kind: "detail", id: frameId });
    });
    return () => {
      off();
      canvas.layers.remove(ANNOTATION_FRAMES_LAYER);
    };
  }, [canvas, select2, openPanel]);
  useEffect(() => canvas.events.on("theme:change", () => setThemeStamp((s) => s + 1)), [canvas]);
  useEffect(() => {
    const layer = canvas.layers.get(EXPLORER_IDS.graph);
    if (!layer) return;
    install(layer, installed.current);
    const store = layer.store;
    const drawing = mode !== "focus";
    const density = mode === "annotate" ? "full" : ctx.view.density;
    const all = ctx.draft ? [...ctx.annotations, ctx.draft] : [...ctx.annotations];
    const shown = drawing ? all.filter((a) => a.id === DRAFT_ID || ctx.onCanvas(a) && !ctx.hidden(a)) : [];
    const nodes = /* @__PURE__ */ new Map();
    const edges = /* @__PURE__ */ new Map();
    const nodeStates = /* @__PURE__ */ new Map();
    const edgeStates = /* @__PURE__ */ new Map();
    const counts = /* @__PURE__ */ new Map();
    const frames = [];
    const heading = readCssColor("var(--color-foreground)");
    const dashed = (color) => ({
      strokeColor: colorOf(color),
      strokeWidth: 1.2,
      strokeDashArray: [4, 3],
      arrowTargetShape: "none"
    });
    const anchorOf2 = (r) => r.kind === "edge" ? store.getEdge(r.id)?.source : r.id;
    const loadedNode = (id) => !!id && store.hasNode(id) && !isAnnotationElement(store.getNode(id));
    for (const a of shown) {
      if (a.kind === "highlight") {
        const ids = new Set(a.records.filter((r) => r.kind === "node" && loadedNode(r.id)).map((r) => r.id));
        for (const id2 of ids) (nodeStates.get(id2) ?? nodeStates.set(id2, /* @__PURE__ */ new Set()).get(id2)).add(stateOf(a.color));
        for (const e of store.edges()) {
          if (ids.has(e.source) && ids.has(e.target)) (edgeStates.get(e.id) ?? edgeStates.set(e.id, /* @__PURE__ */ new Set()).get(e.id)).add(stateOf(a.color));
        }
        continue;
      }
      if (a.kind === "group") {
        const members = a.records.filter((r) => r.kind === "node" && loadedNode(r.id)).map((r) => r.id);
        if (members.length === 0) continue;
        frames.push({
          id: a.id,
          members,
          label: `${a.label || "Group"} \xB7 ${members.length < a.records.length ? `${members.length} of ${a.records.length}` : `${members.length} records`}`,
          color: colorOf(a.color),
          ...heading !== void 0 ? { labelColor: heading } : {},
          dashed: members.length < a.records.length
        });
        continue;
      }
      const rec = a.records[0];
      const anchor = rec ? anchorOf2(rec) : void 0;
      if (!loadedNode(anchor)) continue;
      if (density === "badges" && a.id !== DRAFT_ID) {
        const c = counts.get(anchor) ?? { n: 0, color: a.color };
        c.n += 1;
        counts.set(anchor, c);
        continue;
      }
      const id = annotationNodeId(a.id);
      let valueLine;
      if (a.kind === "value" && a.prop && rec) {
        const target = rec.kind === "node" ? store.getNode(rec.id) : store.getEdge(rec.id);
        const now = fmt(target?.data?.[a.prop]);
        const then = a.valueThen === void 0 ? void 0 : fmt(a.valueThen);
        valueLine = then !== void 0 && then !== now ? `${a.prop}  ${now} \xB7 was ${then}` : `${a.prop}  ${now}`;
      }
      nodes.set(id, {
        anchor,
        size: { width: ANNOTATION_CARD_WIDTH, height: valueLine ? ANNOTATION_VALUE_CARD_HEIGHT : ANNOTATION_CARD_HEIGHT },
        node: {
          id,
          type: valueLine ? ANNOTATION_VALUE_TYPE : ANNOTATION_NODE_TYPE,
          // The card prints its own text; no board label under it.
          style: NO_LABEL,
          data: {
            annotationId: a.id,
            text: a.text || (a.id === DRAFT_ID ? " " : ""),
            color: a.color,
            author: a.author.name,
            initials: a.author.initials ?? a.author.name.slice(0, 1).toUpperCase(),
            ...a.meta ? { meta: a.meta } : {},
            ...valueLine ? { valueLine } : {}
          }
        }
      });
      edges.set(`${ANNOTATION_EDGE_TYPE}:${a.id}`, {
        id: `${ANNOTATION_EDGE_TYPE}:${a.id}`,
        type: ANNOTATION_EDGE_TYPE,
        source: id,
        target: anchor,
        style: dashed(a.color)
      });
    }
    for (const [record, c] of counts) {
      const id = `${ANNOTATION_COUNT_TYPE}:${record}`;
      nodes.set(id, {
        anchor: record,
        size: COUNT_SIZE,
        node: { id, type: ANNOTATION_COUNT_TYPE, style: NO_LABEL, data: { count: String(c.n), color: c.color, recordId: record } }
      });
      edges.set(`${ANNOTATION_EDGE_TYPE}:count:${record}`, {
        id: `${ANNOTATION_EDGE_TYPE}:count:${record}`,
        type: ANNOTATION_EDGE_TYPE,
        source: id,
        target: record,
        style: dashed(c.color)
      });
    }
    const sig = (x) => JSON.stringify(x);
    const removedNodes = [];
    const removedEdges = [];
    const addedNodes = [];
    const addedEdges = [];
    const updatedNodes = [];
    const updatedEdges = [];
    for (const n of store.nodes()) if (isAnnotationElement(n) && !nodes.has(n.id)) removedNodes.push(n.id);
    for (const e of store.edges()) if (isAnnotationElement(e) && !edges.has(e.id)) removedEdges.push(e.id);
    const placed = [];
    const occupied = [];
    const settled = !canvas.store.view.getState().runtime.layout.running;
    for (const [id, want] of nodes) {
      const have = store.getNode(id);
      if (!have) {
        const at = settled && want.anchor ? placeBeside(layer, want.anchor, want.size, { ignore: id, occupied }) : null;
        addedNodes.push({ ...want.node, ...at ? { position: at, locked: true } : {} });
        if (at) {
          placed.push(id);
          occupied.push({ ...at, ...want.size });
        }
      } else if (have.type !== want.node.type || sig(have.data) !== sig(want.node.data) || sig(have.style ?? null) !== sig(want.node.style ?? null)) {
        updatedNodes.push({ id, patch: { type: want.node.type, data: want.node.data, ...want.node.style ? { style: want.node.style } : {} } });
      }
    }
    for (const [id, want] of edges) {
      const have = store.getEdge(id);
      if (!have) addedEdges.push(want);
      else if (have.target !== want.target || sig(have.style ?? null) !== sig(want.style ?? null)) {
        updatedEdges.push({ id, patch: { target: want.target, ...want.style ? { style: want.style } : {} } });
      }
    }
    if (removedNodes.length + removedEdges.length + addedNodes.length + addedEdges.length + updatedNodes.length + updatedEdges.length > 0) {
      store.internal.applyDelta({
        removed: { nodeIds: removedNodes, edgeIds: removedEdges },
        added: { nodes: addedNodes, edges: addedEdges },
        updated: { nodes: updatedNodes, edges: updatedEdges }
      });
    }
    canvas.layers.get(ANNOTATION_FRAMES_LAYER)?.setFrames(frames);
    store.internal.run(() => {
      for (const n of store.nodes()) {
        for (const s of store.nodeStatesOf(n.id)) {
          if (s.startsWith("annotation-") && !nodeStates.get(n.id)?.has(s)) store.removeNodeState(n.id, s);
        }
      }
      for (const [id, want] of nodeStates) for (const s of want) if (!store.nodeStatesOf(id).includes(s)) store.addNodeState(id, s);
      for (const e of store.edges()) {
        for (const s of store.edgeStatesOf(e.id)) {
          if (s.startsWith("annotation-") && !edgeStates.get(e.id)?.has(s)) store.removeEdgeState(e.id, s);
        }
      }
      for (const [id, want] of edgeStates) for (const s of want) if (!store.edgeStatesOf(id).includes(s)) store.addEdgeState(id, s);
    });
    for (const id of placed) toFree.current.add(id);
    if (toFree.current.size > 0 && freeFrame.current === null) {
      freeFrame.current = requestAnimationFrame(() => {
        freeFrame.current = null;
        const ids = [...toFree.current].filter((id) => store.hasNode(id));
        toFree.current.clear();
        if (ids.length > 0) store.internal.applyDelta({ locked: ids.map((id) => ({ id, locked: false })) });
      });
    }
  }, [canvas, ctx, mode, themeStamp]);
  useEffect(
    () => () => {
      const store = canvas.layers.get(EXPLORER_IDS.graph)?.store;
      if (!store) return;
      store.internal.applyDelta({
        removed: {
          nodeIds: [...store.nodes()].filter((n) => isAnnotationElement(n)).map((n) => n.id),
          edgeIds: [...store.edges()].filter((e) => isAnnotationElement(e)).map((e) => e.id)
        }
      });
    },
    [canvas]
  );
  return null;
}
function useLegendTally(canvas, layerId, specs) {
  const [rows, setRows] = useState([]);
  const frame2 = useRef(null);
  const specsRef = useRef(specs);
  specsRef.current = specs;
  useEffect(() => {
    const layer = canvas?.layers.get(layerId);
    if (!layer) return;
    const store = layer.store;
    const rebuild = () => {
      frame2.current = null;
      const hidden = layer.hiddenTypes;
      const nodes = recordsOnly(store.nodes()).filter((n) => !n.hidden);
      const edges = recordsOnly(store.edges()).filter(
        (e) => !e.hidden && !store.isNodeHidden(e.source) && !store.isNodeHidden(e.target)
      );
      setRows(
        specsRef.current.map(
          (spec) => spec.element === "node" ? tally(nodes, hidden.node, spec.groupBy, (n) => [spec.colorOf?.(n, layer), spec.kindOf?.(n, layer)]) : tally(edges, hidden.edge, spec.groupBy, (e) => [spec.colorOf?.(e, layer), spec.kindOf?.(e, layer)])
        )
      );
    };
    const schedule = () => {
      if (frame2.current === null) frame2.current = requestAnimationFrame(rebuild);
    };
    const offs = ["node:add", "node:remove", "edge:add", "edge:remove", "node:visibility", "edge:visibility"].map(
      (ev) => store.events.on(ev, schedule)
    );
    offs.push(layer.events.on("data:changed", schedule));
    schedule();
    return () => {
      for (const off of offs) off();
      if (frame2.current !== null) cancelAnimationFrame(frame2.current);
      frame2.current = null;
    };
  }, [canvas, layerId]);
  return rows;
}
function tally(items, hiddenTypes, groupBy, swatchOf) {
  const out = /* @__PURE__ */ new Map();
  for (const item of items) {
    const value = groupBy ? groupBy(item) : item.type ?? "";
    if (value === void 0) continue;
    const typeHidden = hiddenTypes.includes(item.type ?? "");
    const row = out.get(value);
    if (row) {
      row.count += 1;
      row.hidden &&= typeHidden;
    } else {
      const [color, kind] = swatchOf(item);
      out.set(value, { value, count: 1, color, kind, hidden: typeHidden });
    }
  }
  return [...out.values()].sort((a, b) => b.count - a.count);
}

// src/view-panels/element-display.ts
var asName = (v) => typeof v === "string" && v.length > 0 ? v : void 0;
var isRecord = (v) => typeof v === "object" && v !== null;
var labelOfNode = (n) => {
  const d = n.data;
  return asName(n.type) ?? (isRecord(d) ? asName(d.type) ?? asName(d.label) ?? asName(d.kind) ?? asName(d.group) ?? asName(d.category) : void 0) ?? "node";
};
var labelOfEdge = (e) => {
  const d = e.data;
  return asName(e.type) ?? (isRecord(d) ? asName(d.type) ?? asName(d.label) ?? asName(d.kind) : void 0) ?? "edge";
};
var displayNameOf = (el) => {
  const d = el.data;
  return (isRecord(d) ? asName(d.name) ?? asName(d.title) ?? asName(d.label) : void 0) ?? el.id;
};
var hexColor = (c) => `#${(c & 16777215).toString(16).padStart(6, "0")}`;
function solidColorOf(fill2) {
  if (typeof fill2 === "number") return fill2;
  const layers = Array.isArray(fill2) ? fill2 : fill2 != null ? [fill2] : [];
  for (const l of layers) if (isRecord(l) && l.kind === "solid" && typeof l.color === "number") return l.color;
  return void 0;
}
function nodeSwatchColor(style) {
  const shape = style.shape;
  const c = solidColorOf(style.bgFill) ?? (typeof shape?.fill === "number" ? shape.fill : void 0) ?? (typeof style.bgStrokeColor === "number" ? style.bgStrokeColor : void 0);
  return c === void 0 ? void 0 : hexColor(c);
}
var NO_TYPE = "unknown";
var ROWS = [
  { key: "mine", label: "By you", color: "var(--color-primary)" },
  { key: "others", label: "By others", color: "var(--color-success)" },
  { key: "assistant", label: "By the assistant", color: "var(--color-info)" },
  { key: "highlight", label: "Highlights", color: "var(--color-warning)" },
  { key: "group", label: "Groups", color: "var(--color-primary)" }
];
function LegendAnnotations({ canvas }) {
  const ctx = useAnnotationsOptional();
  const mode = useAppMode(canvas ?? void 0);
  if (!ctx) return null;
  const here = ctx.annotations.filter((a) => ctx.onCanvas(a));
  if (here.length === 0) return null;
  const count2 = (key) => here.filter((a) => key === "highlight" || key === "group" ? a.kind === key : authorGroup(a, ctx.isMine) === key).length;
  const all = !!ctx.view.hidden.all;
  return /* @__PURE__ */ jsxs(Fragment$1, { children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 pt-1", children: [
      /* @__PURE__ */ jsx(Eyebrow, { className: "flex-1", children: "Annotations" }),
      mode !== "annotate" && /* @__PURE__ */ jsx(
        SegmentedControl,
        {
          size: "xs",
          "aria-label": "How annotations draw",
          options: [
            { value: "full", label: "In full" },
            { value: "badges", label: "Badges" }
          ],
          value: ctx.view.density,
          onValueChange: (v) => ctx.setView({ ...ctx.view, density: v })
        }
      )
    ] }),
    ctx.actor.canSaveView === false && /* @__PURE__ */ jsx("p", { className: "text-muted-foreground px-1 text-xs", children: "Not saved: you can view this board only." }),
    /* @__PURE__ */ jsxs(Legend, { orientation: "column", children: [
      /* @__PURE__ */ jsx(
        LegendItem,
        {
          kind: "dot",
          color: "var(--color-warning)",
          label: "All annotations",
          count: here.length.toLocaleString(),
          pressed: !all,
          onToggle: () => ctx.toggleHide("all"),
          title: `${all ? "Show" : "Hide"} every annotation on this board`
        }
      ),
      ROWS.filter((r) => count2(r.key) > 0).map((r) => {
        const off = all || !!ctx.view.hidden[r.key];
        return /* @__PURE__ */ jsx(
          LegendItem,
          {
            kind: r.key === "group" ? "box" : r.key === "highlight" ? "ring" : "dot",
            color: r.color,
            label: r.label,
            count: count2(r.key).toLocaleString(),
            pressed: !off,
            onToggle: () => ctx.toggleHide(r.key),
            title: `${off ? "Show" : "Hide"} ${r.label.toLowerCase()}`
          },
          r.key
        );
      })
    ] }),
    /* @__PURE__ */ jsx("p", { className: "text-muted-foreground px-1 text-xs", children: "Hidden here is hidden for everyone who opens this board." })
  ] });
}
function LegendViewPanel({ canvas, layerId = "graph", colorForType, title = null, toggleTypes = true, className }) {
  const [nodes = [], edges = []] = useLegendTally(canvas, layerId, [
    { element: "node", colorOf: (n, layer) => colorForType?.(n.type ?? "", "node") ?? nodeSwatchColor(layer.resolveNodeStyle(n)) },
    { element: "edge", colorOf: (e) => colorForType?.(e.type ?? "", "edge") }
  ]);
  const rows = { nodes, edges };
  if (rows.nodes.length === 0 && rows.edges.length === 0) {
    return /* @__PURE__ */ jsx("p", { className: cn("text-muted-foreground px-1 py-4 text-center text-sm", className), children: "Nothing drawn yet." });
  }
  const toggle = (kind, r) => toggleTypes && canvas ? {
    pressed: !r.hidden,
    onToggle: () => canvas.commands.run("graph.typeVisible", { layerId, kind, type: r.value }),
    title: `${r.hidden ? "Show" : "Hide"} ${r.value}`
  } : { muted: r.hidden };
  return /* @__PURE__ */ jsxs("div", { className: cn("flex flex-col gap-1.5", className), children: [
    title && /* @__PURE__ */ jsx(Eyebrow, { children: title }),
    rows.nodes.length > 0 && /* @__PURE__ */ jsx(Eyebrow, { children: "Nodes" }),
    /* @__PURE__ */ jsx(Legend, { orientation: "column", children: rows.nodes.map((r) => /* @__PURE__ */ jsx(LegendItem, { kind: "dot", color: r.color, label: r.value, count: r.count.toLocaleString(), ...toggle("node", r) }, `n-${r.value}`)) }),
    rows.edges.length > 0 && /* @__PURE__ */ jsx(Eyebrow, { children: "Relationships" }),
    /* @__PURE__ */ jsx(Legend, { orientation: "column", children: rows.edges.map((r) => /* @__PURE__ */ jsx(LegendItem, { kind: "line", color: r.color, label: r.value, count: r.count.toLocaleString(), ...toggle("edge", r) }, `e-${r.value}`)) }),
    /* @__PURE__ */ jsx(LegendAnnotations, { canvas })
  ] });
}
var DEFAULT_SECTIONS2 = [
  { element: "node", title: "Nodes" },
  { element: "edge", title: "Edges" }
];
function shapeSwatch(style) {
  const kind = style.shape?.kind;
  return kind === "rect" || kind === "round-rect" ? "box" : "dot";
}
function CanvasLegend({
  canvas: explicit,
  layerId = "graph",
  position = "bottom-right",
  title = "Legend",
  sections = DEFAULT_SECTIONS2,
  marks = [],
  defaultCollapsed = false,
  collapsed,
  onCollapsedChange,
  className
}) {
  const fromContext = useContext(GraphCanvasContext);
  const canvas = explicit ?? fromContext;
  const [ownCollapsed, setOwnCollapsed] = useState(defaultCollapsed);
  const folded = collapsed ?? ownCollapsed;
  const setFolded = (next) => {
    if (collapsed === void 0) setOwnCollapsed(next);
    onCollapsedChange?.(next);
  };
  const specs = sections.map(
    (s) => s.element === "node" ? {
      element: "node",
      groupBy: s.groupBy,
      colorOf: (n, layer) => nodeSwatchColor(layer.resolveNodeStyle(n)),
      kindOf: (n, layer) => shapeSwatch(layer.resolveNodeStyle(n))
    } : {
      element: "edge",
      groupBy: s.groupBy,
      colorOf: (e, layer) => {
        const stroke = layer.resolveEdgeStyle(e).strokeColor;
        return typeof stroke === "number" ? hexColor(stroke) : void 0;
      }
    }
  );
  const tallies = useLegendTally(canvas, layerId, specs);
  const shown = tallies.reduce((sum, rows) => sum + rows.reduce((n, r) => n + r.count, 0), 0);
  return /* @__PURE__ */ jsx(Panel, { position, className: cn("w-64", className), children: /* @__PURE__ */ jsx(
    FloatingPanel,
    {
      title,
      collapsed: folded,
      onCollapsedChange: setFolded,
      summary: `${sections.length} sections`,
      className: "max-h-[min(60vh,32rem)]",
      "aria-label": "Canvas legend",
      children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-1.5 p-2", children: [
        shown === 0 && marks.length === 0 ? /* @__PURE__ */ jsx("p", { className: "text-muted-foreground text-sm", children: "Nothing drawn yet." }) : null,
        sections.map((section, i) => /* @__PURE__ */ jsx(CountedSection, { section, rows: tallies[i] ?? [], canvas, layerId }, section.title)),
        marks.map((m) => /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-1", children: [
          /* @__PURE__ */ jsx(Eyebrow, { children: m.title }),
          /* @__PURE__ */ jsx(Legend, { orientation: "column", children: m.entries.map((e, j) => /* @__PURE__ */ jsx(LegendItem, { kind: e.kind ?? "dot", color: e.color, label: e.label }, j)) })
        ] }, m.title))
      ] })
    }
  ) });
}
function CountedSection({
  section,
  rows,
  canvas,
  layerId
}) {
  const byValue = new Map(rows.map((r) => [r.value, r]));
  const entries = section.entries ? [...section.entries] : rows.map((r) => ({ value: r.value }));
  if (entries.length === 0) return null;
  const fallbackKind = section.kind ?? (section.element === "edge" ? "line" : "dot");
  return /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-1", children: [
    /* @__PURE__ */ jsx(Eyebrow, { children: section.title }),
    /* @__PURE__ */ jsx(Legend, { orientation: "column", children: entries.map((entry) => {
      const row = byValue.get(entry.value);
      const toggle = section.toggleTypes && canvas && row ? {
        pressed: !row.hidden,
        onToggle: () => canvas.commands.run("graph.typeVisible", { layerId, kind: section.element, type: row.value }),
        title: `${row.hidden ? "Show" : "Hide"} ${row.value}`
      } : { muted: !row || row.hidden };
      return /* @__PURE__ */ jsx(
        LegendItem,
        {
          kind: entry.kind ?? section.kind ?? row?.kind ?? fallbackKind,
          color: entry.color ?? section.colorFor?.(entry.value) ?? row?.color,
          label: entry.label ?? entry.value,
          count: (row?.count ?? 0).toLocaleString(),
          ...toggle
        },
        entry.value
      );
    }) })
  ] });
}
var StopIcon = ({ className, ...props }) => createElement(Square, { ...props, className: cn("fill-current", className) });
var DEFAULT_TOOLBAR_ICONS = {
  "zoom-in": ZoomIn,
  "zoom-out": ZoomOut,
  maximize: Maximize,
  // Fit to content frames the drawing — a frame, not the full-screen arrows.
  fit: Scan,
  expand: Expand,
  shrink: Shrink,
  crosshair: Crosshair,
  lock: Lock,
  "lock-open": LockOpen,
  play: Play,
  stop: StopIcon,
  refresh: RefreshCw,
  undo: Undo2,
  redo: Redo2,
  sun: Sun,
  moon: Moon,
  plus: Plus,
  minus: Minus,
  x: X,
  search: Search,
  settings: Settings,
  layers: Layers,
  info: Info,
  download: Download,
  image: Image,
  pointer: MousePointer2,
  spline: Spline,
  hand: Hand,
  // camera / input
  "arrow-up": ArrowUp,
  "arrow-down": ArrowDown,
  "arrow-left": ArrowLeft,
  "arrow-right": ArrowRight,
  locate: LocateFixed,
  pin: Pin,
  move: Move,
  mouse: Mouse,
  keyboard: Keyboard,
  // edit / history
  scissors: Scissors,
  copy: Copy,
  "clipboard-paste": ClipboardPaste,
  eraser: Eraser,
  trash: Trash2,
  // selection modes
  "select-box": SquareDashedMousePointer,
  lasso: Lasso,
  grid: Grid3x3,
  // edge routing (`graph.edgeType` options name these `edge-<pathType>`)
  "edge-straight": Minus,
  "edge-orth": CornerDownRight,
  "edge-bezier": Spline,
  "edge-rounded": Waypoints,
  "edge-smooth": Cable,
  // app modes
  compass: Compass,
  pencil: Pencil,
  "sticky-note": StickyNote,
  "annotation-group": BoxSelect,
  annotations: MessageSquareText,
  "scan-eye": ScanEye,
  presentation: Presentation,
  // board panels
  legend: List,
  filter: Filter,
  palette: Palette,
  history: History,
  properties: Rows3,
  changes: Diff,
  minimap: Map$1,
  // board tools
  "node-add": CirclePlus,
  connect: Spline,
  shape: SquarePen,
  arrow: ArrowUpRight,
  text: Type,
  highlight: Highlighter,
  "size-by-connections": CircleDot,
  versions: GitCommitVertical,
  // The Modeller's board chrome: a node type, two types linked, a lens, a list.
  hexagon: Hexagon,
  share: Share2,
  globe: Globe,
  list: List
};
var REFS = [{ command: APP_MODE_COMMAND }];
function AppModePicker({ canvas, icons, groupLabels }) {
  const resolved = useResolvedCanvas(canvas);
  const { states: states2, run } = useCommandStates(REFS, resolved);
  const state = states2[0];
  if (!state?.available) return null;
  const options = state.options;
  const registry = { ...DEFAULT_TOOLBAR_ICONS, ...icons };
  const current = options.find((o) => o.value === state.value);
  const Icon = current?.icon ? registry[current.icon] : void 0;
  const groups = ["work", "view"].map((g) => ({ g, list: options.filter((o) => (o.group ?? "work") === g) })).filter(({ list }) => list.length > 0);
  const heading = { work: groupLabels?.work ?? "Work", view: groupLabels?.view ?? "View" };
  return /* @__PURE__ */ jsxs(DropdownMenu, { children: [
    /* @__PURE__ */ jsx(DropdownMenuTrigger, { asChild: true, children: /* @__PURE__ */ jsxs(Button, { variant: "ghost", size: "sm", "aria-label": `Mode \xB7 ${current?.label ?? ""}`, className: "gap-1.5 px-2 font-medium", children: [
      Icon && /* @__PURE__ */ jsx(Icon, {}),
      current?.label,
      /* @__PURE__ */ jsx(ChevronDown, { className: "size-3 opacity-60" })
    ] }) }),
    /* @__PURE__ */ jsx(DropdownMenuContent, { align: "start", className: "w-64", children: /* @__PURE__ */ jsx(DropdownMenuRadioGroup, { value: state.value ?? "", onValueChange: (value) => void run(APP_MODE_COMMAND, { value }), children: groups.map(({ g, list }, i) => /* @__PURE__ */ jsxs(Fragment, { children: [
      i > 0 && /* @__PURE__ */ jsx(DropdownMenuSeparator, {}),
      /* @__PURE__ */ jsx(DropdownMenuLabel, { className: "text-muted-foreground text-xs", children: heading[g] }),
      list.map((o) => {
        const OptionIcon = o.icon ? registry[o.icon] : void 0;
        return /* @__PURE__ */ jsxs(DropdownMenuRadioItem, { value: o.value, disabled: o.disabled, className: "items-start gap-2", children: [
          OptionIcon && /* @__PURE__ */ jsx(OptionIcon, { className: "mt-0.5 size-4 shrink-0" }),
          /* @__PURE__ */ jsxs("span", { className: "flex min-w-0 flex-col", children: [
            /* @__PURE__ */ jsx("span", { className: "font-medium", children: o.label }),
            o.description && /* @__PURE__ */ jsx("span", { className: "text-muted-foreground text-xs", children: o.description })
          ] })
        ] }, o.value);
      })
    ] }, g)) }) })
  ] });
}
var HAND_TOOL = "hand";
var POINTER_SELECT_OPTIONS = [
  { value: "click", label: "Select", icon: "pointer" },
  { value: "lasso", label: "Lasso select", icon: "lasso" },
  { value: "brush", label: "Box select", icon: "select-box" }
];
var REFS2 = [{ command: "tool.active" }, { command: "select.mode" }];
function PointerTools({ canvas, options = POINTER_SELECT_OPTIONS, icons }) {
  const resolved = useResolvedCanvas(canvas);
  const { states: states2, run } = useCommandStates(REFS2, resolved);
  const size = iconButtonSize(useToolbarSize());
  const tool = String(states2[0]?.value ?? "select");
  const kind = String(states2[1]?.value ?? options[0]?.value ?? "");
  const registry = { ...DEFAULT_TOOLBAR_ICONS, ...icons };
  const current = options.find((o) => o.value === kind) ?? options[0];
  const KindIcon = current ? registry[current.icon] : void 0;
  const HandIcon = registry.hand;
  const selecting = tool === "select";
  const panning = tool === HAND_TOOL;
  const pick = (value) => {
    void run("select.mode", { value });
    void run("tool.active", { value: "select" });
  };
  return /* @__PURE__ */ jsxs(Fragment$1, { children: [
    /* @__PURE__ */ jsxs(DropdownMenu, { children: [
      /* @__PURE__ */ jsx(Tooltipped, { label: current?.label ?? "Select", children: /* @__PURE__ */ jsx(DropdownMenuTrigger, { asChild: true, children: /* @__PURE__ */ jsxs(
        Button,
        {
          variant: "ghost",
          size: "sm",
          "aria-label": `Select \xB7 ${current?.label ?? ""}`,
          "aria-pressed": selecting,
          className: cn("gap-0.5 px-1.5", selecting && ACTIVE_CLASS),
          children: [
            KindIcon && /* @__PURE__ */ jsx(KindIcon, {}),
            /* @__PURE__ */ jsx(ChevronDown, { className: "size-3 opacity-60" })
          ]
        }
      ) }) }),
      /* @__PURE__ */ jsx(DropdownMenuContent, { align: "start", children: /* @__PURE__ */ jsx(DropdownMenuRadioGroup, { value: selecting ? kind : "", onValueChange: pick, children: options.map((o) => {
        const Icon = registry[o.icon];
        return /* @__PURE__ */ jsxs(DropdownMenuRadioItem, { value: o.value, className: "gap-2", children: [
          Icon && /* @__PURE__ */ jsx(Icon, { className: "size-4 shrink-0" }),
          o.label
        ] }, o.value);
      }) }) })
    ] }),
    /* @__PURE__ */ jsx(Tooltipped, { label: "Hand (hold Space)", children: /* @__PURE__ */ jsx(
      Button,
      {
        variant: "ghost",
        size,
        "aria-label": "Hand",
        "aria-pressed": panning,
        className: cn(panning && ACTIVE_CLASS),
        onClick: () => void run("tool.active", { value: panning ? "select" : HAND_TOOL }),
        children: /* @__PURE__ */ jsx(HandIcon, {})
      }
    ) })
  ] });
}
var LADDER = [10, 25, 33, 50, 67, 75, 100, 125, 150, 200, 300, 400];
var REFS3 = [{ command: "camera.zoomTo" }, { command: "camera.fit" }];
function ZoomField({ canvas, presets = [50, 100, 200], ladder = LADDER, min = 10, max = 400, steppers = true }) {
  const resolved = useResolvedCanvas(canvas);
  const { zoom } = useZoom(resolved);
  const { states: states2, run } = useCommandStates(REFS3, resolved);
  const [draft, setDraft] = useState(null);
  const pct = Math.round(zoom * 100);
  const enabled = states2[0]?.enabled ?? false;
  const to = (percent) => void run("camera.zoomTo", { value: Math.min(max, Math.max(min, percent)) / 100 });
  const step = (dir) => {
    const next = dir > 0 ? ladder.find((v) => v > pct) : [...ladder].reverse().find((v) => v < pct);
    if (next !== void 0) to(next);
  };
  const commit = () => {
    if (draft === null) return;
    const n = Number.parseFloat(draft.replace("%", ""));
    if (Number.isFinite(n)) to(n);
    setDraft(null);
  };
  return /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-px", children: [
    steppers && /* @__PURE__ */ jsx(Tooltipped, { label: "Zoom out (\u2318\u2212)", children: /* @__PURE__ */ jsx(Button, { variant: "ghost", size: "icon-sm", "aria-label": "Zoom out", disabled: !enabled || pct <= min, onClick: () => step(-1), children: /* @__PURE__ */ jsx(ZoomOut, {}) }) }),
    /* @__PURE__ */ jsxs("div", { className: "flex items-center rounded-control focus-within:ring-1 focus-within:ring-ring hover:bg-accent", children: [
      /* @__PURE__ */ jsx(
        Input,
        {
          inputSize: "sm",
          "aria-label": "Zoom, in percent",
          value: draft ?? `${pct}%`,
          disabled: !enabled,
          onFocus: (e) => {
            setDraft(String(pct));
            const el = e.currentTarget;
            requestAnimationFrame(() => el.select());
          },
          onChange: (e) => setDraft(e.target.value),
          onBlur: commit,
          onKeyDown: (e) => {
            if (e.key === "Enter") {
              commit();
              e.currentTarget.blur();
            } else if (e.key === "Escape") {
              setDraft(null);
              e.currentTarget.blur();
            } else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
              e.preventDefault();
              setDraft(null);
              step(e.key === "ArrowUp" ? 1 : -1);
            }
          },
          className: "w-14 border-0 bg-transparent px-1.5 text-xs tabular-nums shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
        }
      ),
      /* @__PURE__ */ jsxs(DropdownMenu, { children: [
        /* @__PURE__ */ jsx(DropdownMenuTrigger, { asChild: true, children: /* @__PURE__ */ jsx(Button, { variant: "ghost", size: "icon-xs", "aria-label": "Zoom presets", disabled: !enabled, className: "hover:bg-transparent", children: /* @__PURE__ */ jsx(ChevronDown, { className: "size-3 opacity-60" }) }) }),
        /* @__PURE__ */ jsxs(DropdownMenuContent, { align: "start", side: "top", className: "w-40", children: [
          presets.map((p) => /* @__PURE__ */ jsxs(DropdownMenuItem, { onSelect: () => to(p), children: [
            p,
            "%",
            p === 100 && /* @__PURE__ */ jsx(DropdownMenuShortcut, { children: "\u23180" })
          ] }, p)),
          /* @__PURE__ */ jsx(DropdownMenuSeparator, {}),
          /* @__PURE__ */ jsxs(DropdownMenuItem, { disabled: !states2[1]?.enabled, onSelect: () => void run("camera.fit"), children: [
            "Fit to screen ",
            /* @__PURE__ */ jsx(DropdownMenuShortcut, { children: "\u21E71" })
          ] })
        ] })
      ] })
    ] }),
    steppers && /* @__PURE__ */ jsx(Tooltipped, { label: "Zoom in (\u2318+)", children: /* @__PURE__ */ jsx(Button, { variant: "ghost", size: "icon-sm", "aria-label": "Zoom in", disabled: !enabled || pct >= max, onClick: () => step(1), children: /* @__PURE__ */ jsx(ZoomIn, {}) }) })
  ] });
}
var PRESET_ICONS = {
  network: Share2,
  tree: Network,
  flow: Workflow,
  radial: Orbit,
  packed: LayoutGrid
};
function useLayoutPresetCards(canvas) {
  const { states: states2, run } = useCommandStates([{ command: "layout.preset" }, { command: "layout.presetRun" }], canvas);
  const preset2 = useLayoutPreset(canvas);
  const value = { presetId: preset2?.id ?? "", overrides: preset2?.overrides ?? {} };
  const offered = states2[0]?.options ?? [];
  const presets = DEFAULT_LAYOUT_PRESET_CARDS.flatMap((card) => {
    const option = offered.find((o) => o.value === card.id);
    if (!option) return [];
    return [{ ...card, label: option.label, ...option.disabled ? { disabledReason: option.description ?? "Unavailable" } : {} }];
  });
  return {
    value,
    presets,
    label: presets.find((p) => p.id === value.presetId)?.label ?? "Layout",
    onChange: (next) => void run("layout.preset", { value: next.presetId, overrides: next.overrides }),
    ...states2[1]?.enabled ? { onRunAgain: () => void run("layout.presetRun") } : {}
  };
}
function LayoutPresetsWidget({ canvas }) {
  const { value, presets, label, onChange, onRunAgain } = useLayoutPresetCards(canvas);
  const Icon = PRESET_ICONS[value.presetId] ?? Share2;
  return /* @__PURE__ */ jsxs(Popover, { children: [
    /* @__PURE__ */ jsx(Tooltipped, { label: `Layout \xB7 ${label}`, children: /* @__PURE__ */ jsx(PopoverTrigger, { asChild: true, children: /* @__PURE__ */ jsxs(Button, { variant: "ghost", size: "sm", "aria-label": `Layout \xB7 ${label}`, className: "gap-0.5 px-1.5", children: [
      /* @__PURE__ */ jsx(Icon, {}),
      /* @__PURE__ */ jsx(ChevronDown, { className: "size-3 opacity-70" })
    ] }) }) }),
    /* @__PURE__ */ jsx(PopoverContent, { align: "start", className: "w-auto p-0", children: /* @__PURE__ */ jsx(LayoutPresetsViewPanel, { value, presets, onChange, ...onRunAgain ? { onRunAgain } : {} }) })
  ] });
}
LayoutPresetsWidget.optionsSpec = {};
function useLayoutPreset(canvas) {
  const subscribe = useCallback((onChange) => canvas.store.view.subscribe(onChange), [canvas]);
  const read = () => canvas.store.view.getState().definition.layoutPreset;
  return useSyncExternalStore(subscribe, read, read);
}
function PlaybookPresentButton({ canvas, onPresent, minSteps = 2 }) {
  const { steps } = usePlaybook(canvas);
  if (steps.length < minSteps) return null;
  return /* @__PURE__ */ jsxs(Button, { variant: "ghost", size: "sm", onClick: onPresent, className: "gap-1 px-2", children: [
    /* @__PURE__ */ jsx(Presentation, {}),
    " Present"
  ] });
}
function PlaybookStepperWidget({ canvas }) {
  return /* @__PURE__ */ jsx(PlaybookStepper, { canvas });
}
function viewCentre(canvas) {
  const cam = canvas.camera;
  const p = cam.toWorld(cam.screenWidth / 2, cam.screenHeight / 2);
  return { x: Math.round(p.x), y: Math.round(p.y), zoom: cam.scale };
}
function ViewReadoutWidget({ canvas, options }) {
  const panOnly = options?.show === "pan";
  const [view, setView] = useState(() => viewCentre(canvas));
  useEffect(() => {
    let frame2 = null;
    const read = () => {
      if (frame2 !== null) return;
      frame2 = requestAnimationFrame(() => {
        frame2 = null;
        setView(viewCentre(canvas));
      });
    };
    const offs = [
      select(canvas.store.view, (s) => s.interaction.camera).subscribe(read),
      canvas.events.on("input:camera:pan", read),
      canvas.events.on("input:camera:zoom", read)
    ];
    read();
    return () => {
      for (const off of offs) off();
      if (frame2 !== null) cancelAnimationFrame(frame2);
    };
  }, [canvas]);
  const fmt3 = (n) => n.toLocaleString().replace("-", "\u2212");
  return /* @__PURE__ */ jsxs("span", { className: "text-sm whitespace-nowrap tabular-nums text-muted-foreground", children: [
    panOnly ? null : `Zoom ${Math.round(view.zoom * 100)}% \xB7 `,
    "Pan ",
    fmt3(view.x),
    ", ",
    fmt3(view.y)
  ] });
}
ViewReadoutWidget.optionsSpec = {
  show: {
    kind: "enum",
    label: "Show",
    default: "zoom-pan",
    description: "The pan alone when the zoom is on the board (`zoom-field`).",
    options: [
      { value: "zoom-pan", label: "Zoom and pan" },
      { value: "pan", label: "Pan" }
    ]
  }
};
function FullscreenWidget() {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const sync = () => setOn(document.fullscreenElement != null);
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);
  return /* @__PURE__ */ jsx("span", { ref, className: "contents", children: /* @__PURE__ */ jsx(
    ToolbarControls,
    {
      bare: true,
      items: [{
        type: "toggle",
        key: "fullscreen",
        icon: Expand,
        activeIcon: Shrink,
        label: "Full screen",
        activeLabel: "Leave full screen",
        active: on,
        onToggle: () => {
          if (document.fullscreenElement) void document.exitFullscreen();
          else void positionedHost(ref.current)?.requestFullscreen();
        }
      }]
    }
  ) });
}
function positionedHost(el) {
  let node = el?.parentElement ?? null;
  let passedPanel = false;
  while (node) {
    const pos = getComputedStyle(node).position;
    if (pos === "absolute") passedPanel = true;
    else if (passedPanel && pos === "relative") return node;
    node = node.parentElement;
  }
  return document.documentElement;
}
function GraphLegendWidget({ canvas, options }) {
  return /* @__PURE__ */ jsx(FloatingPanel, { title: "Legend", className: "w-60", children: /* @__PURE__ */ jsx(LegendViewPanel, { canvas, layerId: options?.layerId ?? "graph", className: "p-2" }) });
}
function HiddenChipWidget({ canvas }) {
  const { states: states2, run } = useCommandStates([{ command: "graph.hiddenCount" }], canvas);
  const count2 = states2[0]?.value;
  if (!count2) return null;
  return /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-1 text-sm whitespace-nowrap text-muted-foreground", children: [
    /* @__PURE__ */ jsx(EyeOff, { className: "size-3.5", "aria-hidden": true }),
    count2,
    " hidden \xB7",
    /* @__PURE__ */ jsx(Button, { variant: "link", size: "sm", className: "h-auto p-0", onClick: () => void run("graph.showAll"), children: "Show all" })
  ] });
}
HiddenChipWidget.optionsSpec = {};
function AppModeWidget({ canvas }) {
  return /* @__PURE__ */ jsx(AppModePicker, { canvas });
}
AppModeWidget.optionsSpec = {};
function PointerToolsWidget({ canvas }) {
  return /* @__PURE__ */ jsx(PointerTools, { canvas });
}
PointerToolsWidget.optionsSpec = {};
function ZoomFieldWidget({ canvas, options }) {
  return /* @__PURE__ */ jsx(ZoomField, { canvas, steppers: options?.steppers !== false });
}
ZoomFieldWidget.optionsSpec = {
  steppers: { kind: "boolean", label: "Steppers", description: "Draw \u2212 and + either side of the field.", default: true }
};
GraphLegendWidget.optionsSpec = {
  layerId: { kind: "string", label: "Graph layer", default: "graph" }
};
var CHROME_TOOLBAR_WIDGETS = {
  "layout-presets": LayoutPresetsWidget,
  "playbook-stepper": PlaybookStepperWidget,
  "view-readout": ViewReadoutWidget,
  fullscreen: FullscreenWidget,
  "graph-legend": GraphLegendWidget,
  "hidden-chip": HiddenChipWidget,
  "app-mode": AppModeWidget,
  "pointer-tools": PointerToolsWidget,
  "zoom-field": ZoomFieldWidget
};
function controlWidgetOptionsSpecs(widgets) {
  const out = {};
  for (const [name, widget] of Object.entries(widgets)) if (widget.optionsSpec) out[name] = widget.optionsSpec;
  return out;
}
function ZoomReadoutWidget({ canvas }) {
  const { zoom } = useZoom(canvas);
  return /* @__PURE__ */ jsxs("span", { className: "px-2 text-sm tabular-nums text-muted-foreground", children: [
    Math.round(zoom * 100),
    "%"
  ] });
}
var PAN_STEP2 = 80;
var PAN_CELLS = [
  { key: "up", slot: "col-start-2 row-start-1", icon: ArrowUp, label: "Pan up", dx: 0, dy: 1 },
  { key: "left", slot: "col-start-1 row-start-2", icon: ArrowLeft, label: "Pan left", dx: 1, dy: 0 },
  { key: "right", slot: "col-start-3 row-start-2", icon: ArrowRight, label: "Pan right", dx: -1, dy: 0 },
  { key: "down", slot: "col-start-2 row-start-3", icon: ArrowDown, label: "Pan down", dx: 0, dy: -1 }
];
function PanPadWidget({ canvas, options }) {
  const step = typeof options?.step === "number" ? options.step : PAN_STEP2;
  const { states: states2, run } = useCommandStates([{ command: "camera.pan" }, { command: "camera.reset" }], canvas);
  const panEnabled = states2[0]?.enabled ?? false;
  return /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-3 grid-rows-3 place-items-center", children: [
    PAN_CELLS.map((c) => /* @__PURE__ */ jsx("div", { className: c.slot, children: /* @__PURE__ */ jsx(
      ToolbarControls,
      {
        items: [{
          type: "button",
          key: c.key,
          icon: c.icon,
          label: c.label,
          disabled: !panEnabled,
          onClick: () => void run("camera.pan", { dx: c.dx * step, dy: c.dy * step })
        }]
      }
    ) }, c.key)),
    /* @__PURE__ */ jsx("div", { className: "col-start-2 row-start-2", children: /* @__PURE__ */ jsx(
      ToolbarControls,
      {
        items: [{
          type: "button",
          key: "reset",
          icon: LocateFixed,
          label: "Reset view",
          disabled: !states2[1]?.enabled,
          onClick: () => void run("camera.reset")
        }]
      }
    ) })
  ] });
}
PanPadWidget.optionsSpec = {
  step: { kind: "number", label: "Step (px)", description: "How far one arrow click pans.", default: PAN_STEP2 }
};
function ExportImageWidget({ canvas, options }) {
  const { icon: icon2, ...rest } = options ?? {};
  const triggerIcon = icon2 ? DEFAULT_TOOLBAR_ICONS[icon2] : void 0;
  return /* @__PURE__ */ jsx(ExportImageToolbar, { ...rest, ...triggerIcon ? { triggerIcon } : {}, canvas });
}
ExportImageWidget.optionsSpec = {
  formats: { kind: "strings", label: "Formats", description: "Offered formats, in order: png, jpg, webp, svg.", default: ["png", "jpg", "webp", "svg"] },
  filename: { kind: "string", label: "Filename", default: "canvas" },
  label: { kind: "string", label: "Label", default: "Export" },
  icon: { kind: "string", label: "Icon", description: "An icon-registry name, e.g. `image`.", default: "download" },
  triggerText: { kind: "string", label: "Trigger text" },
  align: {
    kind: "enum",
    label: "Card alignment",
    default: "end",
    options: [
      { value: "start", label: "Start" },
      { value: "center", label: "Center" },
      { value: "end", label: "End" }
    ]
  },
  openDelay: { kind: "number", label: "Open delay (ms)", default: 120 },
  closeDelay: { kind: "number", label: "Close delay (ms)", default: 200 }
};
function ExportStateWidget({ canvas, options }) {
  return /* @__PURE__ */ jsx(ExportStateToolbar, { ...options, canvas });
}
function MiniMapToggleWidget({ canvas, options }) {
  return /* @__PURE__ */ jsx(MiniMapToggleButton, { ...options, canvas });
}
function DevInfoToggleWidget({ canvas, options }) {
  return /* @__PURE__ */ jsx(DevInfoToggleButton, { ...options, canvas });
}
var TOOL_HINT_STOP = "Esc to stop";
function ToolHintWidget({ canvas, options }) {
  const { hints, stop = TOOL_HINT_STOP, refusalCommand } = options ?? {};
  const refs = refusalCommand ? [{ command: "tool.active" }, { command: refusalCommand }] : [{ command: "tool.active" }];
  const { states: states2 } = useCommandStates(refs, canvas);
  const tool = states2[0]?.value ?? null;
  const refusal = refusalCommand ? states2[1]?.value ?? null : null;
  const hint = tool !== null ? hints?.[tool] : void 0;
  const Icon = hint?.icon ? DEFAULT_TOOLBAR_ICONS[hint.icon] : void 0;
  return /* @__PURE__ */ jsx("div", { role: "status", "aria-live": "polite", "aria-atomic": "true", children: refusal ? (
    // The tint over an opaque backing, so the board does not show through.
    /* @__PURE__ */ jsx("div", { className: "pointer-events-auto rounded-md bg-background", children: /* @__PURE__ */ jsx("div", { className: "flex items-center gap-2 rounded-md border border-destructive/40 bg-destructive/10 px-3 py-1.5 text-sm", children: /* @__PURE__ */ jsx("span", { className: "text-destructive", children: refusal }) }) })
  ) : hint ? /* @__PURE__ */ jsx("div", { className: "pointer-events-auto rounded-md bg-background", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 rounded-md border border-primary/40 bg-primary/10 px-3 py-1.5 text-sm", children: [
    Icon ? /* @__PURE__ */ jsx(Icon, { size: 14, className: "shrink-0 text-primary" }) : null,
    /* @__PURE__ */ jsx("span", { className: "font-medium text-primary", children: hint.title }),
    /* @__PURE__ */ jsx("span", { className: "text-muted-foreground", children: stop ? `${hint.text} \xB7 ${stop}` : hint.text })
  ] }) }) : null });
}
ToolHintWidget.optionsSpec = {
  hints: { kind: "json", label: "Hints", description: "Tool \u2192 { title, text, icon? }: the line while that tool is in hand." },
  stop: { kind: "string", label: "Stop", description: "Said last on a tool's line.", default: TOOL_HINT_STOP },
  refusalCommand: { kind: "string", label: "Refusal command", description: "A command whose value is the refusal to say now, in the error tone." }
};
var DEFAULT_TOOLBAR_WIDGETS = {
  "zoom-readout": ZoomReadoutWidget,
  "pan-pad": PanPadWidget,
  "export-image": ExportImageWidget,
  "export-state": ExportStateWidget,
  "minimap-toggle": MiniMapToggleWidget,
  "devinfo-toggle": DevInfoToggleWidget,
  "tool-hint": ToolHintWidget,
  ...CHROME_TOOLBAR_WIDGETS
};
var BAR_H = 34;
var COLORS2 = ["amber", "blue", "green", "red", "grey"];
var COLOR_NAME = { amber: "Amber", blue: "Blue", green: "Green", red: "Red", grey: "Grey" };
var BG = {
  amber: "bg-warning",
  blue: "bg-primary",
  green: "bg-success",
  red: "bg-destructive",
  grey: "bg-muted-foreground"
};
function AnnotationsOverlay(_props) {
  const canvas = useGraphCanvas();
  const ctx = useAnnotations();
  const mode = useAppMode(canvas) ?? "explore";
  const { states: states2 } = useCommandStates([{ command: "tool.active" }], canvas);
  const tool = states2[0]?.value ?? "select";
  const host = useRef(null);
  const [, setFrame] = useState(0);
  const [drag, setDrag] = useState(null);
  const annotating = mode === "annotate";
  const selected = ctx.selectedId;
  const following = ctx.draft !== null || annotating && selected !== null;
  useEffect(() => {
    if (!following) return;
    let raf = null;
    const tick = () => {
      if (raf === null)
        raf = requestAnimationFrame(() => {
          raf = null;
          setFrame((f) => f + 1);
        });
    };
    const layer2 = canvas.layers.get(EXPLORER_IDS.graph);
    const offs = [
      canvas.events.on("input:camera:pan", tick),
      canvas.events.on("input:camera:zoom", tick),
      canvas.store.view.subscribe(tick),
      ...layer2 ? [layer2.events.on("data:changed", tick)] : []
    ];
    tick();
    return () => {
      if (raf !== null) cancelAnimationFrame(raf);
      for (const off of offs) off?.();
    };
  }, [canvas, following]);
  const layer = canvas.layers.get(EXPLORER_IDS.graph);
  const cam = canvas.camera;
  const boxOf = (id) => {
    const n = layer?.store.getNode(id);
    const p = n ? layer.store.getPosition(id) : void 0;
    if (!n || !p) return null;
    const size = resolveNodeSize(layer, n);
    const c = cam.toScreen(p.x, p.y);
    const w = size.width * cam.scale;
    const h = size.height * cam.scale;
    return { x: c.x - w / 2, y: c.y - h / 2, w, h };
  };
  const boxOfAnnotation = (a) => {
    if (a.kind === "note" || a.kind === "value") return boxOf(annotationNodeId(a.id));
    if (a.kind === "group") {
      const f = canvas.layers.get(ANNOTATION_FRAMES_LAYER)?.frameBounds(a.id);
      if (f) {
        const c = cam.toScreen(f.x, f.y);
        return { x: c.x, y: c.y, w: f.width * cam.scale, h: f.height * cam.scale };
      }
    }
    const boxes = a.records.map((r) => boxOf(r.id)).filter((b) => b !== null);
    if (!boxes.length) return null;
    const x = Math.min(...boxes.map((b) => b.x));
    const y = Math.min(...boxes.map((b) => b.y));
    return { x, y, w: Math.max(...boxes.map((b) => b.x + b.w)) - x, h: Math.max(...boxes.map((b) => b.y + b.h)) - y };
  };
  const toolOn = annotating && ctx.actor.canWrite && (tool === "annotate" || tool === "highlight" || tool === "group");
  const catcher = useRef(null);
  useEffect(() => {
    const el = catcher.current;
    const target = canvas.renderer?.canvasElement;
    if (!el || !target) return;
    const onWheel = (e) => {
      e.preventDefault();
      target.dispatchEvent(new WheelEvent("wheel", e));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [canvas, toolOn]);
  const records = () => [...layer?.store.nodes() ?? []].filter((n) => !isAnnotationElement(n) && !n.hidden);
  const hit = (x, y) => {
    let best = null;
    for (const n of records()) {
      const b = boxOf(n.id);
      if (!b) continue;
      const cx5 = b.x + b.w / 2;
      const cy = b.y + b.h / 2;
      const d = Math.hypot(cx5 - x, cy - y);
      if (d <= Math.max(b.w, b.h) / 2 + 6 && (!best || d < best.d)) best = { id: n.id, d };
    }
    if (best) return { id: best.id, kind: "node" };
    for (const e of layer?.store.edges() ?? []) {
      if (isAnnotationElement(e)) continue;
      const p = boxOf(e.source);
      const q = boxOf(e.target);
      if (p && q && segmentDistance(x, y, centre(p), centre(q)) <= 5) return { id: e.id, kind: "edge" };
    }
    return null;
  };
  const say = (text2) => canvas.showMessage(text2, 3e3);
  const local = (e) => {
    const r = host.current.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  const onDown = (e) => {
    if (e.button !== 0) return;
    const p = local(e);
    e.target.setPointerCapture?.(e.pointerId);
    setDrag({ x0: p.x, y0: p.y, x1: p.x, y1: p.y });
  };
  const onMove = (e) => {
    if (!drag) return;
    const p = local(e);
    setDrag({ ...drag, x1: p.x, y1: p.y });
  };
  const onUp = () => {
    if (!drag) return;
    const d = drag;
    setDrag(null);
    const moved = Math.abs(d.x1 - d.x0) + Math.abs(d.y1 - d.y0) > 6;
    if (!moved) {
      const t = hit(d.x0, d.y0);
      if (tool === "annotate") {
        if (!t) return say("Annotations go on data. Click a node or a relationship.");
        return ctx.begin({ kind: "note", records: recordsOf(canvas, [t.id], t.kind) });
      }
      if (tool === "highlight") {
        if (!t || t.kind !== "node") return say("Click a node, or drag over several, to highlight them.");
        return ctx.begin({ kind: "highlight", records: recordsOf(canvas, [t.id], "node") });
      }
      return say("Drag around two or more records to group them.");
    }
    const area = { x: Math.min(d.x0, d.x1), y: Math.min(d.y0, d.y1), w: Math.abs(d.x1 - d.x0), h: Math.abs(d.y1 - d.y0) };
    const inside = records().filter((n) => {
      const b = boxOf(n.id);
      if (!b) return false;
      const c = centre(b);
      return c.x >= area.x && c.x <= area.x + area.w && c.y >= area.y && c.y <= area.y + area.h;
    }).map((n) => n.id);
    if (tool === "group") {
      if (inside.length < 2) return say("A group holds two or more records. Drag around them.");
      return ctx.begin({ kind: "group", records: recordsOf(canvas, inside, "node") });
    }
    if (tool === "highlight") {
      if (!inside.length) return say("Nothing to highlight there. Click a node, or drag over several.");
      return ctx.begin({ kind: "highlight", records: recordsOf(canvas, inside, "node") });
    }
    say("Annotations go on data. Click a node or a relationship.");
  };
  const draft = ctx.draft;
  const draftBox = draft ? boxOfAnnotation(draft) : null;
  const selectedA = annotating && selected && selected !== DRAFT_ID ? ctx.annotations.find((a) => a.id === selected) : void 0;
  const selectedBox = selectedA ? boxOfAnnotation(selectedA) : null;
  return /* @__PURE__ */ jsxs("div", { ref: host, className: "pointer-events-none absolute inset-0 z-[1] overflow-hidden", "aria-label": "Annotations", children: [
    drag && /* @__PURE__ */ jsx("svg", { className: "absolute inset-0 h-full w-full", "aria-hidden": "true", children: /* @__PURE__ */ jsx(
      "rect",
      {
        x: Math.min(drag.x0, drag.x1),
        y: Math.min(drag.y0, drag.y1),
        width: Math.abs(drag.x1 - drag.x0),
        height: Math.abs(drag.y1 - drag.y0),
        fill: "color-mix(in srgb, var(--color-primary) 6%, transparent)",
        stroke: "var(--color-primary)",
        strokeDasharray: "5 4"
      }
    ) }),
    draft && draftBox && (draft.kind === "note" || draft.kind === "value") && /* @__PURE__ */ jsx("div", { className: "bg-card pointer-events-auto absolute rounded-md border p-1 shadow-md", style: { left: draftBox.x, top: draftBox.y, width: Math.max(220, draftBox.w) }, children: /* @__PURE__ */ jsx(DraftEditor, { kind: draft.kind }) }),
    draft && draftBox && draft.kind === "group" && /* @__PURE__ */ jsx("div", { className: "bg-card pointer-events-auto absolute rounded-md border p-1 shadow-md", style: { left: draftBox.x, top: Math.max(4, draftBox.y - 44), width: 220 }, children: /* @__PURE__ */ jsx(GroupNameField, {}) }),
    selectedA && selectedBox && /* @__PURE__ */ jsx(
      FormatBar,
      {
        a: selectedA,
        x: selectedBox.x,
        y: Math.max(4, selectedBox.y - BAR_H - 6),
        onColor: (c) => ctx.update(selectedA.id, { color: c }),
        onDelete: () => ctx.remove(selectedA.id)
      }
    ),
    toolOn && /* @__PURE__ */ jsx(
      "div",
      {
        ref: catcher,
        className: "pointer-events-auto absolute inset-0 cursor-crosshair",
        onPointerDown: onDown,
        onPointerMove: onMove,
        onPointerUp: onUp,
        onPointerCancel: () => setDrag(null)
      }
    )
  ] });
}
function DraftEditor({ kind }) {
  const ctx = useAnnotations();
  const [text2, setText] = useState(ctx.draft?.text ?? "");
  const done = () => ctx.commit(text2);
  const key = (e) => {
    if (e.key === "Escape") ctx.cancel();
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) done();
  };
  const prompt = kind === "value" ? "What does this value say?" : "What does the data say here?";
  return /* @__PURE__ */ jsx(Textarea, { "aria-label": prompt, placeholder: prompt, rows: 3, autoFocus: true, value: text2, onChange: (e) => setText(e.target.value), onBlur: done, onKeyDown: key });
}
function GroupNameField() {
  const ctx = useAnnotations();
  const [label, setLabel] = useState(ctx.draft?.label ?? "");
  return /* @__PURE__ */ jsx(
    Input,
    {
      "aria-label": "Name the group",
      placeholder: "Name the group",
      autoFocus: true,
      value: label,
      onChange: (e) => setLabel(e.target.value),
      onBlur: () => ctx.commit("", label),
      onKeyDown: (e) => {
        if (e.key === "Enter") ctx.commit("", label);
        if (e.key === "Escape") ctx.cancel();
      }
    }
  );
}
function FormatBar({ a, x, y, onColor, onDelete }) {
  return /* @__PURE__ */ jsxs("div", { role: "toolbar", "aria-label": `Annotation by ${a.author.name}`, className: "bg-card pointer-events-auto absolute flex items-center gap-0.5 rounded-md border p-0.5 shadow-md", style: { left: x, top: y }, children: [
    a.canEdit && COLORS2.map((c) => /* @__PURE__ */ jsx(Button, { size: "xs", variant: "ghost", "aria-label": COLOR_NAME[c], title: COLOR_NAME[c], "aria-pressed": a.color === c, onClick: () => onColor(c), children: /* @__PURE__ */ jsx("span", { className: cn("size-3 rounded-full", BG[c], a.color === c && "ring-foreground ring-2 ring-offset-1") }) }, c)),
    a.canDelete ? /* @__PURE__ */ jsx(Button, { size: "xs", variant: "ghost", "aria-label": "Delete", title: "Delete", className: "text-destructive", onClick: onDelete, children: /* @__PURE__ */ jsx(Trash2, { "aria-hidden": "true" }) }) : /* @__PURE__ */ jsx("span", { className: "text-muted-foreground px-1.5 text-xs whitespace-nowrap", children: a.whyNot ?? `Only ${a.author.name} can delete it` })
  ] });
}
function centre(b) {
  return { x: b.x + b.w / 2, y: b.y + b.h / 2 };
}
function segmentDistance(x, y, p, q) {
  const dx = q.x - p.x;
  const dy = q.y - p.y;
  const L = dx * dx + dy * dy || 1;
  const t = Math.max(0, Math.min(1, ((x - p.x) * dx + (y - p.y) * dy) / L));
  return Math.hypot(x - (p.x + t * dx), y - (p.y + t * dy));
}
function fmt2(v) {
  if (v === null || v === void 0 || v === "") return "\u2014";
  if (typeof v === "number") return v.toLocaleString();
  if (typeof v === "object") return JSON.stringify(v);
  return String(v);
}
function AnnotationsViewPanel({ canvas, className }) {
  const ctx = useAnnotations();
  const view = ctx.panel;
  return /* @__PURE__ */ jsxs("div", { className: cn("flex flex-col gap-1", className), children: [
    ctx.error && /* @__PURE__ */ jsx("p", { className: "text-destructive px-1 text-xs", children: ctx.error }),
    view.kind === "list" && /* @__PURE__ */ jsx(ListView, {}),
    view.kind === "record" && canvas && /* @__PURE__ */ jsx(RecordView, { canvas, recordId: view.recordId }),
    view.kind === "detail" && canvas && /* @__PURE__ */ jsx(DetailView, { canvas, id: view.id })
  ] });
}
function rowProps(a) {
  return {
    kind: a.kind,
    color: a.color,
    text: a.kind === "group" ? a.label || "Group" : a.text || (a.kind === "highlight" ? a.records.map((r) => r.label || r.id).join(" \xB7 ") : ""),
    where: whereOf(a),
    author: { name: a.author.name, kind: a.author.kind, ...a.author.initials ? { initials: a.author.initials } : {}, ...a.author.tone ? { tone: a.author.tone } : {} },
    ...a.meta ? { meta: a.meta } : {},
    ...a.sessionTag ? { sessionTag: a.sessionTag } : {}
  };
}
function ListView() {
  const ctx = useAnnotations();
  const [filter, setFilter] = useState("all");
  const list = ctx.annotations.filter((a) => a.id !== DRAFT_ID && (filter === "all" || authorGroup(a, ctx.isMine) === filter));
  const here = list.filter((a) => ctx.onCanvas(a));
  const elsewhere = list.filter((a) => !ctx.onCanvas(a));
  const hiddenHere = ctx.annotations.filter((a) => ctx.onCanvas(a) && ctx.hidden(a)).length;
  const counts = (f) => ctx.annotations.filter((a) => f === "all" || authorGroup(a, ctx.isMine) === f).length;
  const filters = [
    { value: "all", label: `All ${counts("all")}` },
    { value: "mine", label: `You ${counts("mine")}` },
    { value: "others", label: `Others ${counts("others")}` },
    ...counts("assistant") ? [{ value: "assistant", label: `Assistant ${counts("assistant")}` }] : []
  ];
  if (ctx.annotations.length === 0) {
    return /* @__PURE__ */ jsx(
      EmptyState,
      {
        icon: /* @__PURE__ */ jsx(StickyNote, { className: "size-5", "aria-hidden": "true" }),
        title: "Nothing annotated on this graph yet",
        description: ctx.actor.canWrite ? "Pick Annotate in the mode picker, then click a node or relationship to say what the data says." : ctx.actor.whyNot ?? "You can view annotations here when someone adds them."
      }
    );
  }
  return /* @__PURE__ */ jsxs(Fragment$1, { children: [
    hiddenHere > 0 && /* @__PURE__ */ jsxs("div", { className: "bg-accent flex items-center gap-2 rounded-md px-2 py-1.5 text-xs", children: [
      /* @__PURE__ */ jsx(EyeOff, { className: "size-3.5", "aria-hidden": "true" }),
      /* @__PURE__ */ jsx("span", { className: "flex-1", children: ctx.view.hidden.all ? `All ${here.length} hidden on this board, for everyone who opens it` : `${hiddenHere} hidden on this board` }),
      /* @__PURE__ */ jsx(Button, { size: "xs", variant: "ghost", onClick: ctx.showAll, children: "Show" })
    ] }),
    /* @__PURE__ */ jsx(SegmentedControl, { size: "xs", options: filters, value: filter, onValueChange: (v) => setFilter(v) }),
    /* @__PURE__ */ jsxs(Eyebrow, { children: [
      "On this board \xB7 ",
      here.length
    ] }),
    here.length === 0 && /* @__PURE__ */ jsxs("p", { className: "text-muted-foreground px-1 text-xs", children: [
      "None from ",
      filter === "mine" ? "you" : filter === "all" ? "anyone" : filter,
      " on what this board has loaded."
    ] }),
    here.map((a) => {
      const off = ctx.hidden(a);
      return /* @__PURE__ */ jsx(
        AnnotationRow,
        {
          ...rowProps(a),
          selected: ctx.selectedId === a.id,
          dimmed: off,
          onSelect: () => {
            ctx.select(a.id);
            ctx.openPanel({ kind: "detail", id: a.id });
          },
          trailing: /* @__PURE__ */ jsx(Button, { size: "xs", variant: "ghost", "aria-label": off ? "Show on this board" : "Hide on this board", title: off ? "Show on this board" : "Hide on this board", onClick: () => ctx.toggleHideId(a.id), children: off ? /* @__PURE__ */ jsx(EyeOff, { "aria-hidden": "true" }) : /* @__PURE__ */ jsx(Eye, { "aria-hidden": "true" }) })
        },
        a.id
      );
    }),
    elsewhere.length > 0 && /* @__PURE__ */ jsxs(Eyebrow, { children: [
      "Elsewhere in this graph \xB7 ",
      elsewhere.length
    ] }),
    elsewhere.map((a) => /* @__PURE__ */ jsx(
      AnnotationRow,
      {
        ...rowProps(a),
        dimmed: true,
        selected: ctx.selectedId === a.id,
        onSelect: () => ctx.openPanel({ kind: "detail", id: a.id }),
        ...ctx.canLoad ? {
          trailing: /* @__PURE__ */ jsx(Button, { size: "xs", variant: "outline", onClick: () => ctx.load(a.records.map((r) => r.id)), children: "Load" })
        } : {}
      },
      a.id
    )),
    /* @__PURE__ */ jsx("p", { className: "text-muted-foreground px-1 pt-2 text-xs", children: "Annotations belong to the graph. Any board that loads their records shows them." })
  ] });
}
function Back() {
  const ctx = useAnnotations();
  return /* @__PURE__ */ jsxs(Button, { size: "xs", variant: "ghost", className: "self-start", onClick: () => ctx.openPanel({ kind: "list" }), children: [
    /* @__PURE__ */ jsx(ChevronLeft, { "aria-hidden": "true" }),
    "All annotations"
  ] });
}
function RecordView({ canvas, recordId }) {
  const ctx = useAnnotations();
  const mode = useAppMode(canvas);
  const layer = canvas.layers.get(EXPLORER_IDS.graph);
  const n = layer?.store.getNode(recordId);
  const e = n ? void 0 : layer?.store.getEdge(recordId);
  const kind = n ? "node" : "edge";
  const rec = n ?? e;
  const name = labelOf(layer, recordId, kind);
  const props = Object.entries(rec?.data ?? {}).filter(([, v]) => v === null || typeof v !== "object");
  const can = mode === "annotate" && ctx.actor.canWrite;
  const on = ctx.annotations.filter((a) => a.records.some((r) => r.id === recordId));
  const count2 = (k) => on.filter((a) => a.kind === "value" && a.prop === k).length;
  const records = recordsOf(canvas, [recordId], kind);
  return /* @__PURE__ */ jsxs(Fragment$1, { children: [
    /* @__PURE__ */ jsx(Back, {}),
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 px-1", children: [
      /* @__PURE__ */ jsx("span", { className: "font-semibold", children: name }),
      /* @__PURE__ */ jsx("span", { className: "text-muted-foreground font-mono text-xs", children: rec?.type ?? kind })
    ] }),
    !rec && /* @__PURE__ */ jsx("p", { className: "text-muted-foreground px-1 text-xs", children: "This record is not on the board." }),
    can && rec && /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap gap-1.5 px-1", children: [
      /* @__PURE__ */ jsxs(Button, { size: "xs", variant: "secondary", onClick: () => ctx.begin({ kind: "note", records }), children: [
        /* @__PURE__ */ jsx(StickyNote, { "aria-hidden": "true" }),
        "Annotate ",
        name
      ] }),
      kind === "node" && /* @__PURE__ */ jsxs(Button, { size: "xs", variant: "secondary", onClick: () => ctx.begin({ kind: "highlight", records }), children: [
        /* @__PURE__ */ jsx(Highlighter, { "aria-hidden": "true" }),
        "Highlight"
      ] })
    ] }),
    props.length > 0 && /* @__PURE__ */ jsxs(Fragment$1, { children: [
      /* @__PURE__ */ jsx(Eyebrow, { children: "Properties" }),
      /* @__PURE__ */ jsx(PropertyList, { children: props.map(([k, v]) => /* @__PURE__ */ jsx(PropertyRow, { label: k, mono: true, children: /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsx("span", { className: "min-w-0 flex-1 truncate", children: fmt2(v) }),
        count2(k) > 0 && /* @__PURE__ */ jsx("span", { className: "text-muted-foreground text-xs", children: count2(k) }),
        can && /* @__PURE__ */ jsx(Button, { size: "xs", variant: "ghost", "aria-label": `Annotate ${k}`, title: "Annotate this value", onClick: () => ctx.begin({ kind: "value", records, prop: k, valueThen: v }), children: /* @__PURE__ */ jsx(MessageSquareText, { "aria-hidden": "true" }) })
      ] }) }, k)) })
    ] }),
    /* @__PURE__ */ jsxs(Eyebrow, { children: [
      "On ",
      name,
      " \xB7 ",
      on.length
    ] }),
    on.length === 0 && /* @__PURE__ */ jsx("p", { className: "text-muted-foreground px-1 text-xs", children: can ? "Nothing on it yet. Annotate a value above, or the whole record." : "Nothing on it yet." }),
    on.map((a) => /* @__PURE__ */ jsx(AnnotationRow, { ...rowProps(a), selected: ctx.selectedId === a.id, onSelect: () => ctx.openPanel({ kind: "detail", id: a.id }) }, a.id))
  ] });
}
function DetailView({ canvas, id }) {
  const ctx = useAnnotations();
  const mode = useAppMode(canvas);
  const a = ctx.annotations.find((x) => x.id === id);
  const [text2, setText] = useState(a?.text ?? "");
  useEffect(() => setText(a?.text ?? ""), [a?.text]);
  if (!a) {
    return /* @__PURE__ */ jsxs(Fragment$1, { children: [
      /* @__PURE__ */ jsx(Back, {}),
      /* @__PURE__ */ jsx("p", { className: "text-muted-foreground px-1 text-xs", children: "This annotation is gone." })
    ] });
  }
  const layer = canvas.layers.get(EXPLORER_IDS.graph);
  const editable = mode === "annotate" && a.canEdit && a.kind !== "highlight";
  const r0 = a.records[0];
  const rec = r0 ? r0.kind === "node" ? layer?.store.getNode(r0.id) : layer?.store.getEdge(r0.id) : void 0;
  const now = a.kind === "value" && a.prop && rec ? fmt2(rec.data?.[a.prop]) : null;
  const then = a.valueThen === void 0 ? null : fmt2(a.valueThen);
  const onCanvas = ctx.onCanvas(a);
  const names = a.records.map((r) => r.label || r.id);
  return /* @__PURE__ */ jsxs(Fragment$1, { children: [
    /* @__PURE__ */ jsx(Back, {}),
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 px-1", children: [
      /* @__PURE__ */ jsx(AuthorMark, { kind: a.author.kind, name: a.author.name, ...a.author.initials ? { initials: a.author.initials } : {}, ...a.author.tone ? { tone: a.author.tone } : {} }),
      /* @__PURE__ */ jsx("span", { className: "font-semibold", children: a.kind === "group" ? "Group" : a.kind === "highlight" ? "Highlight" : "Annotation" }),
      /* @__PURE__ */ jsxs("span", { className: "text-muted-foreground text-xs", children: [
        a.author.name,
        a.meta ? ` \xB7 ${a.meta}` : ""
      ] })
    ] }),
    editable ? /* @__PURE__ */ jsx(
      Textarea,
      {
        "aria-label": a.kind === "group" ? "Group name" : "Annotation text",
        rows: 3,
        value: a.kind === "group" ? a.label ?? "" : text2,
        onChange: (e) => a.kind === "group" ? ctx.update(a.id, { label: e.target.value }) : setText(e.target.value),
        onBlur: () => a.kind !== "group" && text2.trim() && text2 !== a.text && ctx.update(a.id, { text: text2.trim() })
      }
    ) : /* @__PURE__ */ jsx("p", { className: "px-1", children: a.kind === "group" ? a.label || "Group" : a.text }),
    /* @__PURE__ */ jsxs(PropertyList, { children: [
      /* @__PURE__ */ jsx(PropertyRow, { label: "On", mono: true, children: a.kind === "value" ? `${names[0]} \xB7 ${a.prop}` : names.slice(0, 6).join(" \xB7 ") + (names.length > 6 ? ` +${names.length - 6}` : "") }),
      a.kind === "value" && /* @__PURE__ */ jsxs(PropertyRow, { label: "Value", mono: true, children: [
        onCanvas ? now : `${then} when noted`,
        onCanvas && then !== null && then !== now && /* @__PURE__ */ jsxs("span", { className: "text-warning block text-xs", children: [
          "Was ",
          then,
          " when noted. The annotation keeps what it said."
        ] })
      ] }),
      /* @__PURE__ */ jsx(PropertyRow, { label: "From", children: a.author.kind === "assistant" ? `The assistant${a.meta ? ` \xB7 ${a.meta}` : ""}` : `Written by ${a.author.name}${a.meta ? `, ${a.meta}` : ""}` }),
      /* @__PURE__ */ jsx(PropertyRow, { label: "Seen in", children: a.sessionTag ? `Only the session \u201C${a.sessionTag}\u201D` : `The graph: every board and session that loads ${names.length > 2 ? "its records" : names.join(" or ")}` })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5 border-t pt-2", children: [
      onCanvas && /* @__PURE__ */ jsx(
        Button,
        {
          size: "xs",
          variant: "secondary",
          onClick: () => {
            ctx.select(a.id);
            if (ctx.hidden(a)) ctx.showAll();
            frame(canvas, layer, a.records.map((r) => r.id));
          },
          children: "Show on the board"
        }
      ),
      !onCanvas && ctx.canLoad && /* @__PURE__ */ jsx(Button, { size: "xs", variant: "secondary", onClick: () => ctx.load(a.records.map((r) => r.id)), children: "Load its records" }),
      /* @__PURE__ */ jsx("span", { className: "flex-1" }),
      a.canDelete && /* @__PURE__ */ jsxs(Button, { size: "xs", variant: "ghost", className: "text-destructive", onClick: () => ctx.remove(a.id), children: [
        /* @__PURE__ */ jsx(Trash2, { "aria-hidden": "true" }),
        "Delete"
      ] })
    ] }),
    !a.canDelete && /* @__PURE__ */ jsx("p", { className: "text-muted-foreground px-1 text-xs", children: a.whyNot ?? `Only ${a.author.name} can delete it` })
  ] });
}
function frame(canvas, layer, ids) {
  const pts = [];
  for (const id of ids) {
    const e = layer?.store.getEdge(id);
    for (const n of e ? [e.source, e.target] : [id]) {
      const p = layer?.store.getNode(n) ? layer.store.getPosition(n) : void 0;
      if (p) pts.push(p);
    }
  }
  if (!pts.length) return;
  const xs = pts.map((p) => p.x);
  const ys = pts.map((p) => p.y);
  const x = Math.min(...xs);
  const y = Math.min(...ys);
  canvas.camera.fitContent({ x, y, width: Math.max(...xs) - x || 1, height: Math.max(...ys) - y || 1 }, 160);
}
var UNSAVED_SAVE_COMMAND = "unsaved.save";
function ChangesViewPanel({
  canvas,
  trackerId = "unsaved-changes",
  layerId = "graph",
  saveTarget,
  saveDisabledReason,
  onSave,
  onDiscard,
  onRevert,
  className
}) {
  const { summary, tracker, discard } = useUnsavedChanges(trackerId, canvas);
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(null);
  const [savedNow, setSavedNow] = useState(false);
  const [picked, setPicked] = useState(null);
  const layer = canvas.layers.get(layerId);
  const { states: states2 } = useCommandStates([{ command: UNSAVED_SAVE_COMMAND }], canvas);
  if (!tracker || !layer) {
    return /* @__PURE__ */ jsx(EmptyState, { title: "Changes are not tracked here", description: "This board keeps no record of what is unsaved." });
  }
  if (summary.count === 0) {
    return /* @__PURE__ */ jsx(
      EmptyState,
      {
        icon: /* @__PURE__ */ jsx(CircleCheck, { className: "text-success" }),
        title: "Everything is saved",
        description: savedNow ? "Saved just now." : "Nothing has changed since the last save."
      }
    );
  }
  const groups = rowsOf(summary, layer, tracker);
  const untyped = groups.flatMap(([, rows]) => rows).filter((r) => r.untyped).length;
  const canSave = !saveDisabledReason && untyped === 0 && (onSave ? true : !!states2[0]?.enabled);
  const save = async () => {
    if (!canSave) return;
    setSaving(true);
    setFailed(null);
    try {
      if (onSave) {
        await onSave(tracker.changes());
        tracker.markSaved();
      } else {
        await canvas.commands.runAsync(UNSAVED_SAVE_COMMAND);
      }
      setSavedNow(true);
      setPicked(null);
    } catch (err) {
      setFailed(err instanceof Error && err.message ? err.message : "The graph didn\u2019t answer.");
    } finally {
      setSaving(false);
    }
  };
  const focus = (row) => {
    setPicked(row.key);
    if (row.kind === "node") layer.focusNode(row.id, { zoom: 1.5 });
    else layer.focusEdges([row.id]);
  };
  const foot = saveDisabledReason ? null : untyped > 0 ? `Give ${untyped === 1 ? "the new element" : `all ${untyped} new elements`} a type to save.` : saveTarget;
  return /* @__PURE__ */ jsxs("div", { className: cn("flex min-h-0 flex-col", className), children: [
    /* @__PURE__ */ jsxs("div", { className: "flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto p-1.5", children: [
      failed !== null && /* @__PURE__ */ jsxs(Alert, { tone: "destructive", role: "alert", children: [
        /* @__PURE__ */ jsx(CircleAlert, {}),
        /* @__PURE__ */ jsx(AlertTitle, { children: "Couldn\u2019t save" }),
        /* @__PURE__ */ jsxs(AlertDescription, { children: [
          failed,
          " Nothing was saved; your ",
          summary.count,
          " changes are kept.",
          /* @__PURE__ */ jsx(Button, { variant: "outline", size: "sm", disabled: saving, onClick: () => void save(), children: "Try again" })
        ] })
      ] }),
      saveDisabledReason && /* @__PURE__ */ jsxs(Alert, { children: [
        /* @__PURE__ */ jsx(Lock, {}),
        /* @__PURE__ */ jsx(AlertTitle, { children: "You can change this board, not the graph" }),
        /* @__PURE__ */ jsx(AlertDescription, { children: saveDisabledReason })
      ] }),
      groups.map(([title, rows]) => /* @__PURE__ */ jsxs("section", { className: "flex flex-col gap-0.5", children: [
        /* @__PURE__ */ jsxs(Eyebrow, { children: [
          title,
          " ",
          rows.length
        ] }),
        /* @__PURE__ */ jsx(DiffList, { children: rows.map((row) => /* @__PURE__ */ jsxs(
          DiffRow,
          {
            op: row.op,
            marker: "chip",
            ...row.type ? { kind: row.type } : {},
            description: describe(row),
            selected: picked === row.key,
            ...row.op === "remove" ? {} : { onActivate: () => focus(row), activateTitle: "Show it on the board" },
            actions: saving ? void 0 : /* @__PURE__ */ jsx(
              Button,
              {
                variant: "ghost",
                size: "icon-sm",
                "aria-label": `Revert ${row.name}`,
                title: "Revert this change",
                onClick: () => {
                  if (picked === row.key) setPicked(null);
                  if (onRevert) onRevert(row.kind, row.id);
                  else tracker.revert(row.kind, row.id);
                },
                children: /* @__PURE__ */ jsx(RotateCcw, {})
              }
            ),
            className: cn(saving && "opacity-60"),
            children: [
              /* @__PURE__ */ jsx(
                "span",
                {
                  "aria-hidden": "true",
                  className: cn("size-2 shrink-0", row.kind === "node" ? "rounded-full" : "rounded-[2px]", !row.swatch && "bg-muted-foreground"),
                  style: row.swatch ? { background: row.swatch } : void 0
                }
              ),
              /* @__PURE__ */ jsx("span", { className: cn("truncate", row.op === "remove" && "line-through"), children: row.name })
            ]
          },
          row.key
        )) })
      ] }, title))
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "border-border flex shrink-0 flex-col gap-2 border-t p-2.5", children: [
      foot && /* @__PURE__ */ jsx("span", { className: cn("text-xs", untyped > 0 ? "text-warning" : "text-muted-foreground"), children: foot }),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-end gap-1.5", children: [
        /* @__PURE__ */ jsx(
          Button,
          {
            variant: "ghost",
            size: "sm",
            disabled: saving,
            onClick: () => {
              setPicked(null);
              setFailed(null);
              setSavedNow(false);
              if (onDiscard) onDiscard();
              else discard();
            },
            children: "Discard all"
          }
        ),
        /* @__PURE__ */ jsxs(Button, { size: "sm", disabled: saving || !canSave, onClick: () => void save(), children: [
          saving && /* @__PURE__ */ jsx(Spinner, {}),
          saving ? "Saving\u2026" : failed !== null ? "Try again" : `Save ${summary.count} ${summary.count === 1 ? "change" : "changes"}`
        ] })
      ] })
    ] })
  ] });
}
function describe(row) {
  if (row.diff) {
    return /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1 font-mono", children: [
      /* @__PURE__ */ jsx("span", { children: row.diff.field }),
      /* @__PURE__ */ jsx("span", { className: "line-through", children: row.diff.from }),
      /* @__PURE__ */ jsx("span", { children: "\u2192" }),
      /* @__PURE__ */ jsx("span", { className: "text-foreground font-semibold", children: row.diff.to })
    ] });
  }
  if (row.untyped) return /* @__PURE__ */ jsx("span", { className: "text-warning", children: "Needs a type" });
  return row.note;
}
function ChangesCount({ canvas, trackerId = "unsaved-changes" }) {
  const { count: count2 } = useUnsavedChanges(trackerId, canvas);
  return count2 ? /* @__PURE__ */ jsxs("span", { className: "text-warning", children: [
    count2,
    " unsaved"
  ] }) : null;
}
function rowsOf(s, layer, tracker) {
  const store = layer.store;
  const nodeName = (id) => {
    const n = store.getNode(id) ?? s.nodes.deleted.find((d) => d.id === id);
    return n ? displayNameOf(n) : id;
  };
  const nodeRow = (n, op) => {
    const swatch = op === "remove" ? void 0 : nodeSwatchColor(layer.resolveNodeStyle(n));
    return { key: "n:" + n.id, kind: "node", id: n.id, op, name: displayNameOf(n), type: labelOfNode(n), ...swatch ? { swatch } : {} };
  };
  const edgeRow = (e, op) => ({
    key: "e:" + e.id,
    kind: "edge",
    id: e.id,
    op,
    name: `${nodeName(e.source)} \u2192 ${nodeName(e.target)}`,
    type: labelOfEdge(e)
  });
  const withDiff = (row, current) => {
    const diff = firstDiff(tracker.before(row.kind, row.id), current);
    return diff ? { ...row, diff } : row;
  };
  const nodes = (ids) => ids.flatMap((id) => store.getNode(id) ? [store.getNode(id)] : []);
  const edges = (ids) => ids.flatMap((id) => store.getEdge(id) ? [store.getEdge(id)] : []);
  const deletedNodes = new Set(s.nodes.deleted.map((n) => n.id));
  const deletedEdges = s.edges.deleted;
  const isNew = (row, type) => typeof type === "string" && type.trim() !== "" && type !== NO_TYPE ? { ...row, note: `New ${row.type}` } : { ...row, type: "", untyped: true };
  const plural2 = (n, one) => `${n} ${one}${n === 1 ? "" : "s"}`;
  const added = [
    ...nodes(s.nodes.new).map((n) => isNew(nodeRow(n, "add"), n.type)),
    ...edges(s.edges.new).map((e) => isNew(edgeRow(e, "add"), e.type))
  ];
  const edited = [
    ...nodes(s.nodes.edited).map((n) => withDiff(nodeRow(n, "change"), n)),
    ...edges(s.edges.edited).map((e) => withDiff(edgeRow(e, "change"), e))
  ];
  const deleted = [
    ...s.nodes.deleted.map((n) => {
      const along = deletedEdges.filter((e) => e.source === n.id || e.target === n.id).length;
      const row = nodeRow(n, "remove");
      return along ? { ...row, note: `Deleted with ${plural2(along, "relationship")}` } : row;
    }),
    ...deletedEdges.map((e) => {
      const gone = [e.source, e.target].find((id) => deletedNodes.has(id));
      const row = edgeRow(e, "remove");
      return gone ? { ...row, note: `Deleted with ${nodeName(gone)}` } : row;
    })
  ];
  return [["Added", added], ["Edited", edited], ["Deleted", deleted]].filter(([, rows]) => rows.length > 0);
}
function firstDiff(before, current) {
  if (!before || !current) return void 0;
  for (const [field, was] of Object.entries(before)) {
    const now = current[field];
    if (field === "data" && (isRecord(was) || isRecord(now))) {
      const a = isRecord(was) ? was : {};
      const b = isRecord(now) ? now : {};
      for (const k of /* @__PURE__ */ new Set([...Object.keys(a), ...Object.keys(b)])) {
        if (text(a[k]) !== text(b[k])) return { field: k, from: text(a[k]), to: text(b[k]) };
      }
      continue;
    }
    if (field === "style" && isRecord(was) && isRecord(now) && text(was.labelText) !== text(now.labelText)) {
      return { field: "label", from: text(was.labelText), to: text(now.labelText) };
    }
    if (text(was) !== text(now)) return { field, from: text(was), to: text(now) };
  }
  return void 0;
}
function text(v) {
  if (v === void 0 || v === null || v === "") return "\u2014";
  return typeof v === "string" ? v : JSON.stringify(v);
}
var OP = { add: "add", remove: "remove", change: "change" };
function ChangeStepsViewPanel({
  steps,
  heading,
  onRevert,
  footer,
  emptyTitle = "Nothing changed yet",
  emptyDescription,
  className
}) {
  return /* @__PURE__ */ jsxs("div", { className: cn("flex flex-col gap-2", className), children: [
    heading != null && /* @__PURE__ */ jsx(Eyebrow, { children: heading }),
    steps.length === 0 ? /* @__PURE__ */ jsx(EmptyState, { title: emptyTitle, ...emptyDescription ? { description: emptyDescription } : {} }) : /* @__PURE__ */ jsx(DiffList, { "aria-label": "Steps", children: steps.map((step) => {
      const time = step.at !== void 0 ? clockTime(step.at) : null;
      const revertible = !!onRevert && !step.takenBack && step.canRevert !== false;
      return /* @__PURE__ */ jsx(
        DiffRow,
        {
          op: OP[step.kind ?? "change"],
          description: step.takenBack ? time ? `${time} \xB7 taken back` : "taken back" : time ?? void 0,
          className: cn(step.takenBack && "text-muted-foreground line-through"),
          actions: revertible ? /* @__PURE__ */ jsx(
            Button,
            {
              variant: "ghost",
              size: "icon-sm",
              "aria-label": `Revert ${step.title}`,
              title: "Take this step back on its own",
              onClick: () => onRevert(step.id),
              children: /* @__PURE__ */ jsx(RotateCcw, {})
            }
          ) : void 0,
          children: step.title
        },
        step.id
      );
    }) }),
    footer != null && /* @__PURE__ */ jsx("div", { className: "flex gap-1.5", children: footer })
  ] });
}
function clockTime(at) {
  return new Date(at).toLocaleTimeString(void 0, { hour: "2-digit", minute: "2-digit" });
}
function BoardChangesViewPanel({ canvas, limit = 100, className }) {
  const [steps, setSteps] = useState(() => canvas ? boardSteps(canvas.history, { limit }) : []);
  useEffect(() => {
    if (!canvas) return;
    const read = () => setSteps(boardSteps(canvas.history, { limit }));
    read();
    return canvas.history.subscribe(read);
  }, [canvas, limit]);
  if (!canvas) return /* @__PURE__ */ jsx(EmptyState, { title: "No board here", description: "Changes need a canvas." });
  return /* @__PURE__ */ jsx(
    ChangeStepsViewPanel,
    {
      steps,
      onRevert: (id) => void canvas.history.takeBack(id),
      emptyTitle: "Nothing changed on this board yet",
      emptyDescription: "Expand, hide, pin or filter: each shows here, and each can be taken back on its own.",
      ...className ? { className } : {}
    }
  );
}
var states = /* @__PURE__ */ new WeakMap();
function stateOf2(canvas) {
  let s = states.get(canvas);
  if (!s) {
    s = { key: null, isNew: false, listeners: /* @__PURE__ */ new Set() };
    states.set(canvas, s);
  }
  return s;
}
function setKey(canvas, key, isNew = false) {
  const s = stateOf2(canvas);
  if (s.key === key && s.isNew === isNew) return;
  s.key = key;
  s.isNew = key !== null && isNew;
  for (const l of s.listeners) l();
}
function elementKey(target) {
  return `${target.kind}:${target.id}`;
}
function editElement(canvas, target, opts = {}) {
  canvas.behaviours.get(opts.inspectBehaviourId ?? "click-inspect")?.setTarget(target);
  setKey(canvas, elementKey(target), opts.isNew ?? false);
}
function stopEditingElement(canvas) {
  setKey(canvas, null);
}
function isEditingNewElement(canvas) {
  return canvas ? stateOf2(canvas).isNew : false;
}
function useElementEditing(canvas) {
  const subscribe = useCallback(
    (onChange) => {
      if (!canvas) return () => {
      };
      const s = stateOf2(canvas);
      s.listeners.add(onChange);
      return () => void s.listeners.delete(onChange);
    },
    [canvas]
  );
  const get = useCallback(() => canvas ? stateOf2(canvas).key : null, [canvas]);
  return useSyncExternalStore(subscribe, get, get);
}
function usePinnedNode(canvas, layerId, nodeId) {
  const [pinned, setPinned] = useState(() => isPinned(canvas, layerId, nodeId));
  useEffect(() => {
    const read = () => setPinned(isPinned(canvas, layerId, nodeId));
    read();
    if (!canvas) return;
    return canvas.store.view.subscribe(read);
  }, [canvas, layerId, nodeId]);
  return pinned;
}
function isPinned(canvas, layerId, nodeId) {
  return !!canvas && !!nodeId && (canvas.store.view.getState().definition.pinned?.[layerId] ?? []).includes(nodeId);
}
function useResolvedElement(canvas, layerId, id) {
  const layer = canvas?.layers.get(layerId) ?? void 0;
  const store = layer?.store;
  const inspectedId = id;
  const [dataRev, setDataRev] = useState(0);
  useEffect(() => {
    if (!store) return;
    let frame2 = 0;
    const schedule = () => {
      if (frame2) return;
      frame2 = requestAnimationFrame(() => {
        frame2 = 0;
        setDataRev((r) => r + 1);
      });
    };
    const unsubs = [
      store.events.on("node:update", schedule),
      store.events.on("node:remove", schedule),
      store.events.on("edge:update", schedule),
      store.events.on("edge:remove", schedule)
    ];
    return () => {
      if (frame2) cancelAnimationFrame(frame2);
      for (const off of unsubs) off();
    };
  }, [store]);
  const resolved = useMemo(() => {
    if (!inspectedId || !store) return null;
    const node = store.getNode(inspectedId);
    if (node) return { kind: "node", node };
    const edge = store.getEdge(inspectedId);
    if (edge) return { kind: "edge", edge };
    return null;
  }, [inspectedId, store, dataRev]);
  return { layer, store, resolved };
}
function formatValue(v) {
  if (v === null || v === void 0) return null;
  if (typeof v === "string") return v;
  if (typeof v === "number" || typeof v === "boolean" || typeof v === "bigint") return String(v);
  try {
    return JSON.stringify(v) ?? String(v);
  } catch {
    return String(v);
  }
}
function elementTitle(resolved, store) {
  if (resolved.kind === "node") return displayNameOf(resolved.node);
  const name = (id) => {
    const n = store?.getNode(id);
    return n ? displayNameOf(n) : id;
  };
  return `${name(resolved.edge.source)} \u2192 ${name(resolved.edge.target)}`;
}
function relationshipsOf(store, id) {
  const groups = /* @__PURE__ */ new Map();
  for (const e of store.edges()) {
    if (isAnnotationElement(e)) continue;
    const dir = e.source === id ? "out" : e.target === id ? "in" : null;
    if (!dir) continue;
    const other = store.getNode(dir === "out" ? e.target : e.source);
    const type = labelOfEdge(e);
    const k = dir + ":" + type;
    if (!groups.has(k)) groups.set(k, { dir, type, names: [] });
    groups.get(k).names.push(other ? displayNameOf(other) : dir === "out" ? e.target : e.source);
  }
  return [...groups.values()].sort((a, b) => a.dir === b.dir ? a.type.localeCompare(b.type) : a.dir === "out" ? -1 : 1);
}
function ElementViewPanel({
  canvas,
  layerId = "graph",
  inspectBehaviourId = "click-inspect",
  editable = false,
  typeAsLabel = false,
  labelField = true,
  schema,
  strictSchema = false,
  nodeTitle = "Node",
  edgeTitle = "Relationship",
  focusZoom,
  elementId,
  renderExtra,
  actions,
  inlineActions = true,
  footer,
  hiddenKeys,
  onApply,
  onCancel,
  onDelete,
  deletable = true,
  onEditingChange,
  className
}) {
  const target = useEntityEditor({ layerId, inspectId: inspectBehaviourId, typeAsLabel }, canvas);
  const editingKey = useElementEditing(canvas);
  const key = target ? elementKey(target) : null;
  const editing = editable && key !== null && editingKey === key;
  const lastKey = useRef(null);
  const [, redraw] = useReducer((n) => n + 1, 0);
  useEffect(() => {
    const was = lastKey.current;
    lastKey.current = key;
    if (!canvas || editingKey === null) return;
    if (!editable || was === editingKey && key !== editingKey) stopEditingElement(canvas);
  }, [canvas, editable, editingKey, key]);
  const editingNow = editable && key !== null && editingKey === key;
  const told = useRef(onEditingChange);
  told.current = onEditingChange;
  useEffect(() => {
    if (!told.current || !canvas) return;
    told.current(editingNow && target ? { kind: target.kind, id: target.id, isNew: isEditingNewElement(canvas) } : null);
  }, [editingNow, key]);
  if (editing && target && canvas) {
    const isEdge = target.kind === "edge";
    const isNew = isEditingNewElement(canvas);
    const showLabel = !isEdge && !typeAsLabel && labelField;
    const layer = canvas.layers.get(layerId);
    const element = { kind: target.kind, id: target.id, isNew };
    const remove = () => {
      const store = layer?.store;
      if (store) store.batch(() => isEdge ? store.removeEdge(target.id) : store.removeNode(target.id), { title: isEdge ? "delete edge" : "delete node" });
    };
    const discard = () => {
      const store = layer?.store;
      if (store) store.batch(() => isEdge ? store.removeEdge(target.id) : store.removeNode(target.id), { title: isEdge ? "discard new edge" : "discard new node" });
    };
    return /* @__PURE__ */ jsx(
      ElementEditorPanel,
      {
        title: isNew ? `New ${(isEdge ? edgeTitle : nodeTitle).toLowerCase()}` : isEdge ? edgeTitle : nodeTitle,
        defaults: {
          // A new element's drawn label is its placeholder type; it starts blank.
          label: isNew ? "" : target.label,
          type: isNew && target.type === NO_TYPE ? "" : target.type,
          data: shownData(target.data, hiddenKeys)
        },
        showLabel,
        showType: true,
        ...schema ? { schema: isEdge ? schema.edgeTypes : schema.nodeTypes, strictSchema } : {},
        ...isNew ? {
          requireType: `A new ${(isEdge ? edgeTitle : nodeTitle).toLowerCase()} needs a type`,
          typeSuggestions: layer ? typesOn(layer, target.kind) : []
        } : {},
        ...isEdge && layer ? { endpoints: endpointsOf(layer, target.id) } : {},
        ...isEdge && target.reverse ? {
          onReverse: () => {
            target.reverse?.();
            redraw();
          }
        } : {},
        onCancel: () => {
          if (onCancel) onCancel(element);
          else if (isNew) discard();
          stopEditingElement(canvas);
        },
        ...deletable && !isNew ? {
          onDelete: () => {
            if (onDelete) onDelete(element);
            else remove();
            stopEditingElement(canvas);
          }
        } : {},
        onSubmit: (values) => {
          const full = {
            ...values,
            // A label not shown is not edited: commit the one drawn now.
            label: showLabel ? values.label : target.label,
            data: { ...keptData(layer, target, hiddenKeys), ...values.data }
          };
          if (onApply) {
            void Promise.resolve(onApply({ ...element, values: full })).then(() => stopEditingElement(canvas));
            return;
          }
          target.commit(full);
          stopEditingElement(canvas);
        },
        ...className !== void 0 ? { className } : {}
      },
      key
    );
  }
  return /* @__PURE__ */ jsx(
    ElementDetail,
    {
      canvas,
      layerId,
      inspectBehaviourId,
      ...focusZoom !== void 0 ? { focusZoom } : {},
      ...elementId !== void 0 ? { elementId } : {},
      ...renderExtra ? { renderExtra } : {},
      ...className !== void 0 ? { className } : {},
      ...hiddenKeys ? { hiddenKeys } : {},
      inlineActions,
      footer,
      actions: /* @__PURE__ */ jsxs(Fragment$1, { children: [
        actions,
        editable && target && canvas ? /* @__PURE__ */ jsxs(
          Button,
          {
            variant: "ghost",
            size: "sm",
            onClick: () => editElement(canvas, target, { inspectBehaviourId }),
            className: "gap-1.5 [&_svg]:size-3.5",
            children: [
              /* @__PURE__ */ jsx(Pencil, { className: "text-muted-foreground/70" }),
              "Edit"
            ]
          }
        ) : null
      ] })
    }
  );
}
function shownData(data, hidden) {
  if (!hidden) return data;
  return Object.fromEntries(Object.entries(data).filter(([k]) => !hidden(k)));
}
function keptData(layer, target, hidden) {
  if (!hidden || !layer) return {};
  const el = target.kind === "node" ? layer.store.getNode(target.id) : layer.store.getEdge(target.id);
  const data = el && isRecord(el.data) ? el.data : {};
  return Object.fromEntries(Object.entries(data).filter(([k]) => hidden(k)));
}
function typesOn(layer, kind) {
  const seen = /* @__PURE__ */ new Set();
  for (const el of kind === "node" ? layer.store.nodes() : layer.store.edges()) {
    if (isAnnotationElement(el)) continue;
    const t = typeof el.type === "string" ? el.type.trim() : "";
    if (t && t !== NO_TYPE) seen.add(t);
  }
  return [...seen];
}
function endpointsOf(layer, edgeId) {
  const edge = layer.store.getEdge(edgeId);
  if (!edge) return void 0;
  const end = (id) => {
    const node = layer.store.getNode(id);
    if (!node) return id;
    const type = typeof node.type === "string" && node.type !== NO_TYPE ? labelOfNode(node) : "";
    return /* @__PURE__ */ jsxs("span", { className: "flex min-w-0 items-center gap-1.5", children: [
      /* @__PURE__ */ jsx("span", { className: "truncate", children: displayNameOf(node) }),
      type && /* @__PURE__ */ jsx("span", { className: "text-muted-foreground shrink-0 font-mono text-xs", children: type })
    ] });
  };
  return { from: end(edge.source), to: end(edge.target) };
}
function useInspectedTarget(canvas, inspectBehaviourId) {
  const behaviour = useBehaviourInstance(inspectBehaviourId, canvas);
  const [target, setTarget] = useState(() => behaviour?.getTarget() ?? null);
  useEffect(() => {
    setTarget(behaviour?.getTarget() ?? null);
    if (!behaviour) return;
    return behaviour.events.on("inspect:change", setTarget);
  }, [behaviour]);
  return { target, behaviourPresent: behaviour !== null };
}
var MAX_VALUE_CHARS = 400;
function CopyButton({ text: text2, label }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1200);
    return () => clearTimeout(t);
  }, [copied]);
  if (typeof navigator === "undefined" || !navigator.clipboard) return null;
  return /* @__PURE__ */ jsx(
    Button,
    {
      variant: "ghost",
      size: "icon",
      title: label,
      onClick: () => void navigator.clipboard.writeText(text2).then(() => setCopied(true)),
      className: "h-5 w-5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100",
      children: copied ? /* @__PURE__ */ jsx(Check, { className: "h-3 w-3 text-primary" }) : /* @__PURE__ */ jsx(Copy, { className: "text-muted-foreground/70 h-3 w-3" })
    }
  );
}
function Section({ title, count: count2, children }) {
  return /* @__PURE__ */ jsxs("section", { className: "flex flex-col gap-0.5 pt-2", children: [
    /* @__PURE__ */ jsxs(Eyebrow, { className: "px-3", children: [
      title,
      count2 !== void 0 && count2 > 0 ? ` ${count2}` : ""
    ] }),
    children
  ] });
}
function ValueRow({ label, value, mono }) {
  return /* @__PURE__ */ jsx(PropertyRow, { label, mono, className: "group", children: /* @__PURE__ */ jsxs("span", { className: "flex min-w-0 items-start gap-1", children: [
    value === null ? /* @__PURE__ */ jsx("span", { className: "text-muted-foreground/60", children: "\u2014" }) : /* @__PURE__ */ jsx("span", { className: "min-w-0 break-all", title: value.length > MAX_VALUE_CHARS ? value : void 0, children: value.length > MAX_VALUE_CHARS ? `${value.slice(0, MAX_VALUE_CHARS)}\u2026` : value }),
    value === null ? null : /* @__PURE__ */ jsx(CopyButton, { text: value, label: `Copy ${label}` })
  ] }) });
}
function ElementDetail({ canvas, className, ...rest }) {
  if (!canvas) {
    return /* @__PURE__ */ jsx(Card, { className: cn("flex h-full w-full items-center justify-center", className), children: /* @__PURE__ */ jsx("p", { className: "text-muted-foreground p-4 text-base", children: "Failed to load \u2014 no canvas." }) });
  }
  return /* @__PURE__ */ jsx(ElementDetailContent, { canvas, className, ...rest });
}
function ElementDetailContent({
  canvas,
  layerId = "graph",
  inspectBehaviourId = "click-inspect",
  elementId,
  focusZoom = 2,
  renderExtra,
  actions,
  inlineActions = true,
  footer,
  hiddenKeys,
  className
}) {
  const layer = canvas.layers.get(layerId) ?? void 0;
  const store = layer?.store;
  const { target, behaviourPresent } = useInspectedTarget(canvas, inspectBehaviourId);
  const controlled = elementId !== void 0;
  const inspectedId = controlled ? elementId ?? null : target?.id ?? null;
  const { resolved } = useResolvedElement(canvas, layerId, inspectedId);
  const pinNodeId = resolved?.kind === "node" ? resolved.node.id : null;
  const pinned = usePinnedNode(canvas, layerId, pinNodeId);
  const canPin = pinNodeId !== null && canvas.commands.has("graph.pin");
  const footerNode = !resolved ? null : typeof footer === "function" ? footer(resolved.kind === "node" ? resolved.node : resolved.edge, resolved.kind) : footer;
  const focusNode = useCallback(
    (id) => layer?.focusNode(id, { zoom: focusZoom, includeHidden: true }),
    [layer, focusZoom]
  );
  const focusInspected = useCallback(() => {
    if (!resolved) return;
    if (resolved.kind === "node") focusNode(resolved.node.id);
    else layer?.focusEdges([resolved.edge.id], { includeHidden: true });
  }, [resolved, layer, focusNode]);
  const element = resolved ? resolved.kind === "node" ? resolved.node : resolved.edge : null;
  const properties = element && isRecord(element.data) ? Object.entries(element.data).filter(([k]) => !hiddenKeys?.(k)) : [];
  const relationships = resolved?.kind === "node" && store ? relationshipsOf(store, resolved.node.id) : [];
  return /* @__PURE__ */ jsxs("div", { className: cn("flex h-full flex-col overflow-hidden text-base", className), children: [
    /* @__PURE__ */ jsx("div", { className: "min-h-0 flex-1 overflow-y-auto", children: !inspectedId ? (
      // Two different nothings: no click yet, versus nothing that can report a
      // click. Collapsing them would leave a host debugging an empty panel that
      // was never wired up.
      /* @__PURE__ */ jsxs("div", { className: "text-muted-foreground flex flex-col items-center gap-1.5 px-4 py-8 text-center text-sm", children: [
        /* @__PURE__ */ jsx(MousePointerClick, { className: "h-5 w-5" }),
        behaviourPresent || controlled ? /* @__PURE__ */ jsxs(Fragment$1, { children: [
          /* @__PURE__ */ jsx("span", { className: "text-foreground font-semibold", children: "Nothing picked" }),
          /* @__PURE__ */ jsx("span", { children: "Click a node or a relationship to see it here." })
        ] }) : /* @__PURE__ */ jsxs("span", { className: "min-w-0", children: [
          "No ",
          /* @__PURE__ */ jsx("span", { className: "font-mono", children: "ClickInspectBehaviour" }),
          " is registered, so nothing reports which element was clicked. Register and enable one (id",
          " ",
          /* @__PURE__ */ jsx("span", { className: "font-mono", children: inspectBehaviourId }),
          "), or pass an explicit",
          " ",
          /* @__PURE__ */ jsx("span", { className: "font-mono", children: "elementId" }),
          "."
        ] })
      ] })
    ) : !resolved || !element ? (
      // The id is selected but resolves to no element in this layer: removed
      // while selected, or belonging to a different layer. Say which id.
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-2 p-3", children: [
        /* @__PURE__ */ jsxs("div", { className: "text-muted-foreground flex items-start gap-2 text-sm", children: [
          /* @__PURE__ */ jsx(HelpCircle, { className: "mt-0.5 h-3.5 w-3.5 shrink-0" }),
          /* @__PURE__ */ jsxs("span", { className: "min-w-0", children: [
            "This element is no longer in the ",
            /* @__PURE__ */ jsx("span", { className: "font-mono", children: layerId }),
            " layer \u2014 it may have been removed since it was clicked."
          ] })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "text-muted-foreground/80 break-all font-mono text-sm", children: inspectedId })
      ] })
    ) : /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-1 pb-2", children: [
      /* @__PURE__ */ jsxs("div", { className: "group flex flex-col gap-1 px-3 pt-3 pb-2", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex min-w-0 items-center gap-2", children: [
          resolved.kind === "node" ? (
            // Hollow when the node has no representable solid colour.
            /* @__PURE__ */ jsx(
              "span",
              {
                className: "border-muted-foreground/40 block size-2.5 shrink-0 rounded-full border",
                style: layer && nodeSwatchColor(layer.resolveNodeStyle(resolved.node)) ? { backgroundColor: nodeSwatchColor(layer.resolveNodeStyle(resolved.node)) } : void 0
              }
            )
          ) : /* @__PURE__ */ jsx(ArrowRight, { className: "text-muted-foreground/70 size-3 shrink-0" }),
          /* @__PURE__ */ jsx("span", { className: "min-w-0 truncate font-semibold", children: elementTitle(resolved, store) }),
          /* @__PURE__ */ jsx(Badge, { variant: "outline", size: "xs", className: "shrink-0 font-mono", children: resolved.kind === "node" ? labelOfNode(resolved.node) : labelOfEdge(resolved.edge) }),
          inlineActions && /* @__PURE__ */ jsxs("span", { className: "ml-auto flex shrink-0 items-center gap-0.5", children: [
            /* @__PURE__ */ jsx(
              Button,
              {
                variant: "ghost",
                size: "icon-sm",
                onClick: focusInspected,
                "aria-label": "Focus",
                title: "Frame this element on the canvas",
                children: /* @__PURE__ */ jsx(Crosshair, {})
              }
            ),
            canPin && /* @__PURE__ */ jsx(
              Button,
              {
                variant: "ghost",
                size: "icon-sm",
                "aria-pressed": pinned,
                onClick: () => void canvas.commands.run("graph.pin", { layerId, target: { kind: "node", id: pinNodeId } }),
                "aria-label": pinned ? "Unpin" : "Pin",
                title: pinned ? "Unpin \u2014 take it out of the Pinned panel" : "Pin \u2014 keep it in the Pinned panel",
                className: cn(pinned && ACTIVE_CLASS),
                children: pinned ? /* @__PURE__ */ jsx(PinOff, {}) : /* @__PURE__ */ jsx(Pin, {})
              }
            ),
            actions
          ] })
        ] }),
        /* @__PURE__ */ jsxs("span", { className: "text-muted-foreground flex items-center gap-1 font-mono text-xs", children: [
          /* @__PURE__ */ jsxs("span", { className: "min-w-0 truncate", children: [
            "id ",
            element.id
          ] }),
          /* @__PURE__ */ jsx(CopyButton, { text: element.id, label: "Copy id" })
        ] })
      ] }),
      renderExtra ? /* @__PURE__ */ jsx("div", { className: "px-3", children: renderExtra(element, resolved.kind) }) : null,
      resolved.kind === "edge" && /* @__PURE__ */ jsx(Section, { title: "Ends", children: /* @__PURE__ */ jsx(PropertyList, { labelWidth: 56, className: "px-3", children: [["From", "source"], ["To", "target"]].map(([label, end]) => {
        const id = resolved.edge[end];
        const node = store?.getNode(id);
        return /* @__PURE__ */ jsx(PropertyRow, { label, children: /* @__PURE__ */ jsxs(
          Button,
          {
            variant: "ghost",
            onClick: () => focusNode(id),
            title: `Show ${node ? displayNameOf(node) : id} on the board`,
            className: "h-auto min-w-0 justify-start gap-1.5 px-1.5 py-0.5 text-left font-normal",
            children: [
              /* @__PURE__ */ jsx("span", { className: "min-w-0 truncate", children: node ? displayNameOf(node) : id }),
              node && /* @__PURE__ */ jsx("span", { className: "text-muted-foreground font-mono text-xs", children: labelOfNode(node) })
            ]
          }
        ) }, end);
      }) }) }),
      /* @__PURE__ */ jsx(Section, { title: "Properties", count: properties.length, children: properties.length === 0 ? /* @__PURE__ */ jsx("p", { className: "text-muted-foreground px-3 text-sm", children: "No properties" }) : /* @__PURE__ */ jsx(PropertyList, { labelWidth: 96, className: "px-3", children: properties.map(([key, value]) => /* @__PURE__ */ jsx(ValueRow, { label: key, value: formatValue(value) }, key)) }) }),
      resolved.kind === "node" && relationships.length > 0 && /* @__PURE__ */ jsx(Section, { title: "Relationships", count: relationships.reduce((n, r) => n + r.names.length, 0), children: /* @__PURE__ */ jsx("div", { className: "flex flex-col px-3", children: relationships.map((r) => /* @__PURE__ */ jsxs("div", { className: "flex min-h-7 items-center gap-2 text-sm", children: [
        r.dir === "out" ? /* @__PURE__ */ jsx(ArrowRight, { className: "text-muted-foreground size-3 shrink-0", "aria-label": "out" }) : /* @__PURE__ */ jsx(ArrowLeft, { className: "text-muted-foreground size-3 shrink-0", "aria-label": "in" }),
        /* @__PURE__ */ jsx("span", { className: "w-24 shrink-0 truncate font-mono text-xs", children: r.type }),
        /* @__PURE__ */ jsx("span", { className: "w-5 shrink-0 font-semibold", children: r.names.length }),
        /* @__PURE__ */ jsxs("span", { className: "text-muted-foreground min-w-0 truncate", children: [
          r.names.slice(0, 3).join(", "),
          r.names.length > 3 ? ` +${r.names.length - 3}` : ""
        ] })
      ] }, r.dir + r.type)) }) })
    ] }) }),
    footerNode ? /* @__PURE__ */ jsx("div", { className: "border-border flex shrink-0 flex-wrap items-center gap-1.5 border-t p-2", children: footerNode }) : null
  ] });
}
function useElementPanel(canvas, options = {}) {
  const { layerId = "graph", inspectBehaviourId = "click-inspect", focusZoom = 2 } = options;
  const target = useInspectTarget({ inspectId: inspectBehaviourId }, canvas);
  const editingKey = useElementEditing(canvas);
  const editing = target !== null && editingKey === elementKey(target);
  const focus = useCallback(() => {
    const layer = canvas?.layers.get(layerId);
    if (!layer || !target) return;
    if (target.kind === "node") layer.focusNode(target.id, { zoom: focusZoom, includeHidden: true });
    else layer.focusEdges([target.id], { includeHidden: true });
  }, [canvas, layerId, target, focusZoom]);
  const edit = useCallback(() => {
    if (canvas && target) editElement(canvas, target, { inspectBehaviourId });
  }, [canvas, target, inspectBehaviourId]);
  return {
    kind: target ? target.kind === "node" ? "node" : "relationship" : null,
    editing,
    isNew: editing && canvas ? isEditingNewElement(canvas) : false,
    focus,
    edit
  };
}
var EXPAND = "graph.expand";
var CENTRE2 = "graph.focus";
var HIDE = "graph.hide";
var PIN = "graph.pin";
function ElementCard({
  canvas,
  elementId,
  size,
  layerId = "graph",
  hiddenKeys,
  renderers,
  hints,
  onClose,
  onOpenPanel,
  panel,
  className
}) {
  const { layer, store, resolved } = useResolvedElement(canvas, layerId, elementId);
  const pinned = usePinnedNode(canvas, layerId, resolved?.kind === "node" ? elementId : null);
  if (size === "panel") {
    return /* @__PURE__ */ jsx(ElementViewPanel, { ...panel, canvas, layerId, elementId, ...hiddenKeys ? { hiddenKeys } : {}, ...className ? { className } : {} });
  }
  if (!resolved || !store) {
    return /* @__PURE__ */ jsx("p", { className: cn("text-muted-foreground p-3 text-sm", className), children: "This element is not on the board." });
  }
  const element = resolved.kind === "node" ? resolved.node : resolved.edge;
  const properties = Object.entries(element.data ?? {}).filter(([k]) => !hiddenKeys?.(k));
  const relationships = resolved.kind === "node" ? relationshipsOf(store, resolved.node.id) : [];
  const total = relationships.reduce((n, r) => n + r.names.length, 0);
  const type = resolved.kind === "node" ? labelOfNode(resolved.node) : labelOfEdge(resolved.edge);
  const identity = /* @__PURE__ */ jsxs("div", { className: "flex min-w-0 items-center gap-2", children: [
    /* @__PURE__ */ jsx(ElementDot, { layer, resolved }),
    /* @__PURE__ */ jsx("span", { className: "min-w-0 truncate font-semibold", children: elementTitle(resolved, store) }),
    /* @__PURE__ */ jsx(Badge, { variant: "outline", size: "xs", className: "shrink-0 font-mono", children: type }),
    size === "popover" && (onOpenPanel || onClose) && /* @__PURE__ */ jsxs("div", { className: "ml-auto flex shrink-0 items-center", children: [
      onOpenPanel && /* @__PURE__ */ jsx(Button, { variant: "ghost", size: "icon-sm", onClick: onOpenPanel, "aria-label": "Open in panel", title: "Open in panel", children: /* @__PURE__ */ jsx(PanelRight, {}) }),
      onClose && /* @__PURE__ */ jsx(Button, { variant: "ghost", size: "icon-sm", onClick: onClose, "aria-label": "Close", title: "Close", children: /* @__PURE__ */ jsx(X, {}) })
    ] })
  ] });
  if (size === "hover") {
    const lead = properties.map(([, v]) => formatValue(v)).find((v) => !!v);
    const summary = [lead, resolved.kind === "node" && total > 0 ? `${total} relationship${total === 1 ? "" : "s"}` : null].filter(Boolean).join(" \xB7 ");
    return /* @__PURE__ */ jsxs("div", { className: cn("flex min-w-0 flex-col gap-1 p-2.5 text-sm", className), children: [
      identity,
      summary ? /* @__PURE__ */ jsx("span", { className: "text-muted-foreground truncate text-xs", children: summary }) : null
    ] });
  }
  const target = { kind: resolved.kind, id: element.id };
  const can = (command) => !!canvas?.commands.has(command);
  const run = (command) => void canvas?.commands.run(command, { target });
  return /* @__PURE__ */ jsxs("div", { className: cn("flex min-w-0 flex-col gap-2 p-3 text-sm", className), children: [
    identity,
    /* @__PURE__ */ jsx(
      PropertyDetailView,
      {
        title: "",
        data: Object.fromEntries(properties),
        ...renderers ? { renderers } : {},
        ...hints ? { hints } : {}
      }
    ),
    relationships.length > 0 && /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-0.5", children: [
      /* @__PURE__ */ jsx(Eyebrow, { children: "Connects to" }),
      relationships.map((r) => /* @__PURE__ */ jsxs("div", { className: "flex min-h-6 items-center gap-2 text-xs", children: [
        /* @__PURE__ */ jsx(ArrowRight, { className: cn("text-muted-foreground size-3 shrink-0", r.dir === "in" && "rotate-180") }),
        /* @__PURE__ */ jsx("span", { className: "min-w-0 flex-1 truncate font-mono", children: r.type }),
        /* @__PURE__ */ jsx("span", { className: "text-muted-foreground", children: r.names.length })
      ] }, r.dir + r.type))
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap gap-1.5", children: [
      resolved.kind === "node" && can(EXPAND) && /* @__PURE__ */ jsxs(Button, { variant: "outline", size: "sm", onClick: () => run(EXPAND), className: "gap-1.5 [&_svg]:size-3.5", children: [
        /* @__PURE__ */ jsx(Maximize2, {}),
        " Expand"
      ] }),
      can(CENTRE2) && /* @__PURE__ */ jsxs(Button, { variant: "outline", size: "sm", onClick: () => run(CENTRE2), className: "gap-1.5 [&_svg]:size-3.5", children: [
        /* @__PURE__ */ jsx(Crosshair, {}),
        " Centre"
      ] }),
      resolved.kind === "node" && can(PIN) && /* @__PURE__ */ jsxs(
        Button,
        {
          variant: "outline",
          size: "sm",
          "aria-pressed": pinned,
          onClick: () => void canvas?.commands.run(PIN, { layerId, target }),
          className: "gap-1.5 [&_svg]:size-3.5",
          children: [
            pinned ? /* @__PURE__ */ jsx(PinOff, {}) : /* @__PURE__ */ jsx(Pin, {}),
            " ",
            pinned ? "Unpin" : "Pin"
          ]
        }
      ),
      can(HIDE) && /* @__PURE__ */ jsxs(Button, { variant: "outline", size: "sm", onClick: () => run(HIDE), className: "gap-1.5 [&_svg]:size-3.5", children: [
        /* @__PURE__ */ jsx(EyeOff, {}),
        " Hide"
      ] })
    ] })
  ] });
}
function ElementDot({ layer, resolved }) {
  if (resolved.kind === "edge") return /* @__PURE__ */ jsx(ArrowRight, { className: "text-muted-foreground/70 size-3 shrink-0" });
  const color = layer ? nodeSwatchColor(layer.resolveNodeStyle(resolved.node)) : void 0;
  return /* @__PURE__ */ jsx(
    "span",
    {
      className: "border-muted-foreground/40 block size-2.5 shrink-0 rounded-full border",
      style: color ? { backgroundColor: color } : void 0
    }
  );
}
var MAX_HEIGHT_SHARE = 0.6;
function ElementPopover({
  canvas,
  nodeId,
  layerId = "graph",
  onClose,
  onOpenPanel,
  hiddenKeys,
  renderers,
  hints,
  width = 300,
  gap = 12,
  margin = 12,
  className
}) {
  const rect = useElementScreenRect(nodeId, { layerId }, canvas);
  const box = useRef(null);
  const card = useRef(null);
  const [area, setArea] = useState({ width: 0, height: 0 });
  const [cardHeight, setCardHeight] = useState(0);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const read = () => setArea({ width: el.clientWidth, height: el.clientHeight });
    read();
    const observer = new ResizeObserver(read);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (nodeId === null) return;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      if (e.target instanceof HTMLElement && e.target.closest("input, textarea, select, [contenteditable]")) return;
      onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [nodeId, onClose]);
  let placement2 = null;
  if (nodeId !== null && rect && area.width > 0) {
    const right = rect.x + rect.width + gap;
    const fitsRight = right + width <= area.width - margin;
    const x = fitsRight ? right : rect.x - gap - width;
    const left = Math.max(margin, Math.min(x, area.width - width - margin));
    const maxHeight = Math.round(area.height * MAX_HEIGHT_SHARE);
    const h = Math.min(cardHeight, maxHeight);
    const y = rect.y + rect.height / 2 - h / 2;
    const top = Math.max(margin, Math.min(y, area.height - h - margin));
    placement2 = { left, top, maxHeight };
  }
  const shown = placement2 !== null;
  useEffect(() => {
    const el = card.current;
    if (!shown || !el) return;
    const read = () => setCardHeight(el.offsetHeight);
    read();
    const observer = new ResizeObserver(read);
    observer.observe(el);
    return () => observer.disconnect();
  }, [shown, nodeId]);
  return /* @__PURE__ */ jsx("div", { ref: box, className: "pointer-events-none absolute inset-0 z-[4] overflow-hidden", children: nodeId !== null && placement2 && /* @__PURE__ */ jsx(
    "div",
    {
      ref: card,
      role: "dialog",
      "aria-label": "Element card",
      className: cn(
        "bg-popover text-popover-foreground border-border pointer-events-auto absolute overflow-y-auto rounded-md border shadow-md",
        className
      ),
      style: { left: placement2.left, top: placement2.top, width, maxHeight: placement2.maxHeight },
      children: /* @__PURE__ */ jsx(
        ElementCard,
        {
          canvas,
          elementId: nodeId,
          size: "popover",
          layerId,
          onClose,
          ...onOpenPanel ? { onOpenPanel } : {},
          ...hiddenKeys ? { hiddenKeys } : {},
          ...renderers ? { renderers } : {},
          ...hints ? { hints } : {}
        }
      )
    }
  ) });
}
var IMAGE_DEFAULT = { format: "png", area: "content", background: "canvas", scale: 2, aspectRatio: 0 };
var AREAS = [
  { value: "viewport", label: "In view" },
  { value: "content", label: "Whole board" }
];
var FORMATS = [
  { value: "png", label: "PNG" },
  { value: "svg", label: "SVG" }
];
function exportGraphData(layer, nodeIds) {
  const nodeSet = nodeIds ? new Set(nodeIds) : null;
  const nodes = [];
  for (const n of layer.store.nodes()) {
    if (n.hidden || isAnnotationElement(n) || nodeSet && !nodeSet.has(n.id)) continue;
    nodes.push({ id: n.id, type: n.type, ...n.data !== void 0 ? { data: n.data } : {}, ...n.position ? { position: n.position } : {} });
  }
  const kept = new Set(nodes.map((n) => n.id));
  const edges = [];
  for (const e of layer.store.edges()) {
    if (e.hidden || !kept.has(e.source) || !kept.has(e.target)) continue;
    edges.push({ id: e.id, source: e.source, target: e.target, type: e.type ?? "", ...e.data !== void 0 ? { data: e.data } : {} });
  }
  return { nodes, edges };
}
function saveJson(data, filename) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
function ExportViewPanel({
  canvas,
  layerId = "graph",
  clickSelectId = "click-select",
  filename = "board",
  dataFilename = "exported-data.json",
  defaultKind = "image",
  className
}) {
  const [kind, setKind] = useState(defaultKind);
  const [image, setImage] = useState(IMAGE_DEFAULT);
  const [scope, setScope] = useState("board");
  const { download } = useCanvasImageExport(canvas);
  const selection = useSelection({ clickSelectId }, canvas);
  const layer = canvas.layers.get(layerId);
  const hasSelection = selection.selectedNodeIds.length > 0;
  const picked = scope === "selection" && hasSelection ? "selection" : "board";
  const data = layer ? exportGraphData(layer, picked === "selection" ? selection.selectedNodeIds : void 0) : { nodes: [], edges: [] };
  return /* @__PURE__ */ jsxs("div", { className: cn("flex flex-col gap-3 p-2", className), children: [
    /* @__PURE__ */ jsx(
      SegmentedControl,
      {
        size: "sm",
        "aria-label": "What to export",
        value: kind,
        onValueChange: (v) => setKind(v),
        options: [
          { value: "image", label: "Image" },
          { value: "data", label: "Data" }
        ]
      }
    ),
    kind === "image" ? /* @__PURE__ */ jsx(
      ExportImagePanel,
      {
        title: null,
        value: image,
        onChange: (patch) => setImage((v) => ({ ...v, ...patch })),
        onSave: () => void download({
          format: image.format,
          area: image.area,
          background: image.background,
          scale: image.scale,
          filename: `${filename}-${image.area === "viewport" ? "view" : "board"}`
        }),
        areas: AREAS,
        formats: FORMATS,
        saveIcon: ImageDown,
        saveLabel: "Export image"
      }
    ) : /* @__PURE__ */ jsxs(Fragment$1, { children: [
      /* @__PURE__ */ jsx(
        SegmentedControl,
        {
          size: "sm",
          "aria-label": "Which elements",
          value: picked,
          onValueChange: (v) => setScope(v),
          options: [
            { value: "board", label: "Whole board" },
            { value: "selection", label: "Selection", disabled: !hasSelection }
          ]
        }
      ),
      /* @__PURE__ */ jsxs(PropertyList, { children: [
        /* @__PURE__ */ jsx(PropertyRow, { label: "Nodes", children: data.nodes.length.toLocaleString() }),
        /* @__PURE__ */ jsx(PropertyRow, { label: "Edges", children: data.edges.length.toLocaleString() }),
        /* @__PURE__ */ jsx(PropertyRow, { label: "File", children: dataFilename })
      ] }),
      /* @__PURE__ */ jsxs(Button, { size: "sm", onClick: () => saveJson(data, dataFilename), disabled: data.nodes.length === 0, children: [
        /* @__PURE__ */ jsx(Download, {}),
        " Export data"
      ] })
    ] })
  ] });
}

// src/toolbar/tidyDividers.ts
function tidyDividers(items) {
  const out = [];
  for (const item of items) {
    if (item.type === "divider" && (out.length === 0 || out[out.length - 1].type === "divider")) continue;
    out.push(item);
  }
  while (out.length > 0 && out[out.length - 1].type === "divider") out.pop();
  return out;
}
function HistoryToolbar({
  icons,
  orientation = "horizontal",
  showRedraw = true,
  layerId,
  canvas,
  className
}) {
  const specs = [
    ...catalogItems(["undo", "redo"]),
    ...showRedraw ? catalogItems([layerId ? { key: "redraw", args: { layerId } } : "redraw"]) : []
  ];
  const items = useToolbarItems(specs, { canvas });
  return /* @__PURE__ */ jsx(ToolbarControls, { items: applyIconOverrides(items, icons), orientation, className });
}
function HistoryViewPanel({ canvas, className, ...rest }) {
  const fromContext = useContext(CanvasContext);
  const resolved = canvas === void 0 ? fromContext : canvas;
  if (!resolved) {
    return /* @__PURE__ */ jsx(Card, { className: cn("flex h-full w-full items-center justify-center", className), children: /* @__PURE__ */ jsx("p", { className: "text-muted-foreground p-4 text-base", children: "No canvas yet." }) });
  }
  return /* @__PURE__ */ jsx(HistoryViewPanelContent, { canvas: resolved, className, ...rest });
}
function count(n, noun, plural2 = `${noun}s`) {
  return `${n} ${n === 1 ? noun : plural2}`;
}
function summariseDelta(delta) {
  const out = [];
  const addedNodes = delta.added?.nodes?.length ?? 0;
  const addedEdges = delta.added?.edges?.length ?? 0;
  const removedNodes = delta.removed?.nodeIds?.length ?? 0;
  const removedEdges = delta.removed?.edgeIds?.length ?? 0;
  const updated = (delta.updated?.nodes?.length ?? 0) + (delta.updated?.edges?.length ?? 0);
  const hidden = (delta.hidden?.nodeIds?.length ?? 0) + (delta.hidden?.edgeIds?.length ?? 0);
  const shown = (delta.shown?.nodeIds?.length ?? 0) + (delta.shown?.edgeIds?.length ?? 0);
  const locked = delta.locked?.length ?? 0;
  if (addedNodes) out.push(`+${count(addedNodes, "node")}`);
  if (addedEdges) out.push(`+${count(addedEdges, "edge")}`);
  if (removedNodes) out.push(`\u2212${count(removedNodes, "node")}`);
  if (removedEdges) out.push(`\u2212${count(removedEdges, "edge")}`);
  if (updated) out.push(`${updated} updated`);
  if (hidden) out.push(`${hidden} hidden`);
  if (shown) out.push(`${shown} shown`);
  if (locked) out.push(`${locked} locked`);
  return out;
}
function age(at, now) {
  const s = Math.max(0, Math.round((now - at) / 1e3));
  if (s < 5) return "now";
  if (s < 60) return `${s}s`;
  if (s < 3600) return `${Math.floor(s / 60)}m`;
  return `${Math.floor(s / 3600)}h`;
}
function HistoryViewPanelContent({ canvas, showUndoRedo = true, className }) {
  const [actor, setActor] = useState(void 0);
  const all = useHistoryEntries(void 0, canvas);
  const actors = useMemo(() => [...new Set(all.map((e) => e.actor))].sort(), [all]);
  const active = actor !== void 0 && actors.includes(actor) ? actor : void 0;
  const shown = useMemo(
    () => (active === void 0 ? all : all.filter((e) => e.actor === active)).slice().reverse(),
    [all, active]
  );
  const [now, setNow] = useState(() => performance.now());
  useEffect(() => {
    setNow(performance.now());
    const timer = setInterval(() => setNow(performance.now()), 15e3);
    return () => clearInterval(timer);
  }, [all]);
  return /* @__PURE__ */ jsxs("div", { className: cn("flex h-full flex-col gap-2 overflow-hidden p-2 text-base", className), children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-2", children: [
      /* @__PURE__ */ jsx("span", { className: "text-muted-foreground text-sm whitespace-nowrap", children: count(all.length, "entry", "entries") }),
      showUndoRedo && /* @__PURE__ */ jsx(HistoryToolbar, { canvas, showRedraw: false })
    ] }),
    actors.length > 1 && /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center gap-1", children: [
      /* @__PURE__ */ jsx(Button, { variant: "ghost", size: "sm", className: cn("h-6 px-2 text-sm", active === void 0 && ACTIVE_CLASS), onClick: () => setActor(void 0), children: "All" }),
      actors.map((a) => /* @__PURE__ */ jsx(
        Button,
        {
          variant: "ghost",
          size: "sm",
          className: cn("h-6 px-2 text-sm", active === a && ACTIVE_CLASS),
          onClick: () => setActor(a),
          children: a
        },
        a
      ))
    ] }),
    /* @__PURE__ */ jsx(Separator, {}),
    /* @__PURE__ */ jsxs("ol", { className: "flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto", children: [
      shown.map((entry) => /* @__PURE__ */ jsx(HistoryRow, { entry, canvas, now }, entry.id)),
      shown.length === 0 && /* @__PURE__ */ jsx("li", { className: "text-muted-foreground px-2 text-sm", children: "Nothing recorded yet." })
    ] })
  ] });
}
function HistoryRow({ entry, canvas, now }) {
  const data = canvas.history.entryData(entry).flatMap((d) => summariseDelta(d.delta));
  let action;
  for (const part of entry.parts) if (part.kind === "view" && part.action) action ??= part.action;
  const label = entry.title ?? action ?? (data.length > 0 ? "Data change" : "Change");
  const stepIndex = entry.stepId ? canvas.playbook.steps.findIndex((s) => s.id === entry.stepId) : -1;
  const step = stepIndex >= 0 ? canvas.playbook.steps[stepIndex] : void 0;
  return /* @__PURE__ */ jsxs("li", { className: "hover:bg-muted flex flex-col gap-0.5 rounded-md px-2 py-1", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsx("span", { className: "min-w-0 flex-1 truncate", children: label }),
      /* @__PURE__ */ jsx("span", { className: "text-muted-foreground shrink-0 text-[10px] tabular-nums", children: age(entry.at, now) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center gap-1", children: [
      /* @__PURE__ */ jsx(Badge, { variant: "outline", className: "px-1.5 py-0 text-[10px]", children: entry.actor }),
      entry.stepId && /* @__PURE__ */ jsx(Badge, { variant: "secondary", className: "px-1.5 py-0 text-[10px]", title: step?.title ?? entry.stepId, children: step ? `step ${stepIndex + 1}` : "step" }),
      entry.coalesced && /* @__PURE__ */ jsx(Badge, { variant: "secondary", className: "px-1.5 py-0 text-[10px]", children: "streamed" }),
      data.length > 0 && /* @__PURE__ */ jsx("span", { className: "text-muted-foreground text-[11px]", children: data.join(" \xB7 ") })
    ] })
  ] });
}
var OP_LABEL = {
  "=": "=",
  "!=": "\u2260",
  ">": ">",
  ">=": "\u2265",
  "<": "<",
  "<=": "\u2264",
  contains: "contains",
  in: "in"
};
function opsFor(kind) {
  if (kind === "number") return FILTER_OPS;
  if (kind === "boolean") return ["=", "!="];
  return FILTER_OPS.filter((op) => !NUMERIC_FILTER_OPS.includes(op));
}
var keyOf = (type, path) => `${type ?? ""}\0${path}`;
var splitKey = (key) => {
  const [type = "", path = ""] = key.split("\0");
  return { type: type === "" ? void 0 : type, path };
};
var fieldLabel = (type, path) => type ? `${type}.${path}` : path;
function parseValue(text2, op, kind) {
  const t = text2.trim();
  if (op === "in") return t.split(",").map((s) => s.trim()).filter((s) => s !== "");
  if (kind === "boolean") return t === "true";
  if ((kind === "number" || NUMERIC_FILTER_OPS.includes(op)) && t !== "" && Number.isFinite(Number(t))) return Number(t);
  return t;
}
var valueText = (value) => value === void 0 ? "" : Array.isArray(value) ? value.join(", ") : String(value);
function newRuleId(rules) {
  const ids = new Set(rules.map((r) => r.id));
  let n = rules.length + 1;
  while (ids.has(`r${n}`)) n += 1;
  return `r${n}`;
}
function readFilter(layer) {
  const f = layer.filter;
  return { mode: f?.mode ?? "dim", match: f?.match ?? "all", rules: f?.rules ?? [] };
}
function FilterViewPanel({ canvas, layerId = "graph", ...rest }) {
  const layer = canvas?.layers.get(layerId) ?? void 0;
  if (!canvas || !layer) return /* @__PURE__ */ jsx(EmptyState, { title: "No graph here", description: "A filter needs a graph layer." });
  return /* @__PURE__ */ jsx(FilterBody, { canvas, layer, layerId, ...rest });
}
function FilterBody({ canvas, layer, layerId, fields: hostFields, className }) {
  const args = { layerId };
  const { states: states2, run } = useCommandStates(
    [
      { command: "graph.filterMode", args },
      { command: "graph.filterCount", args },
      { command: "graph.filterClear", args }
    ],
    canvas
  );
  const [modeState, countState, clearState] = states2;
  const [filter, setFilter] = useState(() => readFilter(layer));
  useEffect(() => {
    const read = () => setFilter(readFilter(layer));
    read();
    const offs = [canvas.store.view.subscribe(read), layer.events.on("filter:changed", read)];
    return () => {
      for (const off of offs) off();
    };
  }, [canvas, layer]);
  const [found, setFound] = useState([]);
  useEffect(() => {
    if (hostFields) return;
    let frame2 = 0;
    const scan = () => {
      frame2 = 0;
      setFound(filterFields(layer.store.nodes()).filter((t) => t.type !== ""));
    };
    const schedule = () => {
      if (!frame2) frame2 = requestAnimationFrame(scan);
    };
    scan();
    const off = layer.events.on("data:changed", schedule);
    return () => {
      off();
      if (frame2) cancelAnimationFrame(frame2);
    };
  }, [layer, hostFields]);
  const fields = hostFields ?? found;
  const fieldIndex = useMemo(() => {
    const out = /* @__PURE__ */ new Map();
    for (const t of fields) for (const f of t.fields) out.set(keyOf(t.type, f.path), f);
    return out;
  }, [fields]);
  const fieldOptions = useMemo(
    () => fields.flatMap(
      (t) => t.fields.map((f) => ({
        value: keyOf(t.type, f.path),
        label: fieldLabel(t.type, f.path),
        description: `${f.kind} \xB7 on ${f.count.toLocaleString()} of ${t.count.toLocaleString()}`
      }))
    ),
    [fields]
  );
  const [draft, setDraft] = useState(null);
  const write = (rules) => {
    run("graph.filter", { layerId, rules });
  };
  const patchRule = (id, patch) => {
    write(filter.rules.map((r) => r.id === id ? { ...r, ...patch } : r));
  };
  const removeRule = (id) => write(filter.rules.filter((r) => r.id !== id));
  const addRule = () => {
    const first = fields[0];
    const field = first?.fields[0];
    setDraft({
      id: newRuleId(filter.rules),
      ...first ? { type: first.type } : {},
      field: field?.path ?? "",
      op: field?.kind === "number" ? ">" : "=",
      value: ""
    });
  };
  const commitDraft = (rule) => {
    setDraft(null);
    write([...filter.rules, rule]);
  };
  const count2 = countState?.value;
  const ruleCount = activeRules(filter).length;
  const mode = modeState?.value ?? filter.mode;
  return /* @__PURE__ */ jsxs("div", { className: cn("flex flex-col gap-3", className), children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsx(
        SegmentedControl,
        {
          size: "sm",
          "aria-label": "What happens to the nodes that do not match",
          options: [
            { value: "dim", label: "Dim" },
            { value: "hide", label: "Hide" }
          ],
          value: mode,
          onValueChange: (value) => run("graph.filterMode", { layerId, value })
        }
      ),
      /* @__PURE__ */ jsx("div", { className: "flex-1" }),
      /* @__PURE__ */ jsx(Button, { variant: "ghost", size: "sm", disabled: !clearState?.enabled, onClick: () => run("graph.filterClear", args), children: "Clear" })
    ] }),
    filter.rules.length === 0 && !draft ? /* @__PURE__ */ jsx(
      EmptyState,
      {
        title: "No rules",
        description: "Add a rule on a field \u2014 routes > 40, iso = IE \u2014 to dim or hide the nodes that don't match.",
        actions: /* @__PURE__ */ jsxs(Button, { variant: "outline", size: "sm", onClick: addRule, disabled: fields.length === 0, className: "gap-1.5 [&_svg]:size-3.5", children: [
          /* @__PURE__ */ jsx(Plus, {}),
          " Add rule"
        ] })
      }
    ) : /* @__PURE__ */ jsxs("ul", { className: "flex flex-col gap-1.5", "aria-label": "Rules", children: [
      filter.rules.map((rule) => /* @__PURE__ */ jsx(
        RuleRow,
        {
          rule,
          field: fieldIndex.get(keyOf(rule.type, rule.field)),
          fieldOptions,
          fieldIndex,
          onChange: (patch) => patchRule(rule.id, patch),
          onRemove: () => removeRule(rule.id)
        },
        rule.id
      )),
      draft && /* @__PURE__ */ jsx(
        RuleRow,
        {
          rule: draft,
          draft: true,
          field: fieldIndex.get(keyOf(draft.type, draft.field)),
          fieldOptions,
          fieldIndex,
          onChange: (patch) => {
            const next = { ...draft, ...patch };
            if ("value" in patch && valueText(next.value) !== "") commitDraft(next);
            else setDraft(next);
          },
          onRemove: () => setDraft(null)
        },
        draft.id
      ),
      /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs(Button, { variant: "ghost", size: "sm", onClick: addRule, disabled: !!draft || fields.length === 0, className: "gap-1.5 [&_svg]:size-3.5", children: [
        /* @__PURE__ */ jsx(Plus, {}),
        " Add rule"
      ] }) })
    ] }),
    /* @__PURE__ */ jsx("p", { className: "text-muted-foreground text-xs", role: "status", children: ruleCount === 0 || count2 == null ? "Every node shows." : `${count2} match \xB7 the others ${mode === "hide" ? "hidden" : "dimmed"}` })
  ] });
}
function RuleRow({ rule, field, fieldOptions, fieldIndex, draft, onChange, onRemove }) {
  const label = fieldLabel(rule.type, rule.field);
  const options = field || fieldOptions.some((o) => o.value === keyOf(rule.type, rule.field)) ? fieldOptions : [{ value: keyOf(rule.type, rule.field), label, description: "not in the graph" }, ...fieldOptions];
  const ops = opsFor(field?.kind);
  const [text2, setText] = useState(() => valueText(rule.value));
  useEffect(() => setText(valueText(rule.value)), [rule.value]);
  const commitText = () => {
    if (text2 === valueText(rule.value)) return;
    onChange({ value: parseValue(text2, rule.op, field?.kind) });
  };
  return /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-1", children: [
    /* @__PURE__ */ jsx(
      RichSelect,
      {
        appearance: "inline",
        options,
        value: keyOf(rule.type, rule.field),
        onChange: (v) => {
          const { type, path } = splitKey(v);
          const next = fieldIndex.get(v);
          const nextOps = opsFor(next?.kind);
          onChange({
            ...type ? { type } : { type: void 0 },
            field: path,
            ...nextOps.includes(rule.op) ? {} : { op: nextOps[0] }
          });
        },
        triggerAriaLabel: "Field",
        renderValue: () => /* @__PURE__ */ jsx("span", { className: "truncate font-mono text-xs", children: label }),
        className: "min-w-0 flex-1 justify-start"
      }
    ),
    /* @__PURE__ */ jsx(
      RichSelect,
      {
        appearance: "inline",
        options: ops.map((op) => ({ value: op, label: OP_LABEL[op] })),
        value: rule.op,
        onChange: (v) => {
          const op = v;
          onChange({ op, value: parseValue(valueText(rule.value), op, field?.kind) });
        },
        triggerAriaLabel: "Operator",
        renderValue: () => /* @__PURE__ */ jsx("span", { className: "font-mono text-xs", children: OP_LABEL[rule.op] }),
        className: "shrink-0"
      }
    ),
    field?.kind === "boolean" ? /* @__PURE__ */ jsx(
      RichSelect,
      {
        appearance: "inline",
        options: [
          { value: "true", label: "true" },
          { value: "false", label: "false" }
        ],
        value: valueText(rule.value),
        placeholder: "value",
        onChange: (v) => onChange({ value: v === "true" }),
        triggerAriaLabel: "Value",
        className: "w-20 shrink-0"
      }
    ) : /* @__PURE__ */ jsx(
      Input,
      {
        "aria-label": "Value",
        autoFocus: draft,
        value: text2,
        placeholder: rule.op === "in" ? "a, b, c" : field?.values.slice(0, 2).join(", ") || "value",
        onChange: (e) => setText(e.target.value),
        onBlur: commitText,
        onKeyDown: (e) => {
          if (e.key === "Enter") commitText();
          if (e.key === "Escape") setText(valueText(rule.value));
        },
        className: "h-7 w-24 shrink-0 font-mono text-xs"
      }
    ),
    /* @__PURE__ */ jsx(Button, { variant: "ghost", size: "icon-xs", "aria-label": draft ? "Discard rule" : `Remove rule ${label}`, onClick: onRemove, children: /* @__PURE__ */ jsx(X, {}) })
  ] });
}
function HiddenViewPanel({
  canvas,
  layerId = "graph",
  focusZoom = 2,
  selectBehaviourId = "click-select"
}) {
  const layer = canvas?.layers.get(layerId) ?? void 0;
  const store = layer?.store;
  const select2 = selectBehaviourId != null ? canvas?.behaviours.get(selectBehaviourId) : void 0;
  const [parked, setParked] = useState(() => ({ nodes: /* @__PURE__ */ new Set(), edges: /* @__PURE__ */ new Set() }));
  useEffect(() => {
    if (!store) {
      setParked({ nodes: /* @__PURE__ */ new Set(), edges: /* @__PURE__ */ new Set() });
      return;
    }
    const reconcile = () => setParked((prev) => {
      const nodes2 = /* @__PURE__ */ new Set();
      for (const id of prev.nodes) if (store.hasNode(id)) nodes2.add(id);
      for (const id of store.hiddenNodes()) nodes2.add(id);
      const edges2 = /* @__PURE__ */ new Set();
      for (const id of prev.edges) if (store.hasEdge(id)) edges2.add(id);
      for (const id of store.hiddenEdges()) edges2.add(id);
      return { nodes: nodes2, edges: edges2 };
    });
    reconcile();
    const unsubs = [
      store.events.on("node:visibility", reconcile),
      store.events.on("edge:visibility", reconcile),
      store.events.on("node:remove", reconcile),
      store.events.on("edge:remove", reconcile)
    ];
    return () => {
      for (const off of unsubs) off();
    };
  }, [store]);
  const focusNode = (id) => {
    layer?.focusNode(id, { zoom: focusZoom, includeHidden: true });
    select2?.select(id, "shape");
  };
  const focusEdge = (id) => {
    layer?.focusEdges([id], { includeHidden: true });
    select2?.select(id, "connector");
  };
  const toggleNode = (id) => store?.isNodeHidden(id) ? layer?.showNode(id) : layer?.hideNode(id);
  const toggleEdge = (id) => store?.isEdgeHidden(id) ? layer?.showEdge(id) : layer?.hideEdge(id);
  const removeNodeFromHidden = (id) => {
    layer?.showNode(id);
    setParked((prev) => {
      if (!prev.nodes.has(id)) return prev;
      const nodes2 = new Set(prev.nodes);
      nodes2.delete(id);
      return { nodes: nodes2, edges: prev.edges };
    });
  };
  const removeEdgeFromHidden = (id) => {
    layer?.showEdge(id);
    setParked((prev) => {
      if (!prev.edges.has(id)) return prev;
      const edges2 = new Set(prev.edges);
      edges2.delete(id);
      return { nodes: prev.nodes, edges: edges2 };
    });
  };
  const showAll = () => layer?.showAllHidden();
  const nodes = [...parked.nodes];
  const edges = [...parked.edges];
  const empty = nodes.length === 0 && edges.length === 0;
  const anyHidden = nodes.some((id) => store?.isNodeHidden(id)) || edges.some((id) => store?.isEdgeHidden(id));
  return /* @__PURE__ */ jsxs("div", { className: "flex h-full flex-col gap-2 overflow-y-auto p-2 text-base", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-2", children: [
      /* @__PURE__ */ jsxs("span", { className: "text-muted-foreground text-sm", children: [
        nodes.length,
        " node(s) \xB7 ",
        edges.length,
        " edge(s)"
      ] }),
      /* @__PURE__ */ jsx(Button, { variant: "outline", size: "sm", disabled: !anyHidden, onClick: showAll, children: "Show all" })
    ] }),
    empty ? /* @__PURE__ */ jsx("p", { className: "text-muted-foreground px-1 text-sm", children: "Nothing hidden \u2014 right-click an element to Hide it." }) : /* @__PURE__ */ jsxs("ul", { className: "flex flex-col gap-0.5", children: [
      nodes.map((id) => {
        const hidden = !!store?.isNodeHidden(id);
        return (
          // Row is inert — only the ⊹ (focus) / eye (toggle) / ✕ (remove) buttons act.
          /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-2 px-2 py-1", children: [
            /* @__PURE__ */ jsx(Circle, { className: "h-3 w-3 shrink-0 text-muted-foreground/70" }),
            /* @__PURE__ */ jsxs("span", { className: "min-w-0 flex-1 truncate", children: [
              "node \xB7 ",
              id
            ] }),
            /* @__PURE__ */ jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                onClick: () => focusNode(id),
                title: `Focus & select node ${id}`,
                className: "h-6 w-6 shrink-0",
                children: /* @__PURE__ */ jsx(Crosshair, { className: "h-3.5 w-3.5 text-muted-foreground/70" })
              }
            ),
            /* @__PURE__ */ jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                onClick: () => toggleNode(id),
                title: hidden ? `Show node ${id}` : `Hide node ${id}`,
                className: "h-6 w-6 shrink-0",
                children: hidden ? /* @__PURE__ */ jsx(Eye, { className: "h-3.5 w-3.5 text-muted-foreground/70" }) : /* @__PURE__ */ jsx(EyeOff, { className: "h-3.5 w-3.5 text-muted-foreground/70" })
              }
            ),
            /* @__PURE__ */ jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                onClick: () => removeNodeFromHidden(id),
                title: `Remove node ${id} from the list`,
                className: "h-6 w-6 shrink-0",
                children: /* @__PURE__ */ jsx(X, { className: "h-3.5 w-3.5 text-muted-foreground/70" })
              }
            )
          ] }, `n:${id}`)
        );
      }),
      edges.map((id) => {
        const hidden = !!store?.isEdgeHidden(id);
        return /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-2 px-2 py-1", children: [
          /* @__PURE__ */ jsx(ArrowRight, { className: "h-3 w-3 shrink-0 text-muted-foreground/70" }),
          /* @__PURE__ */ jsxs("span", { className: "min-w-0 flex-1 truncate", children: [
            "edge \xB7 ",
            id
          ] }),
          /* @__PURE__ */ jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              onClick: () => focusEdge(id),
              title: `Focus & select edge ${id}`,
              className: "h-6 w-6 shrink-0",
              children: /* @__PURE__ */ jsx(Crosshair, { className: "h-3.5 w-3.5 text-muted-foreground/70" })
            }
          ),
          /* @__PURE__ */ jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              onClick: () => toggleEdge(id),
              title: hidden ? `Show edge ${id}` : `Hide edge ${id}`,
              className: "h-6 w-6 shrink-0",
              children: hidden ? /* @__PURE__ */ jsx(Eye, { className: "h-3.5 w-3.5 text-muted-foreground/70" }) : /* @__PURE__ */ jsx(EyeOff, { className: "h-3.5 w-3.5 text-muted-foreground/70" })
            }
          ),
          /* @__PURE__ */ jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              onClick: () => removeEdgeFromHidden(id),
              title: `Remove edge ${id} from the list`,
              className: "h-6 w-6 shrink-0",
              children: /* @__PURE__ */ jsx(X, { className: "h-3.5 w-3.5 text-muted-foreground/70" })
            }
          )
        ] }, `e:${id}`);
      })
    ] })
  ] });
}
function FindInCanvasViewPanel({ canvas, layerId = "graph", ...rest }) {
  const layer = canvas?.layers.get(layerId) ?? void 0;
  if (!canvas || !layer) return /* @__PURE__ */ jsx(EmptyState, { title: "No graph here", description: "Find needs a graph layer." });
  return /* @__PURE__ */ jsx(FindBody, { canvas, layer, ...rest });
}
function FindBody({
  canvas,
  layer,
  focusZoom = 2,
  selectBehaviourId = "click-select",
  defaultQuery = "",
  maxResults = 50,
  onClose,
  className
}) {
  const [query, setQuery] = useState(defaultQuery);
  const [current, setCurrent] = useState(0);
  const [visited, setVisited] = useState(false);
  const [rev, setRev] = useState(0);
  useEffect(() => {
    const store = layer.store;
    let frame2 = 0;
    const bump = () => {
      if (frame2) return;
      frame2 = requestAnimationFrame(() => {
        frame2 = 0;
        setRev((r) => r + 1);
      });
    };
    const offs = ["node:add", "node:remove", "node:update", "node:visibility"].map((ev) => store.events.on(ev, bump));
    return () => {
      for (const off of offs) off();
      if (frame2) cancelAnimationFrame(frame2);
    };
  }, [layer]);
  const matches = useMemo(() => {
    return findNodes(layer.store, query);
  }, [layer, query, rev]);
  const drawn = useMemo(() => matches.filter((m) => m.drawn), [matches]);
  const at = drawn.length === 0 ? -1 : Math.min(current, drawn.length - 1);
  const go = (index) => {
    const match = drawn[index];
    if (!match) return;
    setCurrent(index);
    setVisited(true);
    layer.focusNode(match.id, { zoom: focusZoom });
    canvas.behaviours.get(selectBehaviourId)?.select(match.id, "shape");
  };
  const onKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose?.();
      return;
    }
    if (e.key !== "Enter" || drawn.length === 0) return;
    e.preventDefault();
    if (!visited) go(at);
    else go((at + (e.shiftKey ? drawn.length - 1 : 1)) % drawn.length);
  };
  const listed = matches.slice(0, maxResults);
  const more = matches.length - listed.length;
  return /* @__PURE__ */ jsxs("div", { className: cn("flex flex-col gap-2", className), children: [
    /* @__PURE__ */ jsxs("div", { className: "relative flex items-center", children: [
      /* @__PURE__ */ jsx(Search, { className: "text-muted-foreground pointer-events-none absolute left-2 size-3.5", "aria-hidden": "true" }),
      /* @__PURE__ */ jsx(
        Input,
        {
          "aria-label": "Find",
          autoFocus: true,
          value: query,
          placeholder: "Find a node",
          onChange: (e) => {
            setQuery(e.target.value);
            setCurrent(0);
            setVisited(false);
          },
          onKeyDown,
          className: "h-8 pr-16 pl-7"
        }
      ),
      query.trim() !== "" && /* @__PURE__ */ jsx("span", { className: "text-muted-foreground pointer-events-none absolute right-2 text-xs", role: "status", children: drawn.length === 0 ? "none" : `${at + 1} of ${drawn.length}` })
    ] }),
    query.trim() !== "" && matches.length === 0 && /* @__PURE__ */ jsxs("p", { className: "text-muted-foreground px-1 text-sm", children: [
      "Nothing on this board matches \u201C",
      query.trim(),
      "\u201D."
    ] }),
    listed.length > 0 && /* @__PURE__ */ jsx("ul", { className: "flex flex-col", "aria-label": "Matches", children: listed.map((m) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(MatchRow, { match: m, current: m.drawn && drawn[at]?.id === m.id, onPick: () => go(drawn.findIndex((d) => d.id === m.id)) }) }, m.id)) }),
    more > 0 && /* @__PURE__ */ jsxs("p", { className: "text-muted-foreground px-1 text-xs", children: [
      "and ",
      more.toLocaleString(),
      " more \u2014 type more to narrow"
    ] }),
    /* @__PURE__ */ jsx("p", { className: "text-muted-foreground px-1 text-xs", children: "\u21B5 centres on the next \xB7 \u21E7\u21B5 the previous \xB7 Esc closes" })
  ] });
}
function MatchRow({ match, current, onPick }) {
  const detail = match.rank === 3 ? `${match.matchedField}: ${match.matchedValue}` : match.id !== match.name ? match.id : null;
  const body = /* @__PURE__ */ jsxs(Fragment$1, { children: [
    /* @__PURE__ */ jsxs("span", { className: "min-w-0 flex-1 truncate", children: [
      match.name,
      detail && /* @__PURE__ */ jsxs("span", { className: "text-muted-foreground", children: [
        " \xB7 ",
        detail
      ] })
    ] }),
    match.drawn ? /* @__PURE__ */ jsx(Badge, { variant: "outline", size: "xs", className: "shrink-0 font-mono", children: match.type }) : /* @__PURE__ */ jsx("span", { className: "text-muted-foreground shrink-0 text-xs", children: "not on this board" })
  ] });
  if (!match.drawn) {
    return /* @__PURE__ */ jsx("div", { className: "text-muted-foreground flex h-8 items-center gap-2 px-2 text-sm", children: body });
  }
  return /* @__PURE__ */ jsx(
    "button",
    {
      type: "button",
      "aria-current": current || void 0,
      onClick: onPick,
      className: cn("hover:bg-muted flex h-8 w-full items-center gap-2 rounded-md px-2 text-left text-sm", current && "bg-primary/15 text-primary"),
      children: body
    }
  );
}
var FOCUS_ZOOM = 2;
var DEFAULT_SHOWN = 15;
var REVEAL_STEP = 15;
var NAME_KEYS = ["name", "title", "label", "displayName", "id"];
function elementLabel(data, fallback) {
  if (data && typeof data === "object") {
    const rec = data;
    for (const key of NAME_KEYS) {
      const v = rec[key];
      if (typeof v === "string" && v.trim()) return v;
      if (typeof v === "number") return String(v);
    }
  }
  return fallback;
}
var ACTIVE_ROW_CLASSES = ["bg-accent", "text-accent-foreground"];
function RowContent({
  icon: icon2,
  label,
  trailing,
  muted,
  menuTarget
}) {
  return /* @__PURE__ */ jsxs(
    "div",
    {
      className: "flex min-w-0 flex-1 select-none items-center gap-2",
      "data-menu-kind": menuTarget?.kind,
      "data-menu-id": menuTarget?.id,
      children: [
        icon2,
        /* @__PURE__ */ jsx(
          "span",
          {
            title: label,
            className: `min-w-0 flex-1 truncate text-left ${muted ? "text-muted-foreground/50 line-through" : ""}`,
            children: label
          }
        ),
        trailing
      ]
    }
  );
}
function VisibilityToggle({
  visible,
  label,
  onToggle
}) {
  const Icon = visible ? Eye : EyeOff;
  return (
    // A role="button" span (not a real <button>) — this sits inside TreeItem's
    // row <button>, where nested interactive <button>s would be invalid markup.
    /* @__PURE__ */ jsx(
      "span",
      {
        role: "button",
        tabIndex: 0,
        "aria-label": `${visible ? "Hide" : "Show"} ${label} layer`,
        title: visible ? "Hide layer" : "Show layer",
        onClick: (e) => {
          e.stopPropagation();
          onToggle();
        },
        onKeyDown: (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            e.stopPropagation();
            onToggle();
          }
        },
        className: `grid h-5 w-5 shrink-0 place-items-center rounded hover:bg-accent ${visible ? "text-foreground" : "text-muted-foreground/60"}`,
        children: /* @__PURE__ */ jsx(Icon, { className: "h-3.5 w-3.5" })
      }
    )
  );
}
function IconToggle({
  icon: Icon,
  muted,
  ariaLabel,
  title,
  onToggle
}) {
  return /* @__PURE__ */ jsx(
    "span",
    {
      role: "button",
      tabIndex: 0,
      "aria-label": ariaLabel,
      title,
      onClick: (e) => {
        e.stopPropagation();
        onToggle();
      },
      onKeyDown: (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          e.stopPropagation();
          onToggle();
        }
      },
      className: `grid h-5 w-5 shrink-0 place-items-center rounded hover:bg-accent ${muted ? "text-muted-foreground/60" : "text-foreground"}`,
      children: /* @__PURE__ */ jsx(Icon, { className: "h-3.5 w-3.5" })
    }
  );
}
function groupByType(entries, opts) {
  const { prefix, kind, typeIcon, leafIcon, labelOf: labelOf2, isHidden, forceHidden, ctx } = opts;
  const counts = /* @__PURE__ */ new Map();
  const samples = /* @__PURE__ */ new Map();
  let total = 0;
  for (const el of entries) {
    total += 1;
    const type = el.type ?? "(untyped)";
    counts.set(type, (counts.get(type) ?? 0) + 1);
    let bucket = samples.get(type);
    if (!bucket) {
      bucket = [];
      samples.set(type, bucket);
    }
    if (bucket.length < ctx.limitFor(`${prefix}:${type}`)) bucket.push(el);
  }
  const TypeIcon = typeIcon;
  const LeafIcon = leafIcon;
  const groups = [...counts.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([type, count2]) => {
    const key = `${prefix}:${type}`;
    const shown = samples.get(type) ?? [];
    const children = shown.map((el) => {
      const id = String(el.id);
      const hidden = isHidden(el) || forceHidden;
      return {
        id: `${key}:${id}`,
        label: "",
        icon: /* @__PURE__ */ jsx(
          RowContent,
          {
            icon: hidden ? /* @__PURE__ */ jsx(EyeOff, { className: "h-3 w-3 shrink-0 text-muted-foreground/50" }) : /* @__PURE__ */ jsx(LeafIcon, { className: "h-3 w-3 shrink-0 text-muted-foreground/70" }),
            label: labelOf2(el),
            muted: hidden,
            menuTarget: { kind, id }
          }
        ),
        onClick: () => ctx.onLeafClick(kind, id)
      };
    });
    const remaining = count2 - children.length;
    if (remaining > 0) {
      children.push({
        id: `${key}:__more`,
        label: "",
        icon: /* @__PURE__ */ jsx(
          RowContent,
          {
            icon: /* @__PURE__ */ jsx(MoreHorizontal, { className: "h-3 w-3 shrink-0 text-muted-foreground/50" }),
            label: remaining <= REVEAL_STEP ? `Show ${remaining} more` : `Show ${REVEAL_STEP} more of ${remaining}`,
            muted: forceHidden
          }
        ),
        onClick: () => ctx.onReveal(key)
      });
    }
    return {
      id: key,
      label: "",
      icon: /* @__PURE__ */ jsx(
        RowContent,
        {
          icon: /* @__PURE__ */ jsx(TypeIcon, { className: "h-3 w-3 shrink-0 text-muted-foreground" }),
          label: `${type} \xB7 ${count2}`,
          muted: forceHidden
        },
        type
      ),
      children
    };
  });
  return { groups, total };
}
var LAYER_META = {
  graph: { label: "Graph", icon: Network },
  background: { label: "Background", icon: Image },
  minimap: { label: "Minimap", icon: Map$1 }
};
function buildGroupsSection(layer, store, ctx, forceHidden) {
  const groupIds = [];
  for (const n of store.nodes()) {
    if (layer.isGroupNode(n)) groupIds.push(String(n.id));
  }
  if (groupIds.length === 0) return null;
  groupIds.sort((a, b) => a.localeCompare(b));
  const groupRows = groupIds.map((gid) => {
    const gnode = store.getNode(gid);
    const gLabel = elementLabel(gnode?.data, gid);
    const frameHidden = layer.isGroupHidden(gid);
    let allHidden = frameHidden;
    if (frameHidden) {
      for (const descId of store.descendantsOf(gid)) {
        if (!store.isNodeHidden(descId)) {
          allHidden = false;
          break;
        }
      }
    }
    const frameMuted = frameHidden || forceHidden;
    const allMuted = allHidden || forceHidden;
    const gHidden = frameHidden || forceHidden;
    const memberRows = [];
    for (const mid of store.childrenOf(gid)) {
      const id = String(mid);
      const m = store.getNode(id);
      const hidden = store.isNodeHidden(id) || forceHidden;
      memberRows.push({
        id: `graph:group:${gid}:member:${id}`,
        label: "",
        icon: /* @__PURE__ */ jsx(
          RowContent,
          {
            icon: hidden ? /* @__PURE__ */ jsx(EyeOff, { className: "h-3 w-3 shrink-0 text-muted-foreground/50" }) : /* @__PURE__ */ jsx(Circle, { className: "h-3 w-3 shrink-0 text-muted-foreground/70" }),
            label: elementLabel(m?.data, id),
            muted: hidden,
            menuTarget: { kind: "node", id }
          }
        ),
        onClick: () => ctx.onLeafClick("node", id)
      });
    }
    return {
      id: `graph:group:${gid}`,
      label: "",
      icon: /* @__PURE__ */ jsx(
        RowContent,
        {
          icon: gHidden ? /* @__PURE__ */ jsx(EyeOff, { className: "h-3 w-3 shrink-0 text-muted-foreground/50" }) : /* @__PURE__ */ jsx(Boxes, { className: "h-3 w-3 shrink-0 text-muted-foreground/70" }),
          label: gLabel,
          muted: gHidden,
          menuTarget: { kind: "group", id: gid },
          trailing: /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-0.5", children: [
            /* @__PURE__ */ jsx(
              IconToggle,
              {
                icon: Frame,
                muted: frameMuted,
                ariaLabel: `${frameHidden ? "Show" : "Hide"} ${gLabel} group frame only`,
                title: frameHidden ? "Show group frame" : "Hide group frame only",
                onToggle: () => {
                  if (frameHidden) layer.showNode(gid);
                  else layer.hideNode(gid);
                  ctx.refresh();
                }
              }
            ),
            /* @__PURE__ */ jsx(
              IconToggle,
              {
                icon: allMuted ? EyeOff : Eye,
                muted: allMuted,
                ariaLabel: `${allHidden ? "Show" : "Hide"} ${gLabel} group and members`,
                title: allHidden ? "Show group + members" : "Hide group + members",
                onToggle: () => {
                  if (allHidden) layer.showGroup(gid);
                  else layer.hideGroup(gid);
                  ctx.refresh();
                }
              }
            )
          ] })
        }
      ),
      children: memberRows.length > 0 ? memberRows : void 0
    };
  });
  return {
    id: "graph:groups",
    label: "",
    icon: /* @__PURE__ */ jsx(
      RowContent,
      {
        icon: /* @__PURE__ */ jsx(Boxes, { className: "h-3.5 w-3.5 shrink-0 text-muted-foreground" }),
        label: `Groups \xB7 ${groupIds.length}`,
        muted: forceHidden
      }
    ),
    children: groupRows
  };
}
function buildItems(canvas, ctx) {
  if (!canvas) return [];
  const layers = [...canvas.layers.byZOrder()].reverse();
  return layers.map((layer) => {
    const meta = LAYER_META[layer.id] ?? { label: layer.id, icon: Layers };
    const LayerIcon = meta.icon;
    let children;
    if (layer.id === "graph") {
      const graphLayer = canvas.layers.get("graph");
      const store = graphLayer?.store;
      if (store && graphLayer) {
        const forceHidden = !graphLayer.visible;
        const nodes = groupByType(recordsOnly(store.nodes()), {
          prefix: "graph:node",
          kind: "node",
          typeIcon: Circle,
          leafIcon: Circle,
          labelOf: (n) => elementLabel(n.data, String(n.id)),
          isHidden: (n) => store.isNodeHidden(String(n.id)),
          forceHidden,
          ctx
        });
        const edges = groupByType(recordsOnly(store.edges()), {
          prefix: "graph:edge",
          kind: "edge",
          typeIcon: Spline,
          leafIcon: ArrowRight,
          labelOf: (e) => `${e.source} \u2192 ${e.target}`,
          isHidden: (e) => store.isEdgeHidden(String(e.id)),
          forceHidden,
          ctx
        });
        const groupsSection = buildGroupsSection(graphLayer, store, ctx, forceHidden);
        children = [
          {
            id: "graph:nodes",
            label: "",
            icon: /* @__PURE__ */ jsx(
              RowContent,
              {
                icon: /* @__PURE__ */ jsx(Circle, { className: "h-3.5 w-3.5 shrink-0 text-muted-foreground" }),
                label: `Nodes \xB7 ${nodes.total}`,
                muted: forceHidden
              }
            ),
            children: nodes.groups
          },
          {
            id: "graph:edges",
            label: "",
            icon: /* @__PURE__ */ jsx(
              RowContent,
              {
                icon: /* @__PURE__ */ jsx(Spline, { className: "h-3.5 w-3.5 shrink-0 text-muted-foreground" }),
                label: `Edges \xB7 ${edges.total}`,
                muted: forceHidden
              }
            ),
            children: edges.groups
          },
          ...groupsSection ? [groupsSection] : []
        ];
      }
    }
    return {
      id: layer.id,
      label: "",
      icon: /* @__PURE__ */ jsx(
        RowContent,
        {
          icon: /* @__PURE__ */ jsx(LayerIcon, { className: "h-4 w-4 shrink-0 text-muted-foreground" }),
          label: meta.label,
          menuTarget: { kind: "layer", id: layer.id },
          trailing: /* @__PURE__ */ jsx(
            VisibilityToggle,
            {
              visible: layer.visible,
              label: meta.label,
              onToggle: () => {
                layer.setVisible(!layer.visible);
                ctx.refresh();
              }
            }
          )
        }
      ),
      children
    };
  });
}
function graphRefs(canvas) {
  const layer = canvas?.layers.get("graph") ?? void 0;
  const select2 = canvas?.behaviours.get("click-select") ?? void 0;
  return { layer, store: layer?.store, select: select2 };
}
function selectElement(canvas, kind, id) {
  graphRefs(canvas).select?.select(id, kind === "node" ? "shape" : "connector");
}
function focusElement(canvas, kind, id) {
  const { layer, select: select2 } = graphRefs(canvas);
  if (kind === "node") {
    select2?.select(id, "shape");
    layer?.focusNode(id, { zoom: FOCUS_ZOOM });
  } else {
    select2?.select(id, "connector");
    layer?.focusEdges([id]);
  }
}
function setElementHidden(store, kind, id, hidden) {
  if (kind === "node") store.setNodeHidden(id, hidden);
  else store.setEdgeHidden(id, hidden);
}
function ContextMenuItems({
  canvas,
  target,
  refresh
}) {
  if (target.kind === "layer") {
    const layer = canvas?.layers.get(target.id);
    const visible = layer?.visible ?? true;
    return /* @__PURE__ */ jsxs(DropdownMenuContent, { align: "start", className: "w-44", children: [
      target.id === "graph" && /* @__PURE__ */ jsxs(
        DropdownMenuItem,
        {
          onSelect: () => {
            const g = canvas?.layers.get("graph");
            if (g && canvas) canvas.camera.fitContent(g.getBounds(), 80);
          },
          children: [
            /* @__PURE__ */ jsx(Crosshair, { className: "mr-2 h-4 w-4" }),
            " Focus layer"
          ]
        }
      ),
      /* @__PURE__ */ jsx(
        DropdownMenuItem,
        {
          onSelect: () => {
            layer?.setVisible(!layer.visible);
            refresh();
          },
          children: visible ? /* @__PURE__ */ jsxs(Fragment$1, { children: [
            /* @__PURE__ */ jsx(EyeOff, { className: "mr-2 h-4 w-4" }),
            " Hide layer"
          ] }) : /* @__PURE__ */ jsxs(Fragment$1, { children: [
            /* @__PURE__ */ jsx(Eye, { className: "mr-2 h-4 w-4" }),
            " Show layer"
          ] })
        }
      )
    ] });
  }
  if (target.kind === "group") {
    const layer = graphRefs(canvas).layer;
    const gid = target.id;
    const gHidden = layer?.isGroupHidden(gid) ?? false;
    return /* @__PURE__ */ jsxs(DropdownMenuContent, { align: "start", className: "w-52", children: [
      /* @__PURE__ */ jsxs(DropdownMenuItem, { onSelect: () => layer?.focusNode(gid, { zoom: FOCUS_ZOOM }), children: [
        /* @__PURE__ */ jsx(Crosshair, { className: "mr-2 h-4 w-4" }),
        " Focus on group"
      ] }),
      /* @__PURE__ */ jsx(DropdownMenuSeparator, {}),
      gHidden ? /* @__PURE__ */ jsxs(Fragment$1, { children: [
        /* @__PURE__ */ jsxs(DropdownMenuItem, { onSelect: () => {
          layer?.showNode(gid);
          refresh();
        }, children: [
          /* @__PURE__ */ jsx(Eye, { className: "mr-2 h-4 w-4" }),
          " Show group only"
        ] }),
        /* @__PURE__ */ jsxs(DropdownMenuItem, { onSelect: () => {
          layer?.showGroup(gid);
          refresh();
        }, children: [
          /* @__PURE__ */ jsx(Eye, { className: "mr-2 h-4 w-4" }),
          " Show group + members"
        ] })
      ] }) : /* @__PURE__ */ jsxs(Fragment$1, { children: [
        /* @__PURE__ */ jsxs(DropdownMenuItem, { onSelect: () => {
          layer?.hideNode(gid);
          refresh();
        }, children: [
          /* @__PURE__ */ jsx(EyeOff, { className: "mr-2 h-4 w-4" }),
          " Hide group only"
        ] }),
        /* @__PURE__ */ jsxs(DropdownMenuItem, { onSelect: () => {
          layer?.hideGroup(gid);
          refresh();
        }, children: [
          /* @__PURE__ */ jsx(EyeOff, { className: "mr-2 h-4 w-4" }),
          " Hide group + members"
        ] })
      ] })
    ] });
  }
  const { kind, id } = target;
  const store = graphRefs(canvas).store;
  const hidden = kind === "node" ? store?.isNodeHidden(id) ?? false : store?.isEdgeHidden(id) ?? false;
  const noun = kind === "node" ? "node" : "edge";
  return /* @__PURE__ */ jsxs(DropdownMenuContent, { align: "start", className: "w-44", children: [
    /* @__PURE__ */ jsxs(DropdownMenuItem, { onSelect: () => focusElement(canvas, kind, id), children: [
      /* @__PURE__ */ jsx(Crosshair, { className: "mr-2 h-4 w-4" }),
      " Focus on ",
      noun
    ] }),
    /* @__PURE__ */ jsxs(DropdownMenuItem, { onSelect: () => selectElement(canvas, kind, id), children: [
      /* @__PURE__ */ jsx(MousePointer2, { className: "mr-2 h-4 w-4" }),
      " Select ",
      noun
    ] }),
    /* @__PURE__ */ jsx(DropdownMenuSeparator, {}),
    /* @__PURE__ */ jsx(
      DropdownMenuItem,
      {
        onSelect: () => {
          if (!store) return;
          setElementHidden(store, kind, id, !hidden);
          refresh();
        },
        children: hidden ? /* @__PURE__ */ jsxs(Fragment$1, { children: [
          /* @__PURE__ */ jsx(Eye, { className: "mr-2 h-4 w-4" }),
          " Show ",
          noun
        ] }) : /* @__PURE__ */ jsxs(Fragment$1, { children: [
          /* @__PURE__ */ jsx(EyeOff, { className: "mr-2 h-4 w-4" }),
          " Hide ",
          noun
        ] })
      }
    )
  ] });
}
function LayersViewPanel({ canvas: explicit }) {
  const contextCanvas = useContext(GraphCanvasContext);
  const canvas = explicit ?? contextCanvas;
  const [rev, bumpRev] = useReducer((n) => n + 1, 0);
  const [menu, setMenu] = useState(null);
  const activeRowRef = useRef(null);
  const clearActiveRow = useCallback(() => {
    activeRowRef.current?.classList.remove(...ACTIVE_ROW_CLASSES);
    activeRowRef.current = null;
  }, []);
  const handleContextMenu = useCallback(
    (e) => {
      e.preventDefault();
      clearActiveRow();
      const row = e.target.closest("button");
      const holder = row?.querySelector("[data-menu-id]");
      const kind = holder?.dataset.menuKind;
      const id = holder?.dataset.menuId;
      if (!row || !kind || !id) {
        setMenu(null);
        return;
      }
      row.classList.add(...ACTIVE_ROW_CLASSES);
      activeRowRef.current = row;
      setMenu({
        x: e.clientX,
        y: e.clientY,
        target: { kind, id }
      });
    },
    [clearActiveRow]
  );
  const onLeafClick = useCallback(
    (kind, id) => selectElement(canvas, kind, id),
    [canvas]
  );
  const shownRef = useRef(/* @__PURE__ */ new Map());
  const limitFor = useCallback(
    (typeKey) => shownRef.current.get(typeKey) ?? DEFAULT_SHOWN,
    []
  );
  const reveal = useCallback((typeKey) => {
    const cur = shownRef.current.get(typeKey) ?? DEFAULT_SHOWN;
    shownRef.current.set(typeKey, cur + REVEAL_STEP);
    bumpRev();
  }, []);
  const frameRef = useRef(null);
  const scheduleRebuild = useCallback(() => {
    if (frameRef.current !== null) return;
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = null;
      bumpRev();
    });
  }, []);
  useEffect(() => {
    if (!canvas) return;
    const graph = canvas.layers.get("graph");
    const store = graph?.store;
    const unsubs = [];
    if (store) {
      const storeEvents = [
        "node:add",
        "node:remove",
        "edge:add",
        "edge:remove",
        "node:visibility",
        "edge:visibility"
      ];
      for (const ev of storeEvents) unsubs.push(store.events.on(ev, scheduleRebuild));
    }
    if (graph) unsubs.push(graph.events.on("data:changed", scheduleRebuild));
    if (graph) unsubs.push(graph.events.on("group:visibility", scheduleRebuild));
    unsubs.push(canvas.events.on("scene:layer:visibilitychange", scheduleRebuild));
    unsubs.push(canvas.events.on("scene:layer:add", scheduleRebuild));
    scheduleRebuild();
    return () => {
      for (const off of unsubs) off();
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }
    };
  }, [canvas, scheduleRebuild]);
  const ctx = useMemo(
    () => ({ limitFor, onReveal: reveal, onLeafClick, refresh: bumpRev }),
    [limitFor, reveal, onLeafClick]
  );
  const items = useMemo(() => buildItems(canvas, ctx), [canvas, ctx, rev]);
  return /* @__PURE__ */ jsx("div", { className: "flex h-full flex-col overflow-hidden bg-popover text-popover-foreground", children: /* @__PURE__ */ jsx("div", { className: "min-h-0 flex-1 overflow-y-auto p-2", children: items.length === 0 ? /* @__PURE__ */ jsxs("div", { className: "flex h-full flex-col items-center justify-center gap-2 px-6 text-center text-muted-foreground", children: [
    /* @__PURE__ */ jsx(Layers, { className: "h-6 w-6" }),
    /* @__PURE__ */ jsx("p", { className: "text-base", children: "No canvas layers" }),
    /* @__PURE__ */ jsx("p", { className: "text-sm", children: "Mount a canvas to see its layers." })
  ] }) : /* @__PURE__ */ jsxs("div", { onContextMenu: handleContextMenu, children: [
    /* @__PURE__ */ jsx(
      TreeView,
      {
        items,
        className: "w-full border-0 bg-transparent p-0 shadow-none"
      }
    ),
    /* @__PURE__ */ jsxs(
      DropdownMenu,
      {
        open: menu !== null,
        onOpenChange: (open) => {
          if (!open) {
            clearActiveRow();
            setMenu(null);
          }
        },
        children: [
          /* @__PURE__ */ jsx(DropdownMenuTrigger, { asChild: true, children: /* @__PURE__ */ jsx(
            "span",
            {
              "aria-hidden": true,
              className: "pointer-events-none fixed h-0 w-0",
              style: { left: menu?.x ?? 0, top: menu?.y ?? 0 }
            }
          ) }),
          menu && /* @__PURE__ */ jsx(
            ContextMenuItems,
            {
              canvas,
              target: menu.target,
              refresh: bumpRev
            }
          )
        ]
      }
    )
  ] }) }) });
}
function pinnedNodes(canvas, layer) {
  const out = [];
  for (const id of canvas.store.view.getState().definition.pinned?.[layer.id] ?? []) {
    const node = layer.store.getNode(id);
    if (node) out.push(node);
  }
  return out;
}
function PinnedViewPanel({ canvas, layerId = "graph", ...rest }) {
  const layer = canvas?.layers.get(layerId) ?? void 0;
  if (!canvas || !layer) return /* @__PURE__ */ jsx(EmptyState, { title: "No graph here", description: "Pinned nodes need a graph layer." });
  return /* @__PURE__ */ jsx(PinnedBody, { canvas, layer, layerId, ...rest });
}
function PinnedBody({ canvas, layer, layerId, focusZoom = 2, className }) {
  const store = layer.store;
  const [nodes, setNodes] = useState(() => pinnedNodes(canvas, layer));
  const args = { layerId };
  const { states: states2, run } = useCommandStates(
    [
      { command: "graph.fitPinned", args },
      { command: "graph.onlyPinned", args }
    ],
    canvas
  );
  const [fit, only] = states2;
  useEffect(() => {
    let frame2 = 0;
    const recompute = () => setNodes(pinnedNodes(canvas, layer));
    const schedule = () => {
      if (frame2) return;
      frame2 = requestAnimationFrame(() => {
        frame2 = 0;
        recompute();
      });
    };
    recompute();
    const offs = [
      store.events.on("node:add", schedule),
      store.events.on("node:remove", schedule),
      canvas.store.view.subscribe(schedule)
    ];
    return () => {
      if (frame2) cancelAnimationFrame(frame2);
      for (const off of offs) off();
    };
  }, [canvas, store, layer]);
  return /* @__PURE__ */ jsxs("div", { className: cn("flex flex-col gap-2", className), children: [
    /* @__PURE__ */ jsxs("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ jsxs(
        Button,
        {
          variant: "outline",
          size: "sm",
          disabled: !fit?.enabled,
          onClick: () => run("graph.fitPinned", args),
          className: "gap-1.5 [&_svg]:size-3.5",
          children: [
            /* @__PURE__ */ jsx(Crosshair, {}),
            " Show all pinned"
          ]
        }
      ),
      /* @__PURE__ */ jsxs(
        Button,
        {
          variant: only?.active ? "default" : "outline",
          size: "sm",
          "aria-pressed": only?.active ?? false,
          onClick: () => run("graph.onlyPinned", args),
          className: "gap-1.5 [&_svg]:size-3.5",
          children: [
            /* @__PURE__ */ jsx(Pin, {}),
            " Only pinned"
          ]
        }
      )
    ] }),
    nodes.length === 0 ? /* @__PURE__ */ jsx(EmptyState, { title: "Nothing pinned", description: "Right-click a node and choose Pin, or press P, to keep it here." }) : /* @__PURE__ */ jsx("ul", { className: "flex flex-col", children: nodes.map((node) => /* @__PURE__ */ jsxs("li", { className: "hover:bg-muted flex items-center gap-1 rounded-md pr-1", children: [
      /* @__PURE__ */ jsxs(
        "button",
        {
          type: "button",
          onClick: () => layer.focusNode(node.id, { zoom: focusZoom }),
          className: "flex min-w-0 flex-1 flex-col items-start px-2 py-1.5 text-left",
          children: [
            /* @__PURE__ */ jsx("span", { className: "w-full truncate text-sm", children: displayNameOf(node) }),
            /* @__PURE__ */ jsx("span", { className: "text-muted-foreground text-xs", children: labelOfNode(node) })
          ]
        }
      ),
      /* @__PURE__ */ jsx(
        Button,
        {
          variant: "ghost",
          size: "icon-sm",
          "aria-label": `Unpin ${displayNameOf(node)}`,
          onClick: () => run("graph.pin", { layerId, target: { kind: "node", id: node.id } }),
          children: /* @__PURE__ */ jsx(PinOff, {})
        }
      )
    ] }, node.id)) })
  ] });
}
function templateRows(layer) {
  if (!layer) return [];
  const bindings = layer.serializeDefinition().nodeTypes ?? {};
  const counts = /* @__PURE__ */ new Map();
  for (const n of layer.store.nodes()) if (n.type) counts.set(n.type, (counts.get(n.type) ?? 0) + 1);
  const names = /* @__PURE__ */ new Set([...Object.keys(bindings), ...counts.keys()]);
  return [...names].sort().map((type) => ({ type, structure: bindings[type]?.structure ?? "circle", count: counts.get(type) ?? 0 }));
}
function TemplateListViewPanel({ canvas, layerId = "graph", type, onPick, className }) {
  const layer = canvas?.layers.get(layerId) ?? void 0;
  const [rows, setRows] = useState(() => templateRows(layer));
  useEffect(() => {
    setRows(templateRows(layer));
    if (!canvas) return;
    return canvas.store.view.subscribe(() => setRows(templateRows(layer)));
  }, [canvas, layer]);
  if (rows.length === 0) return /* @__PURE__ */ jsx(EmptyState, { title: "No node types yet", className });
  const current = type ?? rows[0].type;
  return /* @__PURE__ */ jsx("ul", { className: cn("flex flex-col gap-0.5 p-2 text-sm", className), children: rows.map((row) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs(
    "button",
    {
      type: "button",
      "aria-current": row.type === current,
      onClick: () => onPick?.(row.type),
      className: cn(
        "hover:bg-accent flex w-full items-baseline gap-2 rounded-md px-2 py-1.5 text-left",
        row.type === current && "bg-accent"
      ),
      children: [
        /* @__PURE__ */ jsx("span", { className: "min-w-0 flex-1 truncate font-medium", children: row.type }),
        /* @__PURE__ */ jsx("span", { className: "text-muted-foreground shrink-0 text-xs", children: row.structure }),
        /* @__PURE__ */ jsx("span", { className: "text-muted-foreground shrink-0 text-xs tabular-nums", children: row.count })
      ]
    }
  ) }, row.type)) });
}

// src/shared/colors.ts
var COLOR_PRESETS = [
  { label: "Slate", value: "#9ca3af" },
  { label: "Red", value: "#ef4444" },
  { label: "Amber", value: "#f59e0b" },
  { label: "Emerald", value: "#10b981" },
  { label: "Blue", value: "#3b82f6" },
  { label: "Violet", value: "#8b5cf6" }
];
var EMPTY = { nodeTypes: [], edgeTypes: [] };
function useDerivedSchema(canvas, { layerId = "graph", nodeTypeOf, edgeTypeOf } = {}) {
  const layer = canvas?.layers.get(layerId) ?? void 0;
  const store = layer?.store;
  const [schema, setSchema] = useState(EMPTY);
  useEffect(() => {
    if (!store) {
      setSchema(EMPTY);
      return;
    }
    let frame2 = 0;
    const recompute = () => setSchema(store.schema ?? deriveSchema(store, { nodeTypeOf, edgeTypeOf }));
    const schedule = () => {
      if (frame2) return;
      frame2 = requestAnimationFrame(() => {
        frame2 = 0;
        recompute();
      });
    };
    recompute();
    const unsubs = [
      store.events.on("node:add", schedule),
      store.events.on("node:remove", schedule),
      store.events.on("node:update", schedule),
      store.events.on("edge:add", schedule),
      store.events.on("edge:remove", schedule),
      store.events.on("edge:update", schedule),
      store.events.on("schema", schedule)
    ];
    return () => {
      if (frame2) cancelAnimationFrame(frame2);
      for (const off of unsubs) off();
    };
  }, [store, nodeTypeOf, edgeTypeOf]);
  return schema;
}

// src/shared/color.ts
function numberToHex(n) {
  if (n === void 0 || Number.isNaN(n)) return "#000000";
  const clamped = Math.max(0, Math.min(16777215, Math.floor(n)));
  return "#" + clamped.toString(16).padStart(6, "0");
}
function hexToNumber(hex2) {
  const stripped = hex2.startsWith("#") ? hex2.slice(1) : hex2;
  const parsed = Number.parseInt(stripped, 16);
  return Number.isNaN(parsed) ? 0 : parsed;
}

// src/view-panels/styling/useApplyTypeStyling.ts
var EDGE_DASH = [6, 4];
function useApplyTypeStyling(canvas, layerId, patch, enabled) {
  const layer = canvas?.layers.get(layerId) ?? void 0;
  const before = useRef(null);
  useEffect(() => {
    if (!layer || !enabled) return;
    if (before.current?.layer !== layer) {
      const node2 = layer.nodeDefaults ?? {};
      const edge = layer.edgeDefaults ?? {};
      before.current = {
        layer,
        node: { bgFill: node2["bgFill"], size: node2["size"], labelText: node2["labelText"] },
        edge: { strokeColor: edge["strokeColor"], strokeWidth: edge["strokeWidth"], strokeDashArray: edge["strokeDashArray"] },
        owned: /* @__PURE__ */ new Set()
      };
    }
    const prior = before.current;
    const nodeTypes = patch.nodeTypes ?? {};
    const edgeTypes = patch.edgeTypes ?? {};
    const styles = (types, key) => Object.values(types).some((t) => t[key] !== void 0);
    const take = (out, scope, field, styled, resolver) => {
      const key = `${scope}.${field}`;
      if (styled) {
        out[field] = resolver;
        prior.owned.add(key);
      } else if (prior.owned.delete(key)) {
        out[field] = prior[scope][field];
      }
    };
    const anyLabelKey = Object.values(nodeTypes).some((s) => s.labelKey);
    const node = {};
    take(node, "node", "bgFill", styles(nodeTypes, "color"), (n) => {
      const color = nodeTypes[n.type]?.color;
      return color ? hexToNumber(color) : resolveField(prior.node["bgFill"], n);
    });
    take(
      node,
      "node",
      "size",
      styles(nodeTypes, "size"),
      (n) => nodeTypes[n.type]?.size ?? resolveField(prior.node["size"], n)
    );
    if (Object.keys(node).length === 0 && !anyLabelKey) {
      applyEdges();
      return;
    }
    layer.setNodeDefaults({
      ...node,
      // Only installed once some type actually picks a key — see `anyLabelKey`.
      ...anyLabelKey ? {
        labelText: (n) => {
          const key = nodeTypes[n.type]?.labelKey;
          if (!key && prior.node["labelText"] !== void 0) {
            return resolveField(prior.node["labelText"], n);
          }
          const value = readValueKey(n, key ?? "id");
          return value === void 0 || value === null ? void 0 : String(value);
        }
      } : {}
    });
    applyEdges();
    function applyEdges() {
      const edge = {};
      take(edge, "edge", "strokeColor", styles(edgeTypes, "color"), (e) => {
        const color = edgeTypes[e.type]?.color;
        return color ? hexToNumber(color) : resolveField(prior.edge["strokeColor"], e);
      });
      take(
        edge,
        "edge",
        "strokeWidth",
        styles(edgeTypes, "width"),
        (e) => edgeTypes[e.type]?.width ?? resolveField(prior.edge["strokeWidth"], e)
      );
      take(
        edge,
        "edge",
        "strokeDashArray",
        styles(edgeTypes, "dashed"),
        (e) => edgeTypes[e.type]?.dashed ? EDGE_DASH : resolveField(prior.edge["strokeDashArray"], e)
      );
      if (Object.keys(edge).length > 0) layer.setEdgeDefaults(edge);
    }
  }, [layer, enabled, JSON.stringify(patch)]);
}
var TYPE_PALETTE = [3900150, 15680580, 16096779, 1096065, 9133302, 440020, 15485081, 15381256];
var UNSET = "rgb(1, 2, 3)";
var UNSET_NUMBER = 66051;
function typeColor(name) {
  const slot2 = colorSlotByString(name);
  const live = readCssColor(dataVar(slot2, UNSET));
  return live !== void 0 && live !== UNSET_NUMBER ? live : TYPE_PALETTE[slot2 - 1];
}
var SCHEMA_NODE_ID_PREFIX = "type:";
function simpleNodeStyle(t) {
  return {
    shape: { kind: "circle", radius: 16 },
    bgFill: typeColor(t.name),
    bgStrokeWidth: 1.5,
    labelText: `${t.name} (${t.count})`,
    labelPlacement: "bottom",
    labelOffsetY: 6,
    labelFontSize: 12
  };
}
function tableNodeStyle(t) {
  const shape = schemaTableCard({
    label: `${t.name} \xB7 ${t.count}`,
    header: typeColor(t.name),
    fields: t.properties.map((p) => ({ name: p.name, type: p.type }))
  });
  return { shape };
}
function schemaToMetaGraph(schema, { nodeMode = "simple", edgeRouting = "straight" } = {}) {
  const n = schema.nodeTypes.length;
  const radius = Math.max(180, n * 45);
  const nodes = schema.nodeTypes.map((t, i2) => {
    const angle = 2 * Math.PI * i2 / Math.max(1, n);
    return {
      id: `${SCHEMA_NODE_ID_PREFIX}${t.name}`,
      type: t.name,
      data: t,
      position: { x: Math.round(Math.cos(angle) * radius), y: Math.round(Math.sin(angle) * radius) },
      style: nodeMode === "table" ? tableNodeStyle(t) : simpleNodeStyle(t)
    };
  });
  const present = new Set(nodes.map((node) => node.id));
  const edges = [];
  let i = 0;
  for (const et of schema.edgeTypes) {
    for (const c of et.connections) {
      const source = `${SCHEMA_NODE_ID_PREFIX}${c.from}`;
      const target = `${SCHEMA_NODE_ID_PREFIX}${c.to}`;
      if (!present.has(source) || !present.has(target)) continue;
      const pathType = c.from === c.to ? "loop-curve" : edgeRouting;
      edges.push({
        id: `edge:${et.name}:${i++}`,
        source,
        target,
        type: et.name,
        data: { edgeType: et.name, connection: c },
        style: {
          labelText: et.name,
          strokeWidth: 1.5,
          labelFontSize: 10,
          shape: { pathType }
        }
      });
    }
  }
  return { nodes, edges };
}

// src/view-panels/styling/utils.ts
var LABEL_DEFAULT = "__default__";
function defaultTypeColor(name) {
  return numberToHex(typeColor(name));
}
function labelKeyOptions(properties) {
  return [
    { value: "id", label: "id" },
    { value: "type", label: "type" },
    ...properties.map((p) => ({ value: `data.${p.name}`, label: `property.${p.name}` }))
  ];
}
function ColorControl({
  color,
  label,
  presets,
  onPick
}) {
  return /* @__PURE__ */ jsxs(Popover, { children: [
    /* @__PURE__ */ jsx(PopoverTrigger, { asChild: true, children: /* @__PURE__ */ jsx(
      Button,
      {
        variant: "outline",
        size: "icon",
        "aria-label": `${label} colour`,
        title: `${label} colour`,
        className: "h-6 w-8 shrink-0 p-0",
        children: /* @__PURE__ */ jsx("span", { className: "h-4 w-6 rounded-sm", style: { backgroundColor: color } })
      }
    ) }),
    /* @__PURE__ */ jsx(PopoverContent, { className: "w-auto p-2", align: "end", children: /* @__PURE__ */ jsx(ColorSwatches, { value: color, onChange: onPick, presetColors: presets }) })
  ] });
}
function StylingViewPanel({
  canvas: explicit,
  layerId = "graph",
  value,
  onChange,
  presetColors,
  sizeRange = [4, 64],
  widthRange = [0.5, 12],
  apply = true,
  emptyText = "Load some data, then style its node & edge types here.",
  className
}) {
  const contextCanvas = useContext(GraphCanvasContext);
  const canvas = explicit ?? contextCanvas;
  const schema = useDerivedSchema(canvas, { layerId });
  useApplyTypeStyling(canvas, layerId, value, apply);
  const presets = presetColors ?? [...COLOR_PRESETS];
  const setNode = (type, patch) => {
    const nodeTypes = { ...value.nodeTypes ?? {} };
    nodeTypes[type] = { ...nodeTypes[type], ...patch };
    onChange({ ...value, nodeTypes });
  };
  const setEdge = (type, patch) => {
    const edgeTypes = { ...value.edgeTypes ?? {} };
    edgeTypes[type] = { ...edgeTypes[type], ...patch };
    onChange({ ...value, edgeTypes });
  };
  const resetNode = (type) => {
    const nodeTypes = { ...value.nodeTypes ?? {} };
    delete nodeTypes[type];
    onChange({ ...value, nodeTypes });
  };
  const resetEdge = (type) => {
    const edgeTypes = { ...value.edgeTypes ?? {} };
    delete edgeTypes[type];
    onChange({ ...value, edgeTypes });
  };
  const empty = schema.nodeTypes.length === 0 && schema.edgeTypes.length === 0;
  return /* @__PURE__ */ jsx("div", { className: cn("flex h-full min-h-0 flex-col text-base", className), children: /* @__PURE__ */ jsx(ScrollArea, { className: "min-h-0 flex-1", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-4 p-2", children: [
    empty && /* @__PURE__ */ jsx("p", { className: "px-1 text-sm text-muted-foreground", children: emptyText }),
    schema.nodeTypes.length > 0 && /* @__PURE__ */ jsxs("section", { className: "flex flex-col gap-2", children: [
      /* @__PURE__ */ jsx("p", { className: "px-1 text-sm font-medium uppercase tracking-wide text-muted-foreground", children: "Node types" }),
      schema.nodeTypes.map((t) => {
        const style = value.nodeTypes?.[t.name] ?? {};
        const styled = Object.keys(style).length > 0;
        return /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-1.5 rounded-md border border-border p-2", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsx("span", { className: "min-w-0 flex-1 truncate", title: t.name, children: t.name }),
            /* @__PURE__ */ jsx("span", { className: "shrink-0 text-sm tabular-nums text-muted-foreground", children: t.count }),
            styled && /* @__PURE__ */ jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                className: "h-6 w-6 shrink-0",
                title: `Reset ${t.name} to the default styling`,
                "aria-label": `Reset ${t.name} to the default styling`,
                onClick: () => resetNode(t.name),
                children: /* @__PURE__ */ jsx(RotateCcw, { className: "h-3.5 w-3.5 text-muted-foreground/70" })
              }
            ),
            /* @__PURE__ */ jsx(
              ColorControl,
              {
                color: style.color ?? defaultTypeColor(t.name),
                label: t.name,
                presets,
                onPick: (color) => setNode(t.name, { color })
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxs(
              Select,
              {
                value: style.labelKey ?? LABEL_DEFAULT,
                onValueChange: (next) => setNode(t.name, {
                  labelKey: next === LABEL_DEFAULT ? void 0 : next
                }),
                children: [
                  /* @__PURE__ */ jsx(SelectTrigger, { triggerSize: "sm", className: "min-w-0 flex-1", "aria-label": `${t.name} label key`, children: /* @__PURE__ */ jsx(SelectValue, { placeholder: "default" }) }),
                  /* @__PURE__ */ jsxs(SelectContent, { children: [
                    /* @__PURE__ */ jsx(SelectItem, { value: LABEL_DEFAULT, children: "default" }),
                    labelKeyOptions(t.properties).map((o) => /* @__PURE__ */ jsx(SelectItem, { value: o.value, children: o.label }, o.value))
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ jsx(
              Input,
              {
                inputSize: "sm",
                type: "number",
                min: sizeRange[0],
                max: sizeRange[1],
                placeholder: "size",
                "aria-label": `${t.name} size`,
                className: "w-16 shrink-0",
                value: style.size ?? "",
                onChange: (e) => setNode(t.name, {
                  size: e.target.value ? Number(e.target.value) : void 0
                })
              }
            )
          ] })
        ] }, t.name);
      })
    ] }),
    schema.edgeTypes.length > 0 && /* @__PURE__ */ jsxs("section", { className: "flex flex-col gap-2", children: [
      /* @__PURE__ */ jsx("p", { className: "px-1 text-sm font-medium uppercase tracking-wide text-muted-foreground", children: "Edge types" }),
      schema.edgeTypes.map((t) => {
        const style = value.edgeTypes?.[t.name] ?? {};
        const styled = Object.keys(style).length > 0;
        return /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 rounded-md border border-border p-2", children: [
          /* @__PURE__ */ jsx("span", { className: "min-w-0 flex-1 truncate font-mono text-sm", title: t.name, children: t.name }),
          /* @__PURE__ */ jsx("span", { className: "shrink-0 text-sm tabular-nums text-muted-foreground", children: t.count }),
          styled && /* @__PURE__ */ jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              className: "h-6 w-6 shrink-0",
              title: `Reset ${t.name} to the default styling`,
              "aria-label": `Reset ${t.name} to the default styling`,
              onClick: () => resetEdge(t.name),
              children: /* @__PURE__ */ jsx(RotateCcw, { className: "h-3.5 w-3.5 text-muted-foreground/70" })
            }
          ),
          /* @__PURE__ */ jsx(
            Input,
            {
              inputSize: "sm",
              type: "number",
              min: widthRange[0],
              max: widthRange[1],
              step: 0.5,
              placeholder: "width",
              "aria-label": `${t.name} width`,
              className: "w-16 shrink-0",
              value: style.width ?? "",
              onChange: (e) => setEdge(t.name, {
                width: e.target.value ? Number(e.target.value) : void 0
              })
            }
          ),
          /* @__PURE__ */ jsx(
            ColorControl,
            {
              color: style.color ?? defaultTypeColor(t.name),
              label: t.name,
              presets,
              onPick: (color) => setEdge(t.name, { color })
            }
          )
        ] }, t.name);
      })
    ] })
  ] }) }) });
}

// src/editors/field-helpers.ts
var COLOR_ROLES = [
  "surface",
  "cardBg",
  "foreground",
  "heading",
  "muted",
  "accent",
  "divider",
  "stroke",
  "selectionRing",
  "hoverRing"
];
var NO_ROLE = "__none__";
var COLOR_ROLE_OPTIONS = [
  { value: NO_ROLE, label: "(none)" },
  ...COLOR_ROLES.map((r) => ({ value: r, label: r }))
];
function roleField(name, label) {
  return { name, type: "select", label, options: COLOR_ROLE_OPTIONS };
}
function asRole(value) {
  return value && value !== NO_ROLE ? value : void 0;
}
var SLOT_BINDING_FIELDS = [
  { name: "slot", type: "text", label: "Slot" },
  { name: "path", type: "text", label: "Data field", description: "Dotted path, e.g. data.name" }
];

// src/editor-panels/node-structure/fields.ts
function bindingScalarFields(structures, stylings) {
  return [
    {
      name: "structure",
      type: "select",
      label: "Structure",
      options: structures.map((s) => ({ value: s, label: s }))
    },
    {
      name: "styling",
      type: "select",
      label: "Styling",
      options: stylings.map((s) => ({ value: s, label: s }))
    }
  ];
}

// src/editor-panels/node-structure/mapping.ts
function bindingToForm(binding) {
  return {
    binding: {
      structure: binding?.structure ?? "",
      styling: binding?.styling ?? ""
    },
    bindings: Object.entries(binding?.bindings ?? {}).map(([slot2, path]) => ({ slot: slot2, path }))
  };
}
function formToBinding(values) {
  const bindings = {};
  for (const row of values.bindings ?? []) {
    const slot2 = (row.slot ?? "").trim();
    const path = (row.path ?? "").trim();
    if (slot2 && path) bindings[slot2] = path;
  }
  return {
    structure: values.binding?.structure ?? "",
    styling: values.binding?.styling ?? "",
    bindings
  };
}
function NodeStructureEditorPanel({
  defaults,
  structures,
  stylings,
  onSubmit,
  onChange,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: bindingToForm(defaults) });
  const { control, getValues, watch } = form;
  const { fields, append, remove } = useFieldArray({ control, name: "bindings" });
  const scalarFields = useMemo(
    () => bindingScalarFields(structures, stylings),
    [structures, stylings]
  );
  useEffect(() => {
    if (!onChange) return;
    const sub = watch((values) => onChange(formToBinding(values)));
    return () => sub.unsubscribe();
  }, [watch, onChange]);
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-4 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "binding", fields: scalarFields }),
    /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-2", children: [
      /* @__PURE__ */ jsx("span", { className: "text-[13px] font-semibold", children: "Field mapping" }),
      fields.map((f, i) => /* @__PURE__ */ jsxs(
        "div",
        {
          className: "flex gap-2 items-start",
          style: {
            paddingTop: i ? 8 : 0,
            borderTop: i ? "1px solid var(--border)" : void 0
          },
          children: [
            /* @__PURE__ */ jsx("div", { className: "flex-1", children: /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: `bindings.${i}`, fields: SLOT_BINDING_FIELDS }) }),
            /* @__PURE__ */ jsx(Button, { type: "button", variant: "ghost", onClick: () => remove(i), children: "Remove" })
          ]
        },
        f.id
      )),
      /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx(Button, { type: "button", variant: "outline", onClick: () => append({ slot: "", path: "" }), children: "+ Add mapping" }) })
    ] }),
    submitLabel !== null && /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(formToBinding(getValues())), children: submitLabel }) })
  ] }) });
}

// src/editor-panels/node-styling/fields.ts
var NAME_FIELD = { name: "name", type: "text", label: "Name" };
var LABEL_PLACEMENT_FIELD = {
  name: "labelPlacement",
  type: "select",
  label: "Label placement",
  options: [
    { value: "bottom", label: "Bottom" },
    { value: "center", label: "Center" },
    { value: "top", label: "Top" },
    { value: "left", label: "Left" },
    { value: "right", label: "Right" }
  ]
};
var ICON_FIELDS = [
  { name: "iconName", type: "text", label: "Icon name", description: "A key of the layer\u2019s iconSet. Empty = no icon." },
  { name: "iconSizeRatio", type: "number", label: "Icon size", min: 0.1, max: 1, step: 0.05, description: "Fraction of the shape\u2019s smaller dimension." },
  { name: "iconRotationBind", type: "text", label: "Icon rotation bind", description: "Dotted path to a number on the record, e.g. data.course. Empty = no rotation." },
  {
    name: "iconRotationUnit",
    type: "select",
    label: "Rotation unit",
    options: [
      { value: "deg", label: "Degrees (0 = north, clockwise)" },
      { value: "rad", label: "Radians" }
    ]
  },
  { name: "iconRotationOffset", type: "number", label: "Rotation offset", step: 1, description: "Added to the bound value, in the unit above." }
];
var SIMPLE_STYLING_FIELDS = [
  NAME_FIELD,
  roleField("fillRole", "Fill role"),
  roleField("strokeRole", "Stroke role"),
  { name: "strokeWidth", type: "number", label: "Stroke width", min: 0, step: 0.5 },
  { name: "fillAlpha", type: "number", label: "Fill opacity", min: 0, max: 1, step: 0.01 },
  { name: "strokeAlpha", type: "number", label: "Border opacity", min: 0, max: 1, step: 0.01 },
  roleField("labelColorRole", "Label colour role"),
  { name: "labelFontSize", type: "number", label: "Label font size", min: 1, step: 1 },
  LABEL_PLACEMENT_FIELD,
  ...ICON_FIELDS
];
var CARD_STYLING_FIELDS = [
  NAME_FIELD,
  roleField("bgRole", "Card background role"),
  roleField("accentRole", "Accent role")
];
var STYLING_SCALAR_FIELDS = [
  NAME_FIELD,
  roleField("fillRole", "Fill role"),
  roleField("strokeRole", "Stroke role"),
  { name: "strokeWidth", type: "number", label: "Stroke width", min: 0, step: 0.5 },
  { name: "fillAlpha", type: "number", label: "Fill opacity", min: 0, max: 1, step: 0.01 },
  { name: "strokeAlpha", type: "number", label: "Border opacity", min: 0, max: 1, step: 0.01 },
  roleField("bgRole", "Card background role"),
  roleField("accentRole", "Accent role"),
  roleField("labelColorRole", "Label colour role"),
  { name: "labelFontSize", type: "number", label: "Label font size", min: 1, step: 1 },
  LABEL_PLACEMENT_FIELD,
  ...ICON_FIELDS
];
var SLOT_STYLING_FIELDS = [
  { name: "slot", type: "text", label: "Slot" },
  roleField("colorRole", "Colour role"),
  { name: "fontSize", type: "number", label: "Font size", min: 1, step: 1 },
  { name: "fontWeight", type: "number", label: "Font weight", min: 100, max: 900, step: 100 },
  { name: "uppercase", type: "boolean", label: "Uppercase" }
];

// src/editor-panels/node-styling/mapping.ts
var DEFAULT_ICON_SIZE_RATIO = 0.6;
function stylingToForm(styling = { name: "" }) {
  return {
    styling: {
      name: styling.name ?? "",
      fillRole: styling.fillRole ?? NO_ROLE,
      strokeRole: styling.strokeRole ?? NO_ROLE,
      strokeWidth: styling.strokeWidth ?? 1.5,
      fillAlpha: styling.fillAlpha ?? 1,
      strokeAlpha: styling.strokeAlpha ?? 1,
      bgRole: styling.bgRole ?? NO_ROLE,
      accentRole: styling.accentRole ?? NO_ROLE,
      labelColorRole: styling.label?.colorRole ?? NO_ROLE,
      labelFontSize: styling.label?.fontSize ?? 12,
      labelPlacement: styling.label?.placement ?? "bottom",
      iconName: styling.icon?.kind === "named" ? styling.icon.name : "",
      iconSizeRatio: styling.icon?.sizeRatio ?? DEFAULT_ICON_SIZE_RATIO,
      iconRotationBind: styling.icon?.rotationBind ?? "",
      iconRotationUnit: styling.icon?.rotationUnit ?? "deg",
      iconRotationOffset: styling.icon?.rotationOffset ?? 0
    },
    slots: Object.entries(styling.slots ?? {}).map(([slot2, s]) => ({
      slot: slot2,
      colorRole: s.colorRole ?? NO_ROLE,
      fontSize: s.fontSize ?? 13,
      fontWeight: typeof s.fontWeight === "number" ? s.fontWeight : 400,
      uppercase: s.uppercase ?? false
    }))
  };
}
function formToStyling(values, base) {
  const styling = values.styling ?? {};
  const slots = values.slots ?? [];
  const out = {
    // Fields the form cannot show, carried verbatim so a save never deletes them.
    ...base?.fill !== void 0 ? { fill: base.fill } : {},
    ...base?.stroke !== void 0 ? { stroke: base.stroke } : {},
    ...base?.bg !== void 0 ? { bg: base.bg } : {},
    ...base?.accent !== void 0 ? { accent: base.accent } : {},
    ...base?.group ? { group: base.group } : {},
    ...base?.badges ? { badges: base.badges } : {},
    // An icon of a kind the form does not edit rides through verbatim.
    ...base?.icon && base.icon.kind !== "named" ? { icon: base.icon } : {},
    name: (styling.name ?? "").trim()
  };
  const iconName = (styling.iconName ?? "").trim();
  if (iconName && (!base?.icon || base.icon.kind === "named")) {
    const kept = base?.icon?.kind === "named" ? stripBinding(base.icon) : {};
    const bind = (styling.iconRotationBind ?? "").trim();
    const ratio = styling.iconSizeRatio;
    const icon2 = {
      ...kept,
      kind: "named",
      name: iconName,
      ...ratio !== void 0 && ratio !== DEFAULT_ICON_SIZE_RATIO ? { sizeRatio: ratio } : {},
      ...bind ? {
        rotationBind: bind,
        ...styling.iconRotationUnit === "rad" ? { rotationUnit: "rad" } : {},
        ...styling.iconRotationOffset ? { rotationOffset: styling.iconRotationOffset } : {}
      } : {}
    };
    out.icon = icon2;
  }
  if (styling.fillAlpha !== void 0 && styling.fillAlpha < 1) out.fillAlpha = styling.fillAlpha;
  if (styling.strokeAlpha !== void 0 && styling.strokeAlpha < 1) {
    out.strokeAlpha = styling.strokeAlpha;
  }
  if (asRole(styling.fillRole)) out.fillRole = asRole(styling.fillRole);
  if (asRole(styling.strokeRole)) {
    out.strokeRole = asRole(styling.strokeRole);
    out.strokeWidth = styling.strokeWidth;
  }
  if (asRole(styling.bgRole)) out.bgRole = asRole(styling.bgRole);
  if (asRole(styling.accentRole)) out.accentRole = asRole(styling.accentRole);
  const labelColorRole = asRole(styling.labelColorRole);
  if (labelColorRole || styling.labelFontSize) {
    out.label = {
      // Same carry-through as above, for the label typography the form omits.
      ...base?.label ?? {},
      ...labelColorRole ? { colorRole: labelColorRole } : {},
      fontSize: styling.labelFontSize,
      placement: styling.labelPlacement
    };
  }
  const slotEntries = slots.filter((s) => s.slot.trim()).map((s) => {
    const entry = { fontSize: s.fontSize, fontWeight: s.fontWeight };
    const role = asRole(s.colorRole);
    if (role) entry.colorRole = role;
    if (s.uppercase) entry.uppercase = true;
    return [s.slot.trim(), entry];
  });
  if (slotEntries.length > 0) out.slots = Object.fromEntries(slotEntries);
  return out;
}
function stripBinding(icon2) {
  const rest = { ...icon2 };
  for (const key of ["sizeRatio", "rotationBind", "rotationUnit", "rotationOffset"]) delete rest[key];
  return rest;
}
function NodeStylingEditorPanel({
  defaults,
  onSubmit,
  onChange,
  variant,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: stylingToForm(defaults) });
  const { control, getValues, watch } = form;
  const { fields, append, remove } = useFieldArray({ control, name: "slots" });
  const scalarFields = variant === "card" ? CARD_STYLING_FIELDS : variant === "simple" ? SIMPLE_STYLING_FIELDS : STYLING_SCALAR_FIELDS;
  const showSlots = variant !== "simple";
  useEffect(() => {
    if (!onChange) return;
    const sub = watch((values) => onChange(formToStyling(values, defaults)));
    return () => sub.unsubscribe();
  }, [watch, onChange]);
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-4 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "styling", fields: scalarFields }),
    showSlots && /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-2", children: [
      /* @__PURE__ */ jsx("span", { className: "text-[13px] font-semibold", children: "Slot styling" }),
      fields.map((f, i) => /* @__PURE__ */ jsxs(
        "div",
        {
          className: "flex gap-2 items-start",
          style: {
            paddingTop: i ? 8 : 0,
            borderTop: i ? "1px solid var(--border)" : void 0
          },
          children: [
            /* @__PURE__ */ jsx("div", { className: "flex-1", children: /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: `slots.${i}`, fields: SLOT_STYLING_FIELDS }) }),
            /* @__PURE__ */ jsx(Button, { type: "button", variant: "ghost", onClick: () => remove(i), children: "Remove" })
          ]
        },
        f.id
      )),
      /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx(
        Button,
        {
          type: "button",
          variant: "outline",
          onClick: () => append({ slot: "", colorRole: NO_ROLE, fontSize: 13, fontWeight: 400, uppercase: false }),
          children: "+ Add slot"
        }
      ) })
    ] }),
    submitLabel !== null && /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(formToStyling(getValues(), defaults)), children: submitLabel }) })
  ] }) });
}
var FALLBACK2 = { structure: "circle", styling: "circle", bindings: {} };
function TemplateViewPanel({ canvas, layerId = "graph", type, onSave, className }) {
  const layer = canvas?.layers.get(layerId) ?? void 0;
  const definition = layer?.serializeDefinition() ?? {};
  const [revision, setRevision] = useState(0);
  const types = useMemo(() => {
    const seen = new Set(Object.keys(definition.nodeTypes ?? {}));
    if (layer) {
      for (const n of layer.store.nodes()) if (n.type) seen.add(n.type);
    }
    return [...seen].sort();
  }, [layer, revision]);
  const [picked, setPicked] = useState(null);
  const current = type ?? picked ?? types[0] ?? null;
  const [draft, setDraft] = useState({});
  const [saving, setSaving] = useState(false);
  const snapshot = useMemo(
    () => ({
      binding: current ? definition.nodeTypes?.[current] ?? FALLBACK2 : FALLBACK2,
      stylings: { ...BUILT_IN_STYLINGS, ...definition.nodeStylingTemplates }
    }),
    // Read when the type or the revision changes — before any edit of it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [layer, current, revision]
  );
  const baseline = snapshot.binding;
  const styleName = draft.binding?.styling ?? baseline.styling;
  const styleBase = snapshot.stylings[styleName];
  const structureKind = definition.nodeStructureTemplates?.[draft.binding?.structure ?? baseline.structure]?.kind ?? BUILT_IN_STRUCTURES[draft.binding?.structure ?? baseline.structure]?.kind;
  const structures = Object.keys(definition.nodeStructureTemplates ?? BUILT_IN_STRUCTURES);
  const stylings = Object.keys(definition.nodeStylingTemplates ?? BUILT_IN_STYLINGS);
  const touched = useRef(/* @__PURE__ */ new Set());
  const patch = useCallback(
    (layers) => {
      canvas?.update({ layers: { [layerId]: layers } });
    },
    [canvas, layerId]
  );
  const onStyling = useCallback(
    (styling) => {
      setDraft((d) => ({ ...d, styling }));
      touched.current.add(styling.name);
      patch({ nodeStylingTemplates: { [styling.name]: styling } });
    },
    [patch]
  );
  const onBinding = useCallback((binding) => setDraft((d) => ({ ...d, binding })), []);
  if (!layer) return /* @__PURE__ */ jsx("p", { className: "text-muted-foreground p-3 text-sm", children: "No graph layer to read the templates from." });
  if (!current) return /* @__PURE__ */ jsx("p", { className: "text-muted-foreground p-3 text-sm", children: "No node types on this board yet." });
  const dirty = draft.binding !== void 0 || draft.styling !== void 0;
  const save = async () => {
    const binding = draft.binding ?? baseline;
    const styling = draft.styling?.name === binding.styling ? draft.styling : snapshot.stylings[binding.styling];
    setSaving(true);
    try {
      patch({ nodeTypes: { [current]: binding }, ...styling ? { nodeStylingTemplates: { [styling.name]: styling } } : {} });
      await onSave?.({ type: current, binding, styling });
      touched.current.clear();
      setDraft({});
      setRevision((n) => n + 1);
    } finally {
      setSaving(false);
    }
  };
  const discard = () => {
    for (const name of touched.current) {
      const original = snapshot.stylings[name];
      if (original) patch({ nodeStylingTemplates: { [name]: original } });
    }
    touched.current.clear();
    setDraft({});
    setRevision((n) => n + 1);
  };
  return /* @__PURE__ */ jsxs("div", { className: cn("flex min-h-0 flex-col gap-3 overflow-y-auto p-3 text-sm", className), children: [
    !type && types.length > 1 && /* @__PURE__ */ jsxs("label", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsx(Eyebrow, { children: "Type" }),
      /* @__PURE__ */ jsx(
        "select",
        {
          className: "border-border bg-background h-7 min-w-0 flex-1 rounded-md border px-2",
          value: current,
          onChange: (e) => {
            discard();
            setPicked(e.target.value);
          },
          children: types.map((t) => /* @__PURE__ */ jsx("option", { value: t, children: t }, t))
        }
      )
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "flex flex-col", children: [
      /* @__PURE__ */ jsx(Eyebrow, { children: "Structure: which data goes where" }),
      /* @__PURE__ */ jsx(
        NodeStructureEditorPanel,
        {
          defaults: baseline,
          structures,
          stylings,
          onSubmit: onBinding,
          onChange: onBinding,
          submitLabel: null
        },
        `structure:${current}:${revision}`
      )
    ] }),
    styleBase && /* @__PURE__ */ jsxs("section", { className: "flex flex-col", children: [
      /* @__PURE__ */ jsx(Eyebrow, { children: "Style" }),
      /* @__PURE__ */ jsx(
        NodeStylingEditorPanel,
        {
          defaults: styleBase,
          ...structureKind === "card" || structureKind === "simple" ? { variant: structureKind } : {},
          onSubmit: onStyling,
          onChange: onStyling,
          submitLabel: null
        },
        `styling:${current}:${styleName}:${revision}`
      )
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex gap-1.5", children: [
      /* @__PURE__ */ jsxs(Button, { size: "sm", onClick: () => void save(), disabled: !dirty || saving, className: "gap-1.5 [&_svg]:size-3.5", children: [
        /* @__PURE__ */ jsx(Check, {}),
        " Save to the type"
      ] }),
      /* @__PURE__ */ jsxs(Button, { size: "sm", variant: "outline", onClick: discard, disabled: !dirty || saving, className: "gap-1.5 [&_svg]:size-3.5", children: [
        /* @__PURE__ */ jsx(Undo2, {}),
        " Discard"
      ] })
    ] })
  ] });
}
function LegendPanel({ canvas, options }) {
  return /* @__PURE__ */ jsx(LegendViewPanel, { className: "p-2", ...options, canvas });
}
var stylingOf = /* @__PURE__ */ new WeakMap();
function StylingPanel({
  canvas,
  options
}) {
  const [styling, setStyling] = useState(() => stylingOf.get(canvas) ?? {});
  if (options.value && options.onChange) {
    return /* @__PURE__ */ jsx(
      StylingViewPanel,
      {
        canvas,
        ...options.apply === void 0 ? {} : { apply: options.apply },
        value: options.value,
        onChange: options.onChange
      }
    );
  }
  const onChange = (next) => {
    stylingOf.set(canvas, next);
    setStyling(next);
  };
  return /* @__PURE__ */ jsx(StylingViewPanel, { canvas, value: styling, onChange });
}
function HistoryPanel({ canvas, options }) {
  return /* @__PURE__ */ jsx(HistoryViewPanel, { ...options, canvas });
}
function ElementPanel({ canvas, options }) {
  const mode = useAppMode(canvas);
  return /* @__PURE__ */ jsx(ElementViewPanel, { ...options, canvas, editable: options.editable ?? mode === "edit" });
}
function AnnotationsPanel({ canvas }) {
  const annotations = useAnnotationsOptional();
  if (!annotations) return /* @__PURE__ */ jsx("p", { className: "text-muted-foreground p-3 text-sm", children: "This app keeps no annotations." });
  return /* @__PURE__ */ jsx(AnnotationsViewPanel, { className: "p-2", canvas });
}
function ChangesPanel({ canvas, options }) {
  return /* @__PURE__ */ jsx(ChangesViewPanel, { ...options, canvas });
}
function ExportPanel({ canvas, options }) {
  return /* @__PURE__ */ jsx(ExportViewPanel, { ...options, canvas });
}
function LayersPanel({ canvas }) {
  return /* @__PURE__ */ jsx(LayersViewPanel, { canvas });
}
function FilterPanel({ canvas, options }) {
  return /* @__PURE__ */ jsx(FilterViewPanel, { className: "p-2", ...options, canvas });
}
function HiddenPanel({ canvas, options }) {
  return /* @__PURE__ */ jsx(HiddenViewPanel, { ...options, canvas });
}
function BoardChangesPanel({ canvas, options }) {
  return /* @__PURE__ */ jsx(BoardChangesViewPanel, { className: "p-2", ...options, canvas });
}
function FindPanel({ canvas, options, close }) {
  return /* @__PURE__ */ jsx(FindInCanvasViewPanel, { className: "p-2", ...options, canvas, onClose: close });
}
function TemplatePanel({ canvas, options }) {
  return /* @__PURE__ */ jsx(TemplateViewPanel, { ...options, canvas });
}
function TemplateListPanel({ canvas, options }) {
  return /* @__PURE__ */ jsx(TemplateListViewPanel, { ...options, canvas });
}
function PinnedPanel({ canvas, options }) {
  return /* @__PURE__ */ jsx(PinnedViewPanel, { className: "p-2", ...options, canvas });
}
var PANEL_CATALOG = Object.freeze({
  legend: LegendPanel,
  styling: StylingPanel,
  history: HistoryPanel,
  element: ElementPanel,
  annotations: AnnotationsPanel,
  changes: ChangesPanel,
  "board-changes": BoardChangesPanel,
  export: ExportPanel,
  layers: LayersPanel,
  filter: FilterPanel,
  hidden: HiddenPanel,
  find: FindPanel,
  template: TemplatePanel,
  pinned: PinnedPanel,
  "template-list": TemplateListPanel
});
var AppRegistryContext = createContext(null);
var builtIns = null;
function builtInRegistry() {
  builtIns ??= { panels: PANEL_CATALOG, icons: DEFAULT_TOOLBAR_ICONS, widgets: DEFAULT_TOOLBAR_WIDGETS };
  return builtIns;
}
function useAppRegistry() {
  return useContext(AppRegistryContext) ?? builtInRegistry();
}
function AppRegistryProvider({ panels, icons, widgets, children }) {
  const parent = useAppRegistry();
  const value = useMemo(
    () => ({
      panels: panels ? { ...parent.panels, ...panels } : parent.panels,
      icons: icons ? { ...parent.icons, ...icons } : parent.icons,
      widgets: widgets ? { ...parent.widgets, ...widgets } : parent.widgets
    }),
    [parent, panels, icons, widgets]
  );
  return /* @__PURE__ */ jsx(AppRegistryContext.Provider, { value, children });
}
function useRegisterCommands(canvas, commands) {
  useEffect(() => {
    if (!canvas || !commands) return;
    const offs = Object.entries(commands).map(
      ([name, command]) => canvas.commands.register(name, typeof command === "function" ? { label: name, run: command } : command)
    );
    return () => {
      for (const off of offs) off();
    };
  }, [canvas, commands]);
}
var NoIcon = () => null;
var UNAVAILABLE = " (unavailable)";
var PROVIDER_HINTS = [
  ["clipboard.", "use a GraphCanvas, or mount <GraphClipboardProvider> on a plain Canvas"],
  ["theme.toggle", "mount <CanvasThemeSync> inside a <ThemeProvider>"]
];
var UNAVAILABLE_GRACE_MS = 1e3;
var warnedUnavailable = /* @__PURE__ */ new WeakMap();
function isDevBuild() {
  try {
    return process.env.NODE_ENV !== "production";
  } catch {
    return false;
  }
}
function useWarnUnavailable(canvas, missing) {
  const key = missing.join("\n");
  useEffect(() => {
    if (!key || !isDevBuild()) return;
    const timer = setTimeout(() => {
      const warned = warnedUnavailable.get(canvas) ?? /* @__PURE__ */ new Set();
      warnedUnavailable.set(canvas, warned);
      for (const name of key.split("\n")) {
        if (warned.has(name) || canvas.commands.has(name)) continue;
        warned.add(name);
        const hint = PROVIDER_HINTS.find(([prefix]) => name.startsWith(prefix))?.[1];
        console.warn(
          `[canvas-ui] control bound to command "${name}", which isn't registered on this canvas \u2014 it draws disabled.${hint ? ` To enable it, ${hint}.` : ""}`
        );
      }
    }, UNAVAILABLE_GRACE_MS);
    return () => clearTimeout(timer);
  }, [canvas, key]);
}
function SlotContent({ name, canvas }) {
  return /* @__PURE__ */ jsx(Fragment$1, { children: useToolbarSlot(name, canvas) });
}
function truthy(value) {
  return value !== null && value !== void 0 && value !== false && value !== "" && value !== 0;
}
function boundRef(it) {
  if (it.type === "command" || it.type === "toggle" || it.type === "choice") return { command: it.command, args: it.args };
  if (it.type === "panel") return { command: APP_PANEL_COMMAND, args: { value: it.panel } };
  return null;
}
function face(display, icon2, label, text2) {
  if (display === "text") return { icon: NoIcon, text: text2 ?? label };
  if (display === "icon-text") return { icon: icon2 ?? NoIcon, text: text2 ?? label };
  if (display === "icon" && icon2) return { icon: icon2 };
  const shown = text2 ?? (icon2 ? void 0 : label);
  return { icon: icon2 ?? NoIcon, ...shown !== void 0 ? { text: shown } : {} };
}
function useToolbarItems(items, { canvas, display } = {}) {
  const resolved = useResolvedCanvas(canvas);
  const { icons: iconMap, widgets: widgetMap } = useAppRegistry();
  const gateNames = [...new Set(items.flatMap((it) => [it.when, it.hiddenWhen, it.disabledWhen].filter((n) => !!n)))];
  const { states: gateStates } = useCommandStates(gateNames.map((command) => ({ command })), resolved);
  const on = (name) => name !== void 0 && truthy(gateStates[gateNames.indexOf(name)]?.value);
  const visible = tidyDividers(items.filter((it) => !it.hidden && (it.when === void 0 || on(it.when)) && !on(it.hiddenWhen)));
  const refs = visible.flatMap((it) => boundRef(it) ?? []);
  const { states: states2, run } = useCommandStates(refs, resolved);
  const badgeRefs = visible.flatMap((it) => (it.type === "toggle" || it.type === "panel") && it.badge ? [{ command: it.badge }] : []);
  const { states: badgeStates } = useCommandStates(badgeRefs, resolved);
  useWarnUnavailable(
    resolved,
    refs.flatMap((r, i) => states2[i]?.available === false ? [r.command] : [])
  );
  let c = 0;
  let b = 0;
  return visible.flatMap((it, i) => {
    const key = it.key ?? `${it.type}-${i}`;
    const st = boundRef(it) ? states2[c++] : void 0;
    const unavailable = st?.available === false;
    const suffix = unavailable ? UNAVAILABLE : "";
    const disabled = it.disabled === true || on(it.disabledWhen) || st !== void 0 && !st.enabled;
    const extras = {
      ...disabled ? { disabled: true } : {},
      ...disabled && it.disabledReason ? { disabledReason: it.disabledReason } : {},
      ...typeof it.shortcut === "string" ? { shortcut: it.shortcut } : {}
    };
    switch (it.type) {
      case "command": {
        const active = st?.active ?? false;
        const iconName = (active ? it.activeIcon : void 0) ?? it.icon;
        const label = `${(active ? it.activeLabel : void 0) ?? it.label}${suffix}`;
        const text2 = (active ? it.activeText : void 0) ?? it.text;
        return [{
          type: "button",
          key,
          ...face(display, iconName ? iconMap[iconName] : void 0, label, text2),
          label,
          ...extras,
          onClick: () => void run(it.command, it.args)
        }];
      }
      case "toggle":
      case "panel": {
        const activeIcon = it.activeIcon ? iconMap[it.activeIcon] : void 0;
        const badge = it.badge ? badgeStates[b++]?.value : null;
        const label = `${it.label}${suffix}`;
        const ref = boundRef(it);
        return [{
          type: "toggle",
          key,
          ...face(display, it.icon ? iconMap[it.icon] : void 0, label, "text" in it ? it.text : void 0),
          ...truthy(badge) ? { badge: String(badge) } : {},
          ...activeIcon ? { activeIcon } : {},
          label,
          ...it.activeLabel !== void 0 ? { activeLabel: `${it.activeLabel}${suffix}` } : {},
          active: st?.active ?? false,
          ...extras,
          onToggle: () => void run(ref.command, ref.args)
        }];
      }
      case "link":
        return [{
          type: "link",
          key,
          href: it.href,
          ...it.target ? { target: it.target } : {},
          ...face(display, it.icon ? iconMap[it.icon] : void 0, it.label, it.text),
          label: it.label,
          ...extras
        }];
      case "choice": {
        const options = it.options ?? st?.options ?? [];
        if (options.length === 0) return [];
        const optionIcons = {};
        for (const o of options) {
          const Icon = o.icon ? iconMap[o.icon] : void 0;
          if (Icon) optionIcons[o.value] = Icon;
        }
        return [{
          type: "select",
          key,
          label: it.label,
          value: st?.value ?? options[0].value,
          options: Object.fromEntries(options.map((o) => [o.value, o.label])),
          ...options.some((o) => o.description) ? { descriptions: Object.fromEntries(options.flatMap((o) => o.description ? [[o.value, o.description]] : [])) } : {},
          ...Object.keys(optionIcons).length > 0 ? { icons: optionIcons, triggerLabelOnly: true } : {},
          ...it.display ? { display: it.display } : {},
          ...extras,
          onChange: (value) => void run(it.command, { ...it.args, value })
        }];
      }
      case "divider":
        return [{ type: "divider", key }];
      case "text":
        return [{
          type: "custom",
          key,
          render: () => /* @__PURE__ */ jsx(
            "span",
            {
              className: cn(
                "px-2 text-sm whitespace-nowrap",
                it.muted ? "text-muted-foreground font-normal" : "text-foreground font-semibold"
              ),
              children: it.text
            }
          )
        }];
      case "widget": {
        const Widget = widgetMap[it.widget];
        return Widget ? [{ type: "custom", key, render: () => /* @__PURE__ */ jsx(Widget, { canvas: resolved, ...it.options ? { options: it.options } : {} }) }] : [];
      }
      case "slot":
        return [{ type: "custom", key, render: () => /* @__PURE__ */ jsx(SlotContent, { name: it.slot, canvas: resolved }) }];
      default:
        return [];
    }
  });
}
function ToolbarItems({ items, orientation = "horizontal", tooltipSide, extra, className, ...opts }) {
  const resolved = useToolbarItems(items, opts);
  const all = extra && extra.length > 0 ? [...resolved, ...extra] : resolved;
  return /* @__PURE__ */ jsx(
    ToolbarControls,
    {
      items: all,
      orientation,
      ...tooltipSide ? { tooltipSide } : {},
      ...className ? { className } : {}
    }
  );
}

// src/editor-panels/toolbars/types.ts
var NO_ICON = "__none__";
var NO_SHORTCUT = "none";
var ARG_DEFAULT = "__default__";

// src/editor-panels/toolbars/mapping.ts
function emptyItemFields(type = "command") {
  return {
    type,
    key: "",
    command: "",
    args: {},
    argsJson: "",
    label: "",
    activeLabel: "",
    text: "",
    activeText: "",
    icon: NO_ICON,
    activeIcon: NO_ICON,
    display: "dropdown",
    choiceOptions: [],
    widget: "",
    widgetOptions: {},
    widgetOptionsJson: "",
    slot: "",
    href: "",
    target: "_self",
    panel: "",
    badge: "",
    hidden: false,
    when: "",
    hiddenWhen: "",
    disabled: false,
    disabledReason: "",
    disabledWhen: "",
    shortcut: "",
    density: ARG_DEFAULT,
    before: "",
    after: ""
  };
}
function commonToForm(item) {
  return {
    hidden: item.hidden ?? false,
    when: item.when ?? "",
    hiddenWhen: item.hiddenWhen ?? "",
    disabled: item.disabled ?? false,
    disabledReason: item.disabledReason ?? "",
    disabledWhen: item.disabledWhen ?? "",
    shortcut: item.shortcut === false ? NO_SHORTCUT : item.shortcut ?? "",
    density: item.density ?? ARG_DEFAULT,
    before: item.before ?? "",
    after: item.after ?? ""
  };
}
var toJson = (v) => v === void 0 ? "" : JSON.stringify(v, null, 1);
var insetText = (v) => v === void 0 ? "" : String(v);
function argToForm(spec, value) {
  if (value === void 0) return spec.kind === "number" ? void 0 : SELECT_KINDS.has(spec.kind) ? ARG_DEFAULT : "";
  switch (spec.kind) {
    case "number":
      return typeof value === "number" ? value : Number(value);
    case "boolean":
      return value ? "true" : "false";
    case "strings":
      return Array.isArray(value) ? value.join(", ") : String(value);
    case "json":
      return JSON.stringify(value);
    default:
      return String(value);
  }
}
var SELECT_KINDS = /* @__PURE__ */ new Set(["enum", "boolean", "layer", "behaviour", "layout"]);
function describedToForm(bag, described) {
  if (!described) return { values: {}, json: toJson(bag) };
  const obj = bag && typeof bag === "object" && !Array.isArray(bag) ? bag : {};
  const values = {};
  for (const [key, spec] of Object.entries(described)) values[key] = argToForm(spec, obj[key]);
  const rest = Object.fromEntries(Object.entries(obj).filter(([k]) => !(k in described)));
  const json = bag !== void 0 && obj !== bag ? toJson(bag) : Object.keys(rest).length > 0 ? toJson(rest) : "";
  return { values, json };
}
function argsToForm(args, described) {
  const { values, json } = describedToForm(args, described);
  return { args: values, argsJson: json };
}
function choiceOptionsToForm(options) {
  return (options ?? []).map((o) => ({ value: o.value, label: o.label, icon: o.icon ?? NO_ICON }));
}
function itemToForm(item, descriptors, widgetDescriptors) {
  const row = { ...emptyItemFields(item.type), key: item.key ?? "", ...commonToForm(item) };
  switch (item.type) {
    case "command":
      return {
        ...row,
        command: item.command,
        ...argsToForm(item.args, descriptors?.[item.command]),
        label: item.label,
        text: item.text ?? "",
        icon: item.icon ?? NO_ICON,
        activeIcon: item.activeIcon ?? NO_ICON,
        activeLabel: item.activeLabel ?? "",
        activeText: item.activeText ?? ""
      };
    case "toggle":
      return {
        ...row,
        command: item.command,
        ...argsToForm(item.args, descriptors?.[item.command]),
        label: item.label,
        icon: item.icon ?? NO_ICON,
        activeIcon: item.activeIcon ?? NO_ICON,
        activeLabel: item.activeLabel ?? "",
        badge: item.badge ?? ""
      };
    case "link":
      return {
        ...row,
        href: item.href,
        target: item.target ?? "_self",
        label: item.label,
        icon: item.icon ?? NO_ICON,
        text: item.text ?? ""
      };
    case "panel":
      return {
        ...row,
        panel: item.panel,
        label: item.label,
        icon: item.icon ?? NO_ICON,
        activeIcon: item.activeIcon ?? NO_ICON,
        activeLabel: item.activeLabel ?? "",
        text: item.text ?? "",
        badge: item.badge ?? ""
      };
    case "choice":
      return {
        ...row,
        command: item.command,
        ...argsToForm(item.args, descriptors?.[item.command]),
        label: item.label,
        display: item.display ?? "dropdown",
        choiceOptions: choiceOptionsToForm(item.options)
      };
    case "widget": {
      const { values, json } = describedToForm(item.options, widgetDescriptors?.[item.widget]);
      return { ...row, widget: item.widget, widgetOptions: values, widgetOptionsJson: json };
    }
    case "text":
      return { ...row, text: item.text };
    case "slot":
      return { ...row, slot: item.slot };
    default:
      return row;
  }
}
function panelToForm(spec, descriptors, widgetDescriptors) {
  const insets = spec.insets ?? {};
  const offset = spec.offset ?? 8;
  const region = spec.region ?? "top-left";
  const onCanvas = !region.startsWith("header-") && !region.startsWith("footer-");
  const panel = {
    region,
    positionMode: spec.insets ? "insets" : "anchor",
    insetTop: insetText(insets.top),
    insetRight: insetText(insets.right),
    insetBottom: insetText(insets.bottom),
    insetLeft: insetText(insets.left),
    offsetX: typeof offset === "number" ? offset : offset.x,
    offsetY: typeof offset === "number" ? offset : offset.y,
    orientation: spec.orientation ?? "auto",
    stretch: spec.stretch ?? false,
    // The card surface is on by default over the canvas, off in the header.
    surface: spec.surface === "hairline" ? "hairline" : spec.surface ?? onCanvas ? "card" : "none",
    align: spec.align ?? "start",
    display: spec.display ?? "icon",
    size: spec.size ?? "sm",
    rail: spec.rail ?? false,
    visible: spec.visible ?? true
  };
  return { panel, items: spec.items.map((item) => itemToForm(item, descriptors, widgetDescriptors)) };
}
function parseJson(text2, where, errors) {
  const t = text2.trim();
  if (t === "") return void 0;
  try {
    return JSON.parse(t);
  } catch (e) {
    errors.push({ ...where, message: e instanceof Error ? e.message : "Invalid JSON" });
    return void 0;
  }
}
function insetValue(text2) {
  const t = text2.trim();
  if (t === "") return void 0;
  const n = Number(t);
  return Number.isFinite(n) ? n : t;
}
function argFromForm(spec, value, where, errors) {
  if (value === void 0 || value === ARG_DEFAULT) return void 0;
  if (typeof value === "number") return Number.isFinite(value) ? value : void 0;
  const t = value.trim();
  if (t === "") return void 0;
  switch (spec.kind) {
    case "number": {
      const n = Number(t);
      if (Number.isFinite(n)) return n;
      errors.push({ ...where, message: "Not a number" });
      return void 0;
    }
    case "boolean":
      return t === "true";
    case "strings":
      return t.split(",").map((x) => x.trim()).filter((x) => x !== "");
    case "json":
      return parseJson(t, where, errors);
    default:
      return t;
  }
}
function describedFromForm(values, json, described, names, index, errors) {
  const rest = parseJson(json, { item: index, field: names.jsonField }, errors);
  if (!described) return rest;
  const out = rest && typeof rest === "object" && !Array.isArray(rest) ? { ...rest } : {};
  for (const [key, spec] of Object.entries(described)) {
    const v = argFromForm(spec, values?.[key], { item: index, field: `${names.prefix}.${key}` }, errors);
    if (v !== void 0) out[key] = v;
  }
  return Object.keys(out).length > 0 ? out : void 0;
}
function choiceOptionsFromForm(rows) {
  const options = (rows ?? []).filter((r) => r.value.trim() !== "").map((r) => ({ value: r.value, label: r.label.trim() === "" ? r.value : r.label, ...icon(r.icon) ? { icon: r.icon } : {} }));
  return options.length > 0 ? options : void 0;
}
var icon = (v) => v && v !== NO_ICON ? v : void 0;
var opt = (v) => v.trim() === "" ? void 0 : v;
function commonFromForm(row) {
  const density = row.density && row.density !== ARG_DEFAULT ? row.density : void 0;
  const shortcut = row.shortcut === NO_SHORTCUT ? false : opt(row.shortcut ?? "");
  return {
    ...row.hidden ? { hidden: true } : {},
    ...opt(row.when ?? "") ? { when: row.when } : {},
    ...opt(row.hiddenWhen ?? "") ? { hiddenWhen: row.hiddenWhen } : {},
    ...row.disabled ? { disabled: true } : {},
    ...opt(row.disabledReason ?? "") ? { disabledReason: row.disabledReason } : {},
    ...opt(row.disabledWhen ?? "") ? { disabledWhen: row.disabledWhen } : {},
    ...shortcut !== void 0 ? { shortcut } : {},
    ...density ? { density } : {},
    ...opt(row.before ?? "") ? { before: row.before } : {},
    ...opt(row.after ?? "") ? { after: row.after } : {}
  };
}
function formToItem(row, index, errors, descriptors, widgetDescriptors) {
  const key = opt(row.key);
  const base = { ...key ? { key } : {}, ...commonFromForm(row) };
  const args = () => describedFromForm(row.args, row.argsJson, descriptors?.[row.command], { prefix: "args", jsonField: "argsJson" }, index, errors);
  switch (row.type) {
    case "command": {
      const a = args();
      return {
        type: "command",
        ...base,
        command: row.command,
        ...a !== void 0 ? { args: a } : {},
        label: row.label,
        ...opt(row.text) ? { text: row.text } : {},
        ...icon(row.icon) ? { icon: row.icon } : {},
        ...icon(row.activeIcon) ? { activeIcon: row.activeIcon } : {},
        ...opt(row.activeLabel) ? { activeLabel: row.activeLabel } : {},
        ...opt(row.activeText) ? { activeText: row.activeText } : {}
      };
    }
    case "toggle": {
      const a = args();
      return {
        type: "toggle",
        ...base,
        command: row.command,
        ...a !== void 0 ? { args: a } : {},
        label: row.label,
        ...icon(row.icon) ? { icon: row.icon } : {},
        ...icon(row.activeIcon) ? { activeIcon: row.activeIcon } : {},
        ...opt(row.activeLabel) ? { activeLabel: row.activeLabel } : {},
        ...opt(row.badge) ? { badge: row.badge } : {}
      };
    }
    case "link":
      return {
        type: "link",
        ...base,
        href: row.href,
        ...row.target === "_blank" ? { target: "_blank" } : {},
        label: row.label,
        ...icon(row.icon) ? { icon: row.icon } : {},
        ...opt(row.text) ? { text: row.text } : {}
      };
    case "panel":
      return {
        type: "panel",
        ...base,
        panel: row.panel,
        label: row.label,
        ...icon(row.icon) ? { icon: row.icon } : {},
        ...icon(row.activeIcon) ? { activeIcon: row.activeIcon } : {},
        ...opt(row.activeLabel) ? { activeLabel: row.activeLabel } : {},
        ...opt(row.text) ? { text: row.text } : {},
        ...opt(row.badge) ? { badge: row.badge } : {}
      };
    case "choice": {
      const a = args();
      const options = choiceOptionsFromForm(row.choiceOptions);
      return {
        type: "choice",
        ...base,
        command: row.command,
        ...a !== void 0 ? { args: a } : {},
        label: row.label,
        ...options !== void 0 ? { options } : {},
        ...row.display === "segmented" ? { display: "segmented" } : {}
      };
    }
    case "widget": {
      const options = describedFromForm(
        row.widgetOptions,
        row.widgetOptionsJson,
        widgetDescriptors?.[row.widget],
        { prefix: "widgetOptions", jsonField: "widgetOptionsJson" },
        index,
        errors
      );
      return {
        type: "widget",
        ...base,
        widget: row.widget,
        ...options !== void 0 ? { options } : {}
      };
    }
    case "text":
      return { type: "text", ...base, text: row.text };
    case "slot":
      return { type: "slot", ...base, slot: row.slot };
    case "divider":
    default:
      return { type: "divider", ...base };
  }
}
function presentationFromForm(p) {
  return {
    ...p.align && p.align !== "start" ? { align: p.align } : {},
    ...p.display && p.display !== "icon" ? { display: p.display } : {},
    ...p.size === "md" ? { size: "md" } : {},
    ...p.rail ? { rail: true } : {}
  };
}
function formToPanel(state, descriptors, widgetDescriptors) {
  const errors = [];
  const p = state.panel;
  const insets = p.positionMode === "insets" ? Object.fromEntries(
    ["top", "right", "bottom", "left"].map((side) => [side, insetValue(p[`inset${side[0].toUpperCase()}${side.slice(1)}`])]).filter(([, v]) => v !== void 0)
  ) : void 0;
  const region = p.region ?? "top-left";
  const ox = p.offsetX ?? 8;
  const oy = p.offsetY ?? 8;
  const items = state.items.map((row, i) => formToItem(row, i, errors, descriptors, widgetDescriptors));
  if (region.startsWith("header-") || region.startsWith("footer-")) {
    return {
      spec: {
        kind: "toolbar",
        region,
        ...p.surface === "card" ? { surface: true } : p.surface === "hairline" ? { surface: "hairline" } : {},
        ...presentationFromForm(p),
        ...p.visible ? {} : { visible: false },
        items
      },
      errors
    };
  }
  const spec = {
    kind: "toolbar",
    ...region !== "top-left" ? { region } : {},
    ...insets ? { insets } : {},
    ...p.positionMode === "anchor" && !(ox === 8 && oy === 8) ? { offset: ox === oy ? ox : { x: ox, y: oy } } : {},
    ...p.orientation !== "auto" ? { orientation: p.orientation } : {},
    ...p.stretch ? { stretch: true } : {},
    ...p.surface === "card" ? {} : { surface: p.surface === "hairline" ? "hairline" : false },
    ...presentationFromForm(p),
    ...p.visible ? {} : { visible: false },
    items
  };
  return { spec, errors };
}
function newPanelSpec() {
  return { kind: "toolbar", items: [] };
}

// src/editor-panels/toolbars/fields.ts
var ANCHORS = ["top-left", "top", "top-right", "left", "center", "right", "bottom-left", "bottom", "bottom-right"];
var REGIONS = [
  ...ANCHORS.map((a) => ({ label: `Canvas \xB7 ${a}`, value: a })),
  { label: "Header \xB7 left", value: "header-left" },
  { label: "Header \xB7 centre", value: "header-center" },
  { label: "Header \xB7 right", value: "header-right" },
  { label: "Footer \xB7 left", value: "footer-left" },
  { label: "Footer \xB7 centre", value: "footer-center" },
  { label: "Footer \xB7 right", value: "footer-right" }
];
var SURFACE_FIELD = {
  name: "surface",
  type: "select",
  label: "Surface",
  options: [
    { label: "Card", value: "card" },
    { label: "Hairline", value: "hairline" },
    { label: "None", value: "none" }
  ]
};
var PRESENTATION_FIELDS = [
  {
    name: "align",
    type: "select",
    label: "Align",
    options: [
      { label: "Start", value: "start" },
      { label: "Centre", value: "center" },
      { label: "End", value: "end" }
    ]
  },
  {
    name: "display",
    type: "select",
    label: "Display",
    options: [
      { label: "Icon", value: "icon" },
      { label: "Icon and text", value: "icon-text" },
      { label: "Text", value: "text" }
    ]
  },
  {
    name: "size",
    type: "select",
    label: "Size",
    options: [
      { label: "Small (28px)", value: "sm" },
      { label: "Medium (32px)", value: "md" }
    ]
  },
  { name: "rail", type: "boolean", label: "Panel rail", control: "checkbox" }
];
function toolbarFields(positionMode, region = "top-left") {
  const regionField = { name: "region", type: "select", label: "Region", options: REGIONS };
  if (region.startsWith("header-") || region.startsWith("footer-")) {
    return [
      regionField,
      SURFACE_FIELD,
      ...PRESENTATION_FIELDS,
      { name: "visible", type: "boolean", label: "Visible", control: "checkbox" }
    ];
  }
  const position = positionMode === "insets" ? [
    { name: "insetTop", type: "text", label: "Top", placeholder: "e.g. 12 or 10%" },
    { name: "insetRight", type: "text", label: "Right" },
    { name: "insetBottom", type: "text", label: "Bottom" },
    { name: "insetLeft", type: "text", label: "Left" }
  ] : [
    { name: "offsetX", type: "number", label: "Offset X", min: 0, step: 1 },
    { name: "offsetY", type: "number", label: "Offset Y", min: 0, step: 1 }
  ];
  return [
    regionField,
    {
      name: "positionMode",
      type: "select",
      label: "Position",
      options: [
        { label: "At the region", value: "anchor" },
        { label: "Insets", value: "insets" }
      ]
    },
    ...position,
    {
      name: "orientation",
      type: "select",
      label: "Flow",
      options: [
        { label: "Auto", value: "auto" },
        { label: "Row", value: "horizontal" },
        { label: "Column", value: "vertical" }
      ]
    },
    { name: "stretch", type: "boolean", label: "Stretch along the edge", control: "checkbox" },
    SURFACE_FIELD,
    ...PRESENTATION_FIELDS,
    { name: "visible", type: "boolean", label: "Visible", control: "checkbox" }
  ];
}
var ITEM_TYPE_OPTIONS = [
  { label: "Button", value: "command" },
  { label: "Toggle", value: "toggle" },
  { label: "Picker", value: "choice" },
  { label: "Panel", value: "panel" },
  { label: "Link", value: "link" },
  { label: "Widget", value: "widget" },
  { label: "Text", value: "text" },
  { label: "Divider", value: "divider" },
  { label: "Slot (runtime)", value: "slot" }
];
function namesOptions(names, current, missing) {
  const options = names.map((n) => ({ label: n, value: n }));
  return current && !names.includes(current) ? [{ label: `${current} (${missing})`, value: current }, ...options] : options;
}
function iconField(name, label, icons, current) {
  const known = current && current !== NO_ICON ? namesOptions(icons, current, "not registered") : icons.map((n) => ({ label: n, value: n }));
  return { name, type: "select", label, options: [{ label: "(none)", value: NO_ICON }, ...known] };
}
function defaultHint(spec) {
  if (spec.default === void 0) return void 0;
  return Array.isArray(spec.default) ? spec.default.join(", ") : typeof spec.default === "object" ? JSON.stringify(spec.default) : String(spec.default);
}
function describedFields(described, prefix, values, choices, skipPick = false) {
  const refs = {
    layer: choices.layers ?? [],
    behaviour: choices.behaviours ?? [],
    layout: choices.layouts ?? []
  };
  const fields = [];
  for (const [key, spec] of Object.entries(described)) {
    if (spec.pick && skipPick) continue;
    const hint = defaultHint(spec);
    const base = {
      name: `${prefix}.${key}`,
      label: spec.label ?? key,
      ...spec.description ? { description: spec.description } : {}
    };
    const unset = { label: hint !== void 0 ? `(default: ${hint})` : "(not set)", value: ARG_DEFAULT };
    const current = values?.[key];
    const currentText = typeof current === "string" && current !== ARG_DEFAULT ? current : "";
    switch (spec.kind) {
      case "number":
        fields.push({ ...base, type: "number", ...hint !== void 0 ? { placeholder: hint } : {} });
        break;
      case "boolean":
        fields.push({ ...base, type: "select", options: [unset, { label: "Yes", value: "true" }, { label: "No", value: "false" }] });
        break;
      case "enum":
        fields.push({ ...base, type: "select", options: [unset, ...(spec.options ?? []).map((o) => ({ label: o.label, value: o.value }))] });
        break;
      case "layer":
      case "behaviour":
      case "layout":
        fields.push({ ...base, type: "select", options: [unset, ...namesOptions(refs[spec.kind] ?? [], currentText, "not registered")] });
        break;
      case "json":
        fields.push({ ...base, type: "textarea", rows: 2, colSpan: 2, ...hint !== void 0 ? { placeholder: hint } : {} });
        break;
      case "strings":
        fields.push({ ...base, type: "text", placeholder: hint ?? "a, b, c" });
        break;
      default:
        fields.push({ ...base, type: "text", ...hint !== void 0 ? { placeholder: hint } : {} });
    }
  }
  return fields;
}
var PLACEMENT_FIELDS = [
  { name: "hidden", type: "boolean", label: "Hidden", control: "checkbox" },
  {
    name: "density",
    type: "select",
    label: "Lowest density",
    options: [
      { label: "(default: on)", value: ARG_DEFAULT },
      { label: "Quiet", value: "quiet" },
      { label: "Hover", value: "hover" },
      { label: "On", value: "on" },
      { label: "Full", value: "full" }
    ]
  },
  { name: "when", type: "text", label: "Shown while", placeholder: "command name" },
  { name: "hiddenWhen", type: "text", label: "Hidden while", placeholder: "command name" },
  { name: "before", type: "text", label: "Before key", placeholder: "optional" },
  { name: "after", type: "text", label: "After key", placeholder: "optional" }
];
var ACTION_FIELDS = [
  { name: "disabled", type: "boolean", label: "Disabled", control: "checkbox" },
  { name: "disabledWhen", type: "text", label: "Disabled while", placeholder: "command name" },
  { name: "disabledReason", type: "text", label: "Why disabled", placeholder: "the tooltip while disabled", colSpan: 2 },
  { name: "shortcut", type: "text", label: "Shortcut", placeholder: `the catalog's \xB7 ${NO_SHORTCUT} = no shortcut` }
];
function controlItemFields(row, choices) {
  const typeField = { name: "type", type: "select", label: "Kind", options: ITEM_TYPE_OPTIONS };
  const keyField = { name: "key", type: "text", label: "Key", placeholder: "optional" };
  const commandField = {
    name: "command",
    type: "select",
    label: "Command",
    options: namesOptions(choices.commands, row.command, "not registered")
  };
  const described = choices.commandArgs?.[row.command];
  const argsFields = [
    ...described ? describedFields(described, "args", row.args, choices, row.type === "choice") : [],
    {
      name: "argsJson",
      type: "textarea",
      label: described ? "More args (JSON)" : "Args (JSON)",
      rows: 2,
      colSpan: 2,
      placeholder: "{ }"
    }
  ];
  switch (row.type) {
    case "command":
      return [
        typeField,
        keyField,
        commandField,
        { name: "label", type: "text", label: "Label" },
        iconField("icon", "Icon", choices.icons, row.icon),
        { name: "text", type: "text", label: "Text", placeholder: "optional" },
        iconField("activeIcon", "Icon while active", choices.icons, row.activeIcon),
        { name: "activeLabel", type: "text", label: "Label while active" },
        { name: "activeText", type: "text", label: "Text while active" },
        ...argsFields,
        ...ACTION_FIELDS,
        ...PLACEMENT_FIELDS
      ];
    case "toggle":
      return [
        typeField,
        keyField,
        commandField,
        { name: "label", type: "text", label: "Label" },
        iconField("icon", "Icon", choices.icons, row.icon),
        iconField("activeIcon", "Icon while on", choices.icons, row.activeIcon),
        { name: "activeLabel", type: "text", label: "Label while on" },
        { name: "badge", type: "text", label: "Badge command", placeholder: "optional" },
        ...argsFields,
        ...ACTION_FIELDS,
        ...PLACEMENT_FIELDS
      ];
    case "choice":
      return [
        typeField,
        keyField,
        commandField,
        { name: "label", type: "text", label: "Label" },
        {
          name: "display",
          type: "select",
          label: "Display",
          options: [
            { label: "Dropdown", value: "dropdown" },
            { label: "Segmented", value: "segmented" }
          ]
        },
        ...argsFields,
        ...ACTION_FIELDS,
        ...PLACEMENT_FIELDS
        // The static options are rows — `ChoiceOptionsField`, below these fields.
      ];
    case "widget": {
      const optionsSpec = choices.widgetOptions?.[row.widget];
      return [
        typeField,
        keyField,
        { name: "widget", type: "select", label: "Widget", options: namesOptions(choices.widgets, row.widget, "not registered") },
        ...optionsSpec ? describedFields(optionsSpec, "widgetOptions", row.widgetOptions, choices) : [],
        {
          name: "widgetOptionsJson",
          type: "textarea",
          label: optionsSpec ? "More options (JSON)" : "Options (JSON)",
          rows: 2,
          colSpan: 2,
          placeholder: "{ }"
        },
        ...PLACEMENT_FIELDS
      ];
    }
    case "link":
      return [
        typeField,
        keyField,
        { name: "href", type: "text", label: "URL", placeholder: "https://\u2026", colSpan: 2 },
        {
          name: "target",
          type: "select",
          label: "Opens",
          options: [
            { label: "In place", value: "_self" },
            { label: "New tab (external)", value: "_blank" }
          ]
        },
        { name: "label", type: "text", label: "Label" },
        iconField("icon", "Icon", choices.icons, row.icon),
        { name: "text", type: "text", label: "Text", placeholder: "optional" },
        ...ACTION_FIELDS,
        ...PLACEMENT_FIELDS
      ];
    case "panel":
      return [
        typeField,
        keyField,
        { name: "panel", type: "text", label: "Panel id" },
        { name: "label", type: "text", label: "Label" },
        iconField("icon", "Icon", choices.icons, row.icon),
        iconField("activeIcon", "Icon while open", choices.icons, row.activeIcon),
        { name: "activeLabel", type: "text", label: "Label while open" },
        { name: "text", type: "text", label: "Text", placeholder: "optional" },
        { name: "badge", type: "text", label: "Badge command", placeholder: "optional" },
        ...ACTION_FIELDS,
        ...PLACEMENT_FIELDS
      ];
    case "text":
      return [typeField, keyField, { name: "text", type: "text", label: "Text" }, ...PLACEMENT_FIELDS];
    case "divider":
      return [typeField, keyField, ...PLACEMENT_FIELDS];
    case "slot":
      return [keyField];
    default:
      return [typeField];
  }
}
function ChoiceOptionsField({
  index,
  control,
  icons
}) {
  const { fields, append, remove, move } = useFieldArray({ control, name: `items.${index}.choiceOptions` });
  const rows = useWatch({ control, name: `items.${index}.choiceOptions` });
  const c = control;
  return /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-1", children: [
    /* @__PURE__ */ jsx("span", { className: "text-sm font-medium", children: "Options" }),
    fields.length === 0 && /* @__PURE__ */ jsx("p", { className: "text-sm italic text-muted-foreground", children: "None \u2014 the command\u2019s own options." }),
    fields.map((f, i) => /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-1", children: [
      /* @__PURE__ */ jsx("div", { className: "flex-1", children: /* @__PURE__ */ jsx(
        FormField.ObjectField,
        {
          control: c,
          columns: 3,
          labelPosition: "top",
          name: `items.${index}.choiceOptions.${i}`,
          fields: [
            { name: "value", type: "text", label: "Value" },
            { name: "label", type: "text", label: "Label", placeholder: "the value" },
            iconField("icon", "Icon", icons, rows?.[i]?.icon ?? NO_ICON)
          ]
        }
      ) }),
      /* @__PURE__ */ jsxs("div", { className: "flex gap-0.5 pt-5", children: [
        /* @__PURE__ */ jsx(Button, { type: "button", variant: "ghost", size: "sm", disabled: i === 0, onClick: () => move(i, i - 1), "aria-label": "Move option up", children: /* @__PURE__ */ jsx(ArrowUp, { className: "size-4" }) }),
        /* @__PURE__ */ jsx(Button, { type: "button", variant: "ghost", size: "sm", onClick: () => remove(i), "aria-label": "Remove option", children: /* @__PURE__ */ jsx(X, { className: "size-4" }) })
      ] })
    ] }, f.id)),
    /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx(Button, { type: "button", variant: "outline", size: "sm", onClick: () => append({ value: "", label: "", icon: NO_ICON }), children: "+ Add option" }) })
  ] });
}
function ToolbarItemRow({
  index,
  count: count2,
  control,
  choices,
  onMove,
  onRemove
}) {
  const row = useWatch({ control, name: `items.${index}` });
  if (!row) return null;
  const c = control;
  return /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-2 border-t border-border pt-2 first:border-t-0 first:pt-0", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex flex-1 flex-col gap-1", children: [
      row.type === "slot" && /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground", children: [
        /* @__PURE__ */ jsx(Badge, { variant: "secondary", children: "slot" }),
        /* @__PURE__ */ jsxs("span", { children: [
          row.slot,
          " \u2014 runtime content from a ",
          "<Toolbar>",
          "; kept as is"
        ] })
      ] }),
      /* @__PURE__ */ jsx(
        FormField.ObjectField,
        {
          control: c,
          columns: 2,
          labelPosition: "top",
          name: `items.${index}`,
          fields: controlItemFields(row, choices)
        }
      ),
      row.type === "choice" && /* @__PURE__ */ jsx(ChoiceOptionsField, { index, control, icons: choices.icons })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-0.5", children: [
      /* @__PURE__ */ jsx(Button, { type: "button", variant: "ghost", size: "sm", disabled: index === 0, onClick: () => onMove(index, index - 1), "aria-label": "Move up", children: /* @__PURE__ */ jsx(ArrowUp, { className: "size-4" }) }),
      /* @__PURE__ */ jsx(
        Button,
        {
          type: "button",
          variant: "ghost",
          size: "sm",
          disabled: index === count2 - 1,
          onClick: () => onMove(index, index + 1),
          "aria-label": "Move down",
          children: /* @__PURE__ */ jsx(ArrowDown, { className: "size-4" })
        }
      ),
      /* @__PURE__ */ jsx(Button, { type: "button", variant: "ghost", size: "sm", onClick: () => onRemove(index), "aria-label": "Remove item", children: /* @__PURE__ */ jsx(X, { className: "size-4" }) })
    ] })
  ] });
}
function ToolbarItemsField({ control, choices }) {
  const { fields, append, remove, move } = useFieldArray({ control, name: "items" });
  return /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-2", children: [
    /* @__PURE__ */ jsx("span", { className: "text-base font-semibold", children: "Items" }),
    fields.length === 0 && /* @__PURE__ */ jsx("p", { className: "text-sm italic text-muted-foreground", children: "No items yet." }),
    fields.map((f, i) => /* @__PURE__ */ jsx(
      ToolbarItemRow,
      {
        index: i,
        count: fields.length,
        control,
        choices,
        onMove: move,
        onRemove: remove
      },
      f.id
    )),
    /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx(Button, { type: "button", variant: "outline", size: "sm", onClick: () => append(emptyItemFields("command")), children: "+ Add item" }) })
  ] });
}
function nextPanelId(ids) {
  let n = ids.length + 1;
  while (ids.includes(`panel-${n}`)) n++;
  return `panel-${n}`;
}
function ToolbarForm({
  spec,
  choices,
  presets,
  submitLabel,
  onApply
}) {
  const descriptors = choices.commandArgs;
  const widgetDescriptors = choices.widgetOptions;
  const form = useForm({ defaultValues: panelToForm(spec, descriptors, widgetDescriptors) });
  const { control, getValues, setValue, setError, clearErrors } = form;
  const positionMode = useWatch({ control, name: "panel.positionMode" });
  const region = useWatch({ control, name: "panel.region" });
  const onCanvas = (r) => !r?.startsWith("header-") && !r?.startsWith("footer-");
  const lastRegion = useRef(region);
  useEffect(() => {
    const from = lastRegion.current;
    lastRegion.current = region;
    if (onCanvas(from) !== onCanvas(region)) setValue("panel.surface", onCanvas(region) ? "card" : "none");
  }, [region, setValue]);
  const [errors, setErrors] = useState([]);
  const presetForm = useForm({
    defaultValues: { pick: { preset: Object.keys(presets ?? {})[0] ?? "" } }
  });
  const presetFields = useMemo(
    () => [
      {
        name: "preset",
        type: "select",
        label: "Insert preset",
        options: Object.keys(presets ?? {}).map((k) => ({ label: k, value: k }))
      }
    ],
    [presets]
  );
  const insertPreset = () => {
    const items = presets?.[presetForm.getValues("pick.preset")];
    if (!items) return;
    setValue("items", [...getValues("items"), ...items.map((item) => itemToForm(item, descriptors, widgetDescriptors))], {
      shouldDirty: true
    });
  };
  const apply = () => {
    const { spec: next, errors: found } = formToPanel(getValues(), descriptors, widgetDescriptors);
    setErrors(found);
    clearErrors();
    for (const e of found) {
      const path = e.item === null ? `panel.${e.field}` : `items.${e.item}.${e.field}`;
      setError(path, { type: "validate", message: e.message });
    }
    if (found.length === 0) onApply(next);
  };
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 2, labelPosition: "top", name: "panel", fields: toolbarFields(positionMode, region) }),
    /* @__PURE__ */ jsx(ToolbarItemsField, { control, choices }),
    presets && Object.keys(presets).length > 0 && /* @__PURE__ */ jsxs("div", { className: "flex items-end gap-2", children: [
      /* @__PURE__ */ jsx("div", { className: "flex-1", children: /* @__PURE__ */ jsx(
        FormField.ObjectField,
        {
          control: presetForm.control,
          columns: 1,
          labelPosition: "top",
          name: "pick",
          fields: presetFields
        }
      ) }),
      /* @__PURE__ */ jsx(Button, { type: "button", variant: "outline", size: "sm", onClick: insertPreset, children: "Insert" })
    ] }),
    errors.length > 0 && /* @__PURE__ */ jsx(Alert, { variant: "destructive", children: /* @__PURE__ */ jsx(AlertDescription, { children: errors.map((e) => /* @__PURE__ */ jsxs("div", { children: [
      e.item === null ? "Panel" : `Item ${e.item + 1}`,
      " \xB7 ",
      e.field,
      ": ",
      e.message
    ] }, `${e.item}-${e.field}`)) }) }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { type: "button", onClick: apply, children: submitLabel }) })
  ] }) });
}
function ToolbarsEditorPanel({
  panels,
  commands,
  icons,
  widgets,
  widgetOptions,
  commandArgs,
  layers,
  behaviours,
  layouts,
  presets,
  onSubmit,
  submitLabel = "Apply",
  className
}) {
  const ids = Object.keys(panels);
  const [picked, setPicked] = useState(null);
  const selected = picked !== null && picked in panels ? picked : ids[0] ?? null;
  const choices = useMemo(
    () => ({
      // `name#…` commands are private to one mounted component — not for saving.
      commands: commands.filter((n) => !n.includes("#")).sort(),
      icons: [...icons].sort(),
      widgets: [...widgets].sort(),
      ...widgetOptions ? { widgetOptions } : {},
      ...commandArgs ? { commandArgs } : {},
      ...layers ? { layers: [...layers].sort() } : {},
      ...behaviours ? { behaviours: [...behaviours].sort() } : {},
      ...layouts ? { layouts: [...layouts].sort() } : {}
    }),
    [commands, icons, widgets, widgetOptions, commandArgs, layers, behaviours, layouts]
  );
  const described = useMemo(() => Object.keys(commandArgs ?? {}).sort().join(","), [commandArgs]);
  const addPanel = () => {
    const id = nextPanelId(ids);
    onSubmit({ [id]: newPanelSpec() });
    setPicked(id);
  };
  return /* @__PURE__ */ jsxs("div", { className: cn("flex flex-col gap-4 p-4", className), children: [
    /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center gap-1", children: [
      ids.map((id) => /* @__PURE__ */ jsxs(
        Button,
        {
          type: "button",
          variant: "ghost",
          size: "sm",
          className: cn(id === selected && ACTIVE_CLASS),
          onClick: () => setPicked(id),
          children: [
            id,
            panels[id].visible === false && /* @__PURE__ */ jsx(Badge, { variant: "outline", className: "ml-1 px-1 py-0 text-[10px]", children: "hidden" })
          ]
        },
        id
      )),
      /* @__PURE__ */ jsxs(Button, { type: "button", variant: "outline", size: "sm", onClick: addPanel, children: [
        /* @__PURE__ */ jsx(Plus, { className: "size-4" }),
        " New panel"
      ] })
    ] }),
    selected === null ? /* @__PURE__ */ jsx("p", { className: "text-base italic text-muted-foreground", children: "No toolbars on this canvas." }) : /* @__PURE__ */ jsxs(Fragment$1, { children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsx("span", { className: "text-base font-semibold", children: selected }),
        /* @__PURE__ */ jsxs(Button, { type: "button", variant: "ghost", size: "sm", onClick: () => onSubmit({ [selected]: null }), "aria-label": "Remove panel", children: [
          /* @__PURE__ */ jsx(Trash2, { className: "size-4" }),
          " Remove"
        ] })
      ] }),
      /* @__PURE__ */ jsx(
        ToolbarForm,
        {
          spec: panels[selected],
          choices,
          ...presets ? { presets } : {},
          submitLabel,
          onApply: (spec) => onSubmit({ [selected]: spec })
        },
        `${selected}:${described}:${JSON.stringify(panels[selected])}`
      )
    ] })
  ] });
}
var DEFAULT_TOOLBAR_PRESETS = {
  Zoom: ZOOM_TOOLBAR_ITEMS,
  "Zoom level": ZOOM_LEVEL_TOOLBAR_ITEMS,
  View: VIEW_TOOLBAR_ITEMS,
  Pan: PAN_TOOLBAR_ITEMS,
  "Pan pad": PAN_PAD_TOOLBAR_ITEMS,
  Navigation: NAVIGATION_TOOLBAR_ITEMS,
  Input: INPUT_TOOLBAR_ITEMS,
  Canvas: CANVAS_TOOLBAR_ITEMS,
  Explorer: EXPLORER_TOOLBAR_ITEMS,
  Modeller: MODELLER_TOOLBAR_ITEMS,
  Graph: GRAPH_TOOLBAR_ITEMS,
  History: HISTORY_TOOLBAR_ITEMS,
  Edit: EDIT_TOOLBAR_ITEMS,
  "Select mode": SELECT_MODE_TOOLBAR_ITEMS,
  "Edge type": EDGE_TYPE_TOOLBAR_ITEMS,
  Layout: LAYOUT_TOOLBAR_ITEMS,
  Grid: GRID_TOOLBAR_ITEMS,
  Theme: THEME_TOOLBAR_ITEMS
};
function useRegistryIds(canvas) {
  const subscribe = useCallback(
    (onChange) => {
      const offs = [
        canvas.events.on("scene:layer:add", onChange),
        canvas.events.on("scene:layer:remove", onChange),
        canvas.events.on("scene:behaviour:register", onChange),
        canvas.events.on("scene:behaviour:unregister", onChange),
        canvas.events.on("scene:layout:add", onChange),
        canvas.events.on("scene:layout:remove", onChange)
      ];
      return () => {
        for (const off of offs) off();
      };
    },
    [canvas]
  );
  const read = useCallback(
    () => [canvas.layers.list(), canvas.behaviours.list(), canvas.layouts.list()].map((list) => list.map((i) => i.id).join(",")).join("|"),
    [canvas]
  );
  const key = useSyncExternalStore(subscribe, read, read);
  return useMemo(() => {
    const [layers = "", behaviours = "", layouts = ""] = key.split("|");
    const split = (s) => s ? s.split(",") : [];
    return { layers: split(layers), behaviours: split(behaviours), layouts: split(layouts) };
  }, [key]);
}
function ToolbarsEditor({ presets = DEFAULT_TOOLBAR_PRESETS, canvas, className }) {
  const resolved = useResolvedCanvas(canvas);
  const panels = useToolbars(resolved);
  const subscribe = useCallback((onChange) => resolved.commands.subscribe(onChange), [resolved]);
  const getNames = useCallback(() => resolved.commands.list().join("\n"), [resolved]);
  const names = useSyncExternalStore(subscribe, getNames, getNames);
  const commands = useMemo(() => names ? names.split("\n") : [], [names]);
  const commandArgs = useMemo(() => {
    const out = {};
    for (const name of commands) {
      const args = resolved.commands.get(name)?.args;
      if (args) out[name] = args;
    }
    return out;
  }, [resolved, commands]);
  const ids = useRegistryIds(resolved);
  const { icons, widgets: widgetMap } = useAppRegistry();
  const iconNames = useMemo(() => Object.keys(icons), [icons]);
  const widgetNames = useMemo(() => Object.keys(widgetMap), [widgetMap]);
  const widgetOptions = useMemo(() => controlWidgetOptionsSpecs(widgetMap), [widgetMap]);
  const apply = useCallback(
    (patch) => resolved.update({ toolbars: patch }, "edit:toolbars"),
    [resolved]
  );
  return /* @__PURE__ */ jsx(
    ToolbarsEditorPanel,
    {
      panels,
      commands,
      icons: iconNames,
      widgets: widgetNames,
      widgetOptions,
      commandArgs,
      layers: ids.layers,
      behaviours: ids.behaviours,
      layouts: ids.layouts,
      presets,
      onSubmit: apply,
      ...className ? { className } : {}
    }
  );
}

// src/editors/layers/background-layer/fields.ts
var sourceField = (name, label, role) => ({
  name,
  type: "select",
  label,
  row: name,
  options: [
    { value: "theme", label: "Theme" },
    { value: "custom", label: "Custom" }
  ],
  description: `Theme follows the palette's "${role}" role; Custom pins the colour you pick.`
});
var FILL_FIELDS = [
  {
    name: "type",
    type: "select",
    label: "Type",
    options: [
      { value: "solid", label: "Solid" },
      { value: "pattern", label: "Pattern" }
    ]
  },
  {
    name: "mode",
    type: "select",
    label: "Theme mode",
    description: "How light/dark colour variants resolve.",
    options: [
      { value: "auto", label: "Auto (follow theme)" },
      { value: "light", label: "Light" },
      { value: "dark", label: "Dark" }
    ]
  }
];
var BACKGROUND_COLOR_FIELD = {
  name: "backgroundColor",
  type: "color",
  label: "Background color",
  row: "backgroundColorSource",
  presetColors: [...COLOR_PRESETS],
  description: "Solid backdrop painted behind the pattern."
};
var PATTERN_COLOR_FIELD = {
  name: "color",
  type: "color",
  label: "Pattern color",
  row: "colorSource",
  presetColors: [...COLOR_PRESETS],
  description: "Dot / line / grid colour."
};
var PATTERN_FIELDS = [
  {
    name: "patternType",
    type: "select",
    label: "Pattern",
    options: [
      { value: "dots", label: "Dots" },
      { value: "grid", label: "Grid" },
      { value: "lines", label: "Lines" }
    ]
  },
  { name: "size", type: "number", label: "Size", min: 0, max: 20, step: 0.5, description: "Dot radius / line thickness, in texture pixels." },
  { name: "spacing", type: "number", label: "Spacing", min: 1, max: 100, step: 1, description: "Tile cell spacing, in texture pixels." },
  { name: "alpha", type: "number", label: "Alpha", min: 0, max: 1, step: 0.01 },
  {
    name: "followCamera",
    type: "boolean",
    label: "Follow camera",
    description: "Pattern shifts + scales with the camera when on."
  },
  {
    name: "hidePatternBelowZoom",
    type: "number",
    label: "Hide below zoom",
    min: 0,
    max: 2,
    step: 0.05,
    description: "Hide the pattern under this camera scale (0.5 = 50%). Set 0 to always show it."
  }
];
var THEME_FIELDS = [
  { name: "surfaceRole", type: "text", label: "Surface role", description: 'Palette role read for the backdrop on theme change. Default "surface".' },
  { name: "patternRole", type: "text", label: "Pattern role", description: 'Palette role read for the pattern on theme change. Default "divider".' }
];
var withGroup = (group) => (f) => ({ ...f, group });
function backgroundLayerFields(values = {}) {
  const fill2 = [
    ...FILL_FIELDS,
    sourceField("backgroundColorSource", "Background source", values.surfaceRole || "surface"),
    ...values.backgroundColorSource === "custom" ? [BACKGROUND_COLOR_FIELD] : []
  ];
  const pattern = [
    ...PATTERN_FIELDS,
    sourceField("colorSource", "Pattern source", values.patternRole || "divider"),
    ...values.colorSource === "custom" ? [PATTERN_COLOR_FIELD] : []
  ];
  return [
    ...fill2.map(withGroup("Fill")),
    ...values.type === "pattern" ? pattern.map(withGroup("Pattern")) : [],
    ...THEME_FIELDS.map(withGroup("Theme"))
  ];
}

// src/editors/layers/background-layer/mapping.ts
var INHERIT = "inherit";
function colorToField(v) {
  if (v === INHERIT) return void 0;
  if (typeof v === "number") return numberToHex(v);
  if (typeof v === "string") return v;
  return void 0;
}
function colorToSource(v) {
  return v === void 0 || v === INHERIT ? "theme" : "custom";
}
function sourceToColor(source, color) {
  if (source === "theme") return INHERIT;
  if (source === "custom") return color || void 0;
  return color || void 0;
}
function optionsToForm(o = {}) {
  return {
    type: o.type,
    patternType: o.patternType,
    color: colorToField(o.color),
    colorSource: colorToSource(o.color),
    backgroundColor: colorToField(o.backgroundColor),
    backgroundColorSource: colorToSource(o.backgroundColor),
    size: o.size,
    spacing: o.spacing,
    alpha: o.alpha,
    followCamera: o.followCamera,
    hidePatternBelowZoom: o.hidePatternBelowZoom,
    mode: o.mode,
    surfaceRole: o.surfaceRole,
    patternRole: o.patternRole
  };
}
function formToOptions(f) {
  const out = {};
  if (f.type !== void 0) out.type = f.type;
  if (f.patternType !== void 0) out.patternType = f.patternType;
  const color = sourceToColor(f.colorSource, f.color);
  if (color) out.color = color;
  const backgroundColor = sourceToColor(f.backgroundColorSource, f.backgroundColor);
  if (backgroundColor) out.backgroundColor = backgroundColor;
  if (f.size !== void 0) out.size = f.size;
  if (f.spacing !== void 0) out.spacing = f.spacing;
  if (f.alpha !== void 0) out.alpha = f.alpha;
  if (f.followCamera !== void 0) out.followCamera = f.followCamera;
  if (f.hidePatternBelowZoom !== void 0) out.hidePatternBelowZoom = f.hidePatternBelowZoom;
  if (f.mode !== void 0) out.mode = f.mode;
  if (f.surfaceRole) out.surfaceRole = f.surfaceRole;
  if (f.patternRole) out.patternRole = f.patternRole;
  return out;
}

// src/editors/layers/dev-info-layer/fields.ts
var devInfoLayerFields = [
  {
    name: "corner",
    type: "select",
    label: "Corner",
    description: "Which corner the overlay anchors to.",
    options: [
      { label: "Top left", value: "top-left" },
      { label: "Top right", value: "top-right" },
      { label: "Bottom left", value: "bottom-left" },
      { label: "Bottom right", value: "bottom-right" }
    ]
  },
  {
    name: "marginX",
    type: "number",
    label: "Margin X",
    min: 0,
    step: 1,
    description: "Horizontal inset from the corner, in px. Default 10."
  },
  {
    name: "marginY",
    type: "number",
    label: "Margin Y",
    min: 0,
    step: 1,
    description: "Vertical inset from the corner, in px. Default 10."
  },
  {
    name: "fontSize",
    type: "number",
    label: "Font size",
    min: 6,
    max: 32,
    step: 1,
    description: "Overlay text size in px. Default 11."
  },
  {
    name: "opacity",
    type: "number",
    label: "Opacity",
    min: 0,
    max: 1,
    step: 0.01,
    description: "Panel opacity 0\u20131. Default 0.92."
  },
  {
    name: "backgroundColor",
    type: "text",
    label: "Background colour",
    description: "Overlay background CSS colour. Accepts rgba(). Default 'rgba(10,10,10,0.82)'."
  },
  {
    name: "textColor",
    type: "color",
    label: "Text colour",
    description: "Overlay text colour. Default '#c8d3e0'."
  },
  {
    name: "accentColor",
    type: "color",
    label: "Accent colour",
    description: "Header / accent colour. Default '#4fc3f7'."
  }
];

// src/editors/layers/dev-info-layer/mapping.ts
function optionsToForm2(o = {}) {
  const marginX = typeof o.margin === "number" ? o.margin : o.margin?.x;
  const marginY = typeof o.margin === "number" ? o.margin : o.margin?.y;
  return {
    corner: o.corner,
    marginX,
    marginY,
    fontSize: o.fontSize,
    opacity: o.opacity,
    backgroundColor: o.backgroundColor,
    textColor: o.textColor,
    accentColor: o.accentColor
  };
}
function formToOptions2(f) {
  const out = {};
  if (f.corner !== void 0) out.corner = f.corner;
  if (f.marginX !== void 0 || f.marginY !== void 0) {
    out.margin = f.marginX === f.marginY && f.marginX !== void 0 ? f.marginX : { x: f.marginX, y: f.marginY };
  }
  if (f.fontSize !== void 0) out.fontSize = f.fontSize;
  if (f.opacity !== void 0) out.opacity = f.opacity;
  if (f.backgroundColor !== void 0) out.backgroundColor = f.backgroundColor;
  if (f.textColor !== void 0) out.textColor = f.textColor;
  if (f.accentColor !== void 0) out.accentColor = f.accentColor;
  return out;
}

// src/editors/layers/minimap-layer/fields.ts
var LAYOUT_FIELDS = [
  { name: "width", type: "number", label: "Width", min: 0, step: 10, description: "Minimap width in screen px. Default 200." },
  { name: "height", type: "number", label: "Height", min: 0, step: 10, description: "Minimap height in screen px. Default 150." },
  {
    name: "position",
    type: "select",
    label: "Position",
    description: "Anchor corner inside the viewport.",
    options: [
      { value: "top-left", label: "Top-left" },
      { value: "top-right", label: "Top-right" },
      { value: "bottom-left", label: "Bottom-left" },
      { value: "bottom-right", label: "Bottom-right" }
    ]
  },
  { name: "margin", type: "number", label: "Margin", min: 0, step: 1, description: "Symmetric inset from the corner, in screen px. Default 10." },
  { name: "padding", type: "number", label: "Padding", min: 0, step: 1, description: "World-space padding around node bounds. Default 20." },
  { name: "enableDrag", type: "boolean", label: "Enable drag", description: "Dragging the minimap pans the main camera." },
  {
    name: "mode",
    type: "select",
    label: "Theme mode",
    description: "How light/dark colour variants resolve.",
    options: [
      { value: "auto", label: "Auto (follow theme)" },
      { value: "light", label: "Light" },
      { value: "dark", label: "Dark" }
    ]
  }
];
var CHROME_FIELDS = [
  { name: "backgroundColor", type: "color", label: "Background", presetColors: [...COLOR_PRESETS], description: "Backdrop fill. Default #1a1a2e." },
  { name: "borderColor", type: "color", label: "Border color", presetColors: [...COLOR_PRESETS], description: "Border stroke colour. Default #444444." },
  { name: "borderWidth", type: "number", label: "Border width", min: 0, step: 0.5 }
];
var VIEWPORT_FIELDS = [
  { name: "viewportFill", type: "color", label: "Viewport fill", presetColors: [...COLOR_PRESETS], description: "Viewport indicator fill. Default #4a90d9." },
  { name: "viewportStroke", type: "color", label: "Viewport stroke", presetColors: [...COLOR_PRESETS], description: "Viewport indicator stroke. Default #2a70b9." },
  { name: "viewportFillAlpha", type: "number", label: "Viewport fill alpha", min: 0, max: 1, step: 0.05 },
  { name: "viewportStrokeWidth", type: "number", label: "Viewport stroke width", min: 0, step: 0.5 }
];
var MASK_FIELDS = [
  { name: "maskEnabled", type: "boolean", label: "Enable mask", description: "Dim everything outside the viewport rectangle, spotlighting the visible region. Default on." },
  { name: "maskColor", type: "color", label: "Mask color", presetColors: [...COLOR_PRESETS], description: "Out-of-viewport overlay colour. Default #000000." },
  { name: "maskAlpha", type: "number", label: "Mask alpha", min: 0, max: 1, step: 0.05, description: "Out-of-viewport overlay alpha 0\u20131. Default 0.5." }
];
var withGroup2 = (group) => (f) => ({ ...f, group });
var miniMapLayerFields = [
  ...LAYOUT_FIELDS.map(withGroup2("Layout")),
  ...CHROME_FIELDS.map(withGroup2("Chrome")),
  ...VIEWPORT_FIELDS.map(withGroup2("Viewport")),
  ...MASK_FIELDS.map(withGroup2("Mask"))
];

// src/editors/layers/minimap-layer/mapping.ts
function colorToField2(v) {
  if (typeof v === "number") return numberToHex(v);
  return void 0;
}
function marginToField(v) {
  return typeof v === "number" ? v : void 0;
}
function optionsToForm3(o = {}) {
  return {
    width: o.width,
    height: o.height,
    backgroundColor: colorToField2(o.backgroundColor),
    borderColor: colorToField2(o.borderColor),
    borderWidth: o.borderWidth,
    viewportFill: colorToField2(o.viewportFill),
    viewportStroke: colorToField2(o.viewportStroke),
    viewportFillAlpha: o.viewportFillAlpha,
    viewportStrokeWidth: o.viewportStrokeWidth,
    // Mask is on by default (matches the engine's `MiniMapLayer` default), so an
    // unseeded editor shows it enabled rather than unchecked.
    maskEnabled: o.maskEnabled ?? true,
    maskColor: colorToField2(o.maskColor),
    maskAlpha: o.maskAlpha,
    padding: o.padding,
    enableDrag: o.enableDrag,
    position: o.position,
    mode: o.mode,
    margin: marginToField(o.margin)
  };
}
function formToOptions3(f) {
  const out = {};
  if (f.width !== void 0) out.width = f.width;
  if (f.height !== void 0) out.height = f.height;
  if (f.backgroundColor) out.backgroundColor = hexToNumber(f.backgroundColor);
  if (f.borderColor) out.borderColor = hexToNumber(f.borderColor);
  if (f.borderWidth !== void 0) out.borderWidth = f.borderWidth;
  if (f.viewportFill) out.viewportFill = hexToNumber(f.viewportFill);
  if (f.viewportStroke) out.viewportStroke = hexToNumber(f.viewportStroke);
  if (f.viewportFillAlpha !== void 0) out.viewportFillAlpha = f.viewportFillAlpha;
  if (f.viewportStrokeWidth !== void 0) out.viewportStrokeWidth = f.viewportStrokeWidth;
  if (f.maskEnabled !== void 0) out.maskEnabled = f.maskEnabled;
  if (f.maskColor) out.maskColor = hexToNumber(f.maskColor);
  if (f.maskAlpha !== void 0) out.maskAlpha = f.maskAlpha;
  if (f.padding !== void 0) out.padding = f.padding;
  if (f.enableDrag !== void 0) out.enableDrag = f.enableDrag;
  if (f.position !== void 0) out.position = f.position;
  if (f.mode !== void 0) out.mode = f.mode;
  if (f.margin !== void 0) out.margin = f.margin;
  return out;
}

// src/editors/layers/graph-legend-layer/fields.ts
var CONTENT_FIELDS = [
  { name: "title", type: "text", label: "Title", description: "Panel heading. Leave empty for none. Default 'Legend'." },
  { name: "showNodes", type: "boolean", label: "Show node types", description: "Include the node-type section." },
  { name: "showEdges", type: "boolean", label: "Show edge types", description: "Include the edge-type section." },
  { name: "nodesTitle", type: "text", label: "Node section title", description: "Heading above the node rows. Empty hides it. Default 'Nodes'." },
  { name: "edgesTitle", type: "text", label: "Edge section title", description: "Heading above the edge rows. Empty hides it. Default 'Edges'." },
  {
    name: "sort",
    type: "select",
    label: "Sort rows by",
    description: "Row ordering within each section.",
    options: [
      { value: "count-desc", label: "Count (most first)" },
      { value: "name-asc", label: "Name (A\u2013Z)" },
      { value: "insertion", label: "First appearance" }
    ]
  },
  { name: "maxRows", type: "number", label: "Max rows per section", min: 0, step: 1, description: 'Extra rows collapse into "+N more". 0 = no cap. Default 12.' },
  { name: "hideEmpty", type: "boolean", label: "Hide empty types", description: "Drop rows whose visible count is 0 (fully filtered out). Default off." }
];
var COUNT_FIELDS = [
  { name: "showCounts", type: "boolean", label: "Show counts", description: "Show how many of each type are in the canvas." },
  {
    name: "countMode",
    type: "select",
    label: "Count mode",
    description: "Which number(s) each row shows.",
    options: [
      { value: "both", label: "Visible / total" },
      { value: "visible", label: "Visible only" },
      { value: "total", label: "Total only" }
    ]
  }
];
var INTERACTION_FIELDS = [
  { name: "toggleOnClick", type: "boolean", label: "Toggle type on click", description: "Clicking a row hides/shows every element of that type; a toggled-off row renders struck through and muted. Default off." },
  { name: "hiddenTypeOpacity", type: "number", label: "Toggled-off opacity", min: 0.1, max: 1, step: 0.05, description: "Row opacity when its type is toggled off. Default 0.45." }
];
var LAYOUT_FIELDS2 = [
  {
    name: "position",
    type: "select",
    label: "Position",
    description: "Anchor corner inside the viewport.",
    options: [
      { value: "top-left", label: "Top-left" },
      { value: "top-right", label: "Top-right" },
      { value: "bottom-left", label: "Bottom-left" },
      { value: "bottom-right", label: "Bottom-right" }
    ]
  },
  { name: "marginX", type: "number", label: "Margin X", min: 0, step: 1, description: "Horizontal inset from the corner, in px. Default 10." },
  { name: "marginY", type: "number", label: "Margin Y", min: 0, step: 1, description: "Vertical inset from the corner, in px. Default 10." }
];
var CHROME_FIELDS2 = [
  { name: "fontSize", type: "number", label: "Font size", min: 6, max: 32, step: 1, description: "Row text size in px. Default 11." },
  { name: "swatchSize", type: "number", label: "Swatch size", min: 4, max: 32, step: 1, description: "Node swatch diameter in px; the edge line derives its length from it. Default 10." },
  { name: "opacity", type: "number", label: "Opacity", min: 0, max: 1, step: 0.01, description: "Panel opacity 0\u20131. Default 0.95." },
  { name: "borderRadius", type: "number", label: "Corner radius", min: 0, step: 1, description: "Panel corner radius in px. Default 6." },
  { name: "backgroundColor", type: "text", label: "Background colour", description: "Panel background CSS colour. Accepts rgba()." },
  { name: "textColor", type: "color", label: "Text colour", presetColors: [...COLOR_PRESETS], description: "Row text colour." },
  { name: "mutedColor", type: "color", label: "Muted colour", presetColors: [...COLOR_PRESETS], description: "Section headings and counts." },
  { name: "borderColor", type: "text", label: "Border colour", description: "Panel border CSS colour. Accepts rgba()." },
  { name: "fallbackColor", type: "color", label: "Fallback swatch", presetColors: [...COLOR_PRESETS], description: "Swatch colour for a type whose style resolves no colour. Default #9ca3af." },
  {
    name: "mode",
    type: "select",
    label: "Theme mode",
    description: "How light/dark colour variants resolve.",
    options: [
      { value: "auto", label: "Auto (follow theme)" },
      { value: "light", label: "Light" },
      { value: "dark", label: "Dark" }
    ]
  }
];
var withGroup3 = (group) => (f) => ({ ...f, group });
var graphLegendLayerFields = [
  ...CONTENT_FIELDS.map(withGroup3("Content")),
  ...COUNT_FIELDS.map(withGroup3("Counts")),
  ...INTERACTION_FIELDS.map(withGroup3("Interaction")),
  ...LAYOUT_FIELDS2.map(withGroup3("Layout")),
  ...CHROME_FIELDS2.map(withGroup3("Chrome"))
];

// src/editors/layers/graph-legend-layer/mapping.ts
function colorToField3(v) {
  return typeof v === "string" ? v : void 0;
}
function titleToField(v) {
  if (v === false) return "";
  return v;
}
function optionsToForm4(o = {}) {
  const marginX = typeof o.margin === "number" ? o.margin : o.margin?.x;
  const marginY = typeof o.margin === "number" ? o.margin : o.margin?.y;
  return {
    title: titleToField(o.title),
    showNodes: o.showNodes,
    showEdges: o.showEdges,
    nodesTitle: titleToField(o.nodesTitle),
    edgesTitle: titleToField(o.edgesTitle),
    showCounts: o.showCounts,
    countMode: o.countMode,
    sort: o.sort,
    maxRows: o.maxRows,
    hideEmpty: o.hideEmpty,
    fallbackColor: o.fallbackColor === void 0 ? void 0 : numberToHex(o.fallbackColor),
    toggleOnClick: o.toggleOnClick,
    hiddenTypeOpacity: o.hiddenTypeOpacity,
    position: o.position,
    marginX,
    marginY,
    fontSize: o.fontSize,
    opacity: o.opacity,
    swatchSize: o.swatchSize,
    backgroundColor: colorToField3(o.backgroundColor),
    textColor: colorToField3(o.textColor),
    mutedColor: colorToField3(o.mutedColor),
    borderColor: colorToField3(o.borderColor),
    borderRadius: o.borderRadius,
    mode: o.mode
  };
}
function formToOptions4(f) {
  const out = {};
  if (f.title !== void 0) out.title = f.title;
  if (f.showNodes !== void 0) out.showNodes = f.showNodes;
  if (f.showEdges !== void 0) out.showEdges = f.showEdges;
  if (f.nodesTitle !== void 0) out.nodesTitle = f.nodesTitle;
  if (f.edgesTitle !== void 0) out.edgesTitle = f.edgesTitle;
  if (f.showCounts !== void 0) out.showCounts = f.showCounts;
  if (f.countMode !== void 0) out.countMode = f.countMode;
  if (f.sort !== void 0) out.sort = f.sort;
  if (f.maxRows !== void 0) out.maxRows = f.maxRows;
  if (f.hideEmpty !== void 0) out.hideEmpty = f.hideEmpty;
  if (f.fallbackColor) out.fallbackColor = hexToNumber(f.fallbackColor);
  if (f.toggleOnClick !== void 0) out.toggleOnClick = f.toggleOnClick;
  if (f.hiddenTypeOpacity !== void 0) out.hiddenTypeOpacity = f.hiddenTypeOpacity;
  if (f.position !== void 0) out.position = f.position;
  if (f.marginX !== void 0 || f.marginY !== void 0) {
    out.margin = f.marginX === f.marginY && f.marginX !== void 0 ? f.marginX : { x: f.marginX, y: f.marginY };
  }
  if (f.fontSize !== void 0) out.fontSize = f.fontSize;
  if (f.opacity !== void 0) out.opacity = f.opacity;
  if (f.swatchSize !== void 0) out.swatchSize = f.swatchSize;
  if (f.backgroundColor) out.backgroundColor = f.backgroundColor;
  if (f.textColor) out.textColor = f.textColor;
  if (f.mutedColor) out.mutedColor = f.mutedColor;
  if (f.borderColor) out.borderColor = f.borderColor;
  if (f.borderRadius !== void 0) out.borderRadius = f.borderRadius;
  if (f.mode !== void 0) out.mode = f.mode;
  return out;
}

// src/editors/layers/density-contour-fill-layer/fields.ts
var PALETTE_OPTIONS = [
  { value: "blues", label: "Blues" },
  { value: "greens", label: "Greens" },
  { value: "oranges", label: "Oranges" },
  { value: "purples", label: "Purples" },
  { value: "reds", label: "Reds" },
  { value: "viridis", label: "Viridis" },
  { value: "plasma", label: "Plasma" },
  { value: "magma", label: "Magma" },
  { value: "inferno", label: "Inferno" },
  { value: "warm", label: "Warm" },
  { value: "cool", label: "Cool" }
];
var withGroup4 = (group) => (f) => ({ ...f, group });
var DENSITY_FIELDS = [
  { name: "bandwidth", type: "number", label: "Bandwidth", min: 1, max: 200, step: 1, description: "Kernel bandwidth in world units. Larger = smoother, broader blobs." },
  { name: "thresholds", type: "number", label: "Bands", min: 1, max: 60, step: 1, description: "Number of iso-bands d3-contour computes." },
  { name: "cellSize", type: "number", label: "Cell size", min: 1, max: 16, step: 1, description: "Grid cell size in world units. Must be a power of two (1, 2, 4, 8, 16)." },
  { name: "padding", type: "number", label: "Padding", min: 0, max: 200, step: 1, description: "Padding around the node bounding box before building the grid." }
];
var COLOR_FIELDS = [
  { name: "palette", type: "select", label: "Palette", options: PALETTE_OPTIONS, description: "Named colour ramp for the bands, low-density to high-density." },
  { name: "paletteRangeStart", type: "number", label: "Palette start", min: 0, max: 1, step: 0.01, description: "Ramp start fraction 0..1. Applied only when both start + end are set." },
  { name: "paletteRangeEnd", type: "number", label: "Palette end", min: 0, max: 1, step: 0.01, description: "Ramp end fraction 0..1. Applied only when both start + end are set." },
  { name: "fillOpacity", type: "number", label: "Fill opacity", min: 0, max: 1, step: 0.01, description: "Band fill alpha 0..1. Default 0.4." }
];
var LIFECYCLE_FIELDS = [
  {
    name: "recompute",
    type: "select",
    label: "Recompute",
    options: [
      { value: "auto", label: "Auto (debounced)" },
      { value: "manual", label: "Manual" }
    ],
    description: "How the overlay recomputes: on source changes (auto) or only on demand (manual)."
  },
  { name: "recomputeDebounceMs", type: "number", label: "Debounce (ms)", min: 0, max: 2e3, step: 10, description: "Debounce window for auto recomputes." }
];
var densityContourFillLayerFields = [
  ...DENSITY_FIELDS.map(withGroup4("Density")),
  ...COLOR_FIELDS.map(withGroup4("Colour")),
  ...LIFECYCLE_FIELDS.map(withGroup4("Lifecycle"))
];

// src/editors/layers/density-contour-fill-layer/mapping.ts
function optionsToForm5(o = {}) {
  return {
    bandwidth: o.bandwidth,
    thresholds: typeof o.thresholds === "number" ? o.thresholds : void 0,
    cellSize: o.cellSize,
    padding: o.padding,
    palette: o.palette,
    paletteRangeStart: o.paletteRangeStart,
    paletteRangeEnd: o.paletteRangeEnd,
    fillOpacity: o.fillOpacity,
    recompute: o.recompute,
    recomputeDebounceMs: o.recomputeDebounceMs
  };
}
function formToOptions5(f) {
  const out = {};
  if (f.bandwidth !== void 0) out.bandwidth = f.bandwidth;
  if (f.thresholds !== void 0) out.thresholds = f.thresholds;
  if (f.cellSize !== void 0) out.cellSize = f.cellSize;
  if (f.padding !== void 0) out.padding = f.padding;
  if (f.palette !== void 0) out.palette = f.palette;
  if (f.paletteRangeStart !== void 0) out.paletteRangeStart = f.paletteRangeStart;
  if (f.paletteRangeEnd !== void 0) out.paletteRangeEnd = f.paletteRangeEnd;
  if (f.fillOpacity !== void 0) out.fillOpacity = f.fillOpacity;
  if (f.recompute !== void 0) out.recompute = f.recompute;
  if (f.recomputeDebounceMs !== void 0) out.recomputeDebounceMs = f.recomputeDebounceMs;
  return out;
}

// src/editors/layers/density-contour-stroke-layer/fields.ts
var PALETTE_OPTIONS2 = [
  { value: "blues", label: "Blues" },
  { value: "greens", label: "Greens" },
  { value: "oranges", label: "Oranges" },
  { value: "purples", label: "Purples" },
  { value: "reds", label: "Reds" },
  { value: "viridis", label: "Viridis" },
  { value: "plasma", label: "Plasma" },
  { value: "magma", label: "Magma" },
  { value: "inferno", label: "Inferno" },
  { value: "warm", label: "Warm" },
  { value: "cool", label: "Cool" }
];
var withGroup5 = (group) => (f) => ({ ...f, group });
var DENSITY_FIELDS2 = [
  { name: "bandwidth", type: "number", label: "Bandwidth", min: 1, max: 200, step: 1, description: "Kernel bandwidth in world units. Larger = smoother, broader blobs." },
  { name: "thresholds", type: "number", label: "Bands", min: 1, max: 60, step: 1, description: "Number of iso-bands d3-contour computes." },
  { name: "cellSize", type: "number", label: "Cell size", min: 1, max: 16, step: 1, description: "Grid cell size in world units. Must be a power of two (1, 2, 4, 8, 16)." },
  { name: "padding", type: "number", label: "Padding", min: 0, max: 200, step: 1, description: "Padding around the node bounding box before building the grid." }
];
var strokeFields = (values) => [
  {
    name: "strokePalette",
    type: "boolean",
    label: "Palette stroke",
    description: "Colour each iso-line from the palette instead of a constant swatch."
  },
  ...values.strokePalette ? [
    { name: "palette", type: "select", label: "Palette", options: PALETTE_OPTIONS2, description: "Named colour ramp for the iso-lines, low-density to high-density." },
    { name: "paletteRangeStart", type: "number", label: "Palette start", min: 0, max: 1, step: 0.01, description: "Ramp start fraction 0..1. Applied only when both start + end are set." },
    { name: "paletteRangeEnd", type: "number", label: "Palette end", min: 0, max: 1, step: 0.01, description: "Ramp end fraction 0..1. Applied only when both start + end are set." }
  ] : [
    { name: "strokeColor", type: "color", label: "Stroke color", presetColors: [...COLOR_PRESETS], description: "Constant iso-line colour." }
  ],
  { name: "strokeWidth", type: "number", label: "Stroke width", min: 0, max: 10, step: 0.25, description: "Constant iso-line width in world units." }
];
var INDEX_FIELDS = [
  { name: "indexEvery", type: "number", label: "Index every", min: 1, max: 20, step: 1, description: 'Every Nth band is stroked as a heavy "index" contour.' },
  { name: "indexMajorWidth", type: "number", label: "Major width", min: 0, max: 10, step: 0.25, description: "Width of the index (major) contours." },
  { name: "indexMinorWidth", type: "number", label: "Minor width", min: 0, max: 10, step: 0.25, description: "Width of the in-between (minor) contours." }
];
var LIFECYCLE_FIELDS2 = [
  {
    name: "recompute",
    type: "select",
    label: "Recompute",
    options: [
      { value: "auto", label: "Auto (debounced)" },
      { value: "manual", label: "Manual" }
    ],
    description: "How the overlay recomputes: on source changes (auto) or only on demand (manual)."
  },
  { name: "recomputeDebounceMs", type: "number", label: "Debounce (ms)", min: 0, max: 2e3, step: 10, description: "Debounce window for auto recomputes." }
];
function densityContourStrokeLayerFields(values = {}) {
  return [
    ...DENSITY_FIELDS2.map(withGroup5("Density")),
    ...strokeFields(values).map(withGroup5("Stroke")),
    ...INDEX_FIELDS.map(withGroup5("Index contours")),
    ...LIFECYCLE_FIELDS2.map(withGroup5("Lifecycle"))
  ];
}

// src/editors/layers/density-contour-stroke-layer/mapping.ts
function optionsToForm6(o = {}) {
  return {
    bandwidth: o.bandwidth,
    thresholds: typeof o.thresholds === "number" ? o.thresholds : void 0,
    cellSize: o.cellSize,
    padding: o.padding,
    palette: o.palette,
    paletteRangeStart: o.paletteRangeStart,
    paletteRangeEnd: o.paletteRangeEnd,
    strokePalette: o.strokeColor !== void 0 ? o.strokeColor === "palette" : void 0,
    strokeColor: typeof o.strokeColor === "number" ? numberToHex(o.strokeColor) : void 0,
    strokeWidth: typeof o.strokeWidth === "number" ? o.strokeWidth : void 0,
    indexEvery: o.indexEvery,
    indexMajorWidth: o.indexMajorWidth,
    indexMinorWidth: o.indexMinorWidth,
    recompute: o.recompute,
    recomputeDebounceMs: o.recomputeDebounceMs
  };
}
function formToOptions6(f) {
  const out = {};
  if (f.bandwidth !== void 0) out.bandwidth = f.bandwidth;
  if (f.thresholds !== void 0) out.thresholds = f.thresholds;
  if (f.cellSize !== void 0) out.cellSize = f.cellSize;
  if (f.padding !== void 0) out.padding = f.padding;
  if (f.palette !== void 0) out.palette = f.palette;
  if (f.paletteRangeStart !== void 0) out.paletteRangeStart = f.paletteRangeStart;
  if (f.paletteRangeEnd !== void 0) out.paletteRangeEnd = f.paletteRangeEnd;
  if (f.strokePalette !== void 0) {
    if (f.strokePalette) out.strokeColor = "palette";
    else if (f.strokeColor) out.strokeColor = hexToNumber(f.strokeColor);
  } else if (f.strokeColor) {
    out.strokeColor = hexToNumber(f.strokeColor);
  }
  if (f.strokeWidth !== void 0) out.strokeWidth = f.strokeWidth;
  if (f.indexEvery !== void 0) out.indexEvery = f.indexEvery;
  if (f.indexMajorWidth !== void 0) out.indexMajorWidth = f.indexMajorWidth;
  if (f.indexMinorWidth !== void 0) out.indexMinorWidth = f.indexMinorWidth;
  if (f.recompute !== void 0) out.recompute = f.recompute;
  if (f.recomputeDebounceMs !== void 0) out.recomputeDebounceMs = f.recomputeDebounceMs;
  return out;
}

// src/editors/layers/bubble-sets-layer/fields.ts
var withGroup6 = (group) => (f) => ({ ...f, group });
var INFLUENCE_FIELDS = [
  { name: "nodeR0", type: "number", label: "Node radius (full)", min: 0, max: 200, step: 1e-3, description: "Node-influence inner radius \u2014 full influence, world units. On a map a few thousandths (0.006)." },
  { name: "nodeR1", type: "number", label: "Node radius (falloff)", min: 0, max: 400, step: 1e-3, description: "Node-influence outer radius \u2014 zero influence, world units. On a map a few hundredths (0.02)." },
  { name: "edgeR0", type: "number", label: "Edge radius (full)", min: 0, max: 200, step: 1e-3, description: "Edge-influence inner radius, world units." },
  { name: "edgeR1", type: "number", label: "Edge radius (falloff)", min: 0, max: 400, step: 1e-3, description: "Edge-influence outer radius, world units." },
  { name: "morphBuffer", type: "number", label: "Padding", min: 0, max: 100, step: 1e-3, description: "Padding around the energy grid before sampling, world units." }
];
var styleFields = (values) => [
  {
    name: "smoothness",
    type: "select",
    label: "Smoothness",
    options: [
      { value: "chaikin", label: "Chaikin (organic)" },
      { value: "bspline", label: "B-spline (tight)" },
      { value: "none", label: "None (jagged)" }
    ],
    description: "Contour smoothing algorithm."
  },
  ...values.smoothness === "chaikin" ? [
    { name: "chaikinIterations", type: "number", label: "Chaikin iterations", min: 1, max: 8, step: 1, description: "Corner-cutting passes; each doubles the point count." }
  ] : [],
  { name: "styleFill", type: "color", label: "Fill color", presetColors: [...COLOR_PRESETS], description: "Default set fill colour." },
  { name: "styleFillOpacity", type: "number", label: "Fill opacity", min: 0, max: 1, step: 0.01, description: "Default set fill alpha 0..1." },
  { name: "styleStroke", type: "color", label: "Stroke color", presetColors: [...COLOR_PRESETS], description: "Default set stroke colour." },
  { name: "styleStrokeOpacity", type: "number", label: "Stroke opacity", min: 0, max: 1, step: 0.01, description: "Default set stroke alpha 0..1." },
  { name: "styleStrokeWidth", type: "number", label: "Stroke width", min: 0, max: 20, step: 0.5, description: "Default set stroke width in world units." }
];
var COMPUTE_FIELDS = [
  { name: "pixelGroup", type: "number", label: "Grid resolution", min: 1e-4, max: 32, step: 1e-3, description: "Grid cell size in world units. Smaller = sharper, costlier. Scale it to your canvas: 4 for a graph, ~0.002 on a map (the whole earth is 512 units across there)." },
  { name: "maxRoutingIterations", type: "number", label: "Routing iterations", min: 1, max: 1e3, step: 1, description: "Max routing iterations to wrap obstacles." },
  { name: "maxMarchingIterations", type: "number", label: "Marching iterations", min: 1, max: 200, step: 1, description: "Max marching-squares refinement iterations." }
];
var LIFECYCLE_FIELDS3 = [
  {
    name: "recompute",
    type: "select",
    label: "Recompute",
    options: [
      { value: "auto", label: "Auto (debounced)" },
      { value: "manual", label: "Manual" }
    ],
    description: "How the overlay recomputes: on source changes (auto) or only on demand (manual)."
  },
  { name: "recomputeDebounceMs", type: "number", label: "Debounce (ms)", min: 0, max: 2e3, step: 10, description: "Debounce window for auto recomputes." }
];
function bubbleSetsLayerFields(values = {}) {
  return [
    ...INFLUENCE_FIELDS.map(withGroup6("Influence")),
    ...styleFields(values).map(withGroup6("Style")),
    ...COMPUTE_FIELDS.map(withGroup6("Compute")),
    ...LIFECYCLE_FIELDS3.map(withGroup6("Lifecycle"))
  ];
}

// src/editors/layers/bubble-sets-layer/mapping.ts
function optionsToForm7(o = {}) {
  const s = o.style ?? {};
  return {
    pixelGroup: o.pixelGroup,
    nodeR0: o.nodeR0,
    nodeR1: o.nodeR1,
    edgeR0: o.edgeR0,
    edgeR1: o.edgeR1,
    morphBuffer: o.morphBuffer,
    maxRoutingIterations: o.maxRoutingIterations,
    maxMarchingIterations: o.maxMarchingIterations,
    smoothness: o.smoothness,
    chaikinIterations: o.chaikinIterations,
    styleFill: typeof s.fill === "number" ? numberToHex(s.fill) : void 0,
    styleFillOpacity: s.fillOpacity,
    styleStroke: typeof s.stroke === "number" ? numberToHex(s.stroke) : void 0,
    styleStrokeOpacity: s.strokeOpacity,
    styleStrokeWidth: s.strokeWidth,
    recompute: o.recompute,
    recomputeDebounceMs: o.recomputeDebounceMs
  };
}
function formToOptions7(f) {
  const out = {};
  if (f.pixelGroup !== void 0) out.pixelGroup = f.pixelGroup;
  if (f.nodeR0 !== void 0) out.nodeR0 = f.nodeR0;
  if (f.nodeR1 !== void 0) out.nodeR1 = f.nodeR1;
  if (f.edgeR0 !== void 0) out.edgeR0 = f.edgeR0;
  if (f.edgeR1 !== void 0) out.edgeR1 = f.edgeR1;
  if (f.morphBuffer !== void 0) out.morphBuffer = f.morphBuffer;
  if (f.maxRoutingIterations !== void 0) out.maxRoutingIterations = f.maxRoutingIterations;
  if (f.maxMarchingIterations !== void 0) out.maxMarchingIterations = f.maxMarchingIterations;
  if (f.smoothness !== void 0) out.smoothness = f.smoothness;
  if (f.chaikinIterations !== void 0) out.chaikinIterations = f.chaikinIterations;
  if (f.recompute !== void 0) out.recompute = f.recompute;
  if (f.recomputeDebounceMs !== void 0) out.recomputeDebounceMs = f.recomputeDebounceMs;
  const style = {};
  if (f.styleFill) style.fill = hexToNumber(f.styleFill);
  if (f.styleFillOpacity !== void 0) style.fillOpacity = f.styleFillOpacity;
  if (f.styleStroke) style.stroke = hexToNumber(f.styleStroke);
  if (f.styleStrokeOpacity !== void 0) style.strokeOpacity = f.styleStrokeOpacity;
  if (f.styleStrokeWidth !== void 0) style.strokeWidth = f.styleStrokeWidth;
  if (Object.keys(style).length > 0) out.style = style;
  return out;
}

// src/editors/layers/map-layer/fields.ts
var withGroup7 = (group) => (f) => ({ ...f, group });
var BASEMAP_FIELDS = [
  {
    name: "basemap",
    type: "select",
    label: "Basemap",
    description: "Built-in OpenFreeMap basemap, used when no style URL below applies. Auto follows light / dark; Themed also tints the map with the active theme family's colours.",
    options: [
      { value: "light", label: "Light" },
      { value: "dark", label: "Dark" },
      { value: "auto", label: "Auto (follow theme)" },
      { value: "themed", label: "Themed (tint from theme)" }
    ]
  },
  { name: "styleUrl", type: "text", label: "Style URL", description: "MapLibre style URL. Overrides the Basemap above. With neither set the map is blank (no outside request)." },
  { name: "styleUrlDark", type: "text", label: "Dark style URL", description: "Basemap style while the canvas theme is dark, e.g. https://tiles.openfreemap.org/styles/dark. Empty = use the Style URL in both themes." }
];
var VIEW_FIELDS = [
  { name: "centerLng", type: "number", label: "Center longitude", min: -180, max: 180, step: 1e-4, description: "Initial centre longitude in degrees." },
  { name: "centerLat", type: "number", label: "Center latitude", min: -90, max: 90, step: 1e-4, description: "Initial centre latitude in degrees." },
  { name: "zoom", type: "number", label: "Zoom", min: 0, max: 22, step: 0.1, description: "Initial MapLibre zoom level (0..22)." },
  { name: "minZoom", type: "number", label: "Min zoom", min: 0, max: 22, step: 0.1, description: "Minimum allowed MapLibre zoom." },
  { name: "maxZoom", type: "number", label: "Max zoom", min: 0, max: 22, step: 0.1, description: "Maximum allowed MapLibre zoom." }
];
var INPUT_FIELDS = [
  {
    name: "passInputToMap",
    type: "boolean",
    label: "Pass input to map",
    description: "Pixi canvas is pointer-transparent so MapLibre receives pan / zoom / click. Default on."
  }
];
var mapLayerFields = [
  ...BASEMAP_FIELDS.map(withGroup7("Basemap")),
  ...VIEW_FIELDS.map(withGroup7("View")),
  ...INPUT_FIELDS.map(withGroup7("Input"))
];

// src/editors/layers/map-layer/mapping.ts
function optionsToForm8(o = {}) {
  return {
    styleUrl: o.styleUrl,
    styleUrlDark: o.styleUrlDark,
    basemap: o.basemap,
    centerLng: o.center?.[0],
    centerLat: o.center?.[1],
    zoom: o.zoom,
    minZoom: o.minZoom,
    maxZoom: o.maxZoom,
    passInputToMap: o.passInputToMap
  };
}
function formToOptions8(f) {
  const out = {};
  if (f.styleUrl) out.styleUrl = f.styleUrl;
  if (f.styleUrlDark) out.styleUrlDark = f.styleUrlDark;
  if (f.basemap) out.basemap = f.basemap;
  if (f.centerLng !== void 0 && f.centerLat !== void 0) {
    out.center = [f.centerLng, f.centerLat];
  }
  if (f.zoom !== void 0) out.zoom = f.zoom;
  if (f.minZoom !== void 0) out.minZoom = f.minZoom;
  if (f.maxZoom !== void 0) out.maxZoom = f.maxZoom;
  if (f.passInputToMap !== void 0) out.passInputToMap = f.passInputToMap;
  return out;
}

// src/editors/behaviours/drag-pan/fields.ts
var dragPanFields = [
  {
    name: "modifier",
    type: "select",
    label: "Modifier key",
    description: "Which key must be held to pan. `none` = any left-drag pans.",
    options: [
      { label: "None", value: "none" },
      { label: "Space", value: "space" },
      { label: "Shift", value: "shift" },
      { label: "Alt / Option", value: "alt" }
    ]
  },
  {
    name: "mouseButtons",
    type: "select",
    label: "Mouse buttons",
    description: "Which mouse buttons trigger a pan drag.",
    options: [
      { label: "All", value: "all" },
      { label: "Left", value: "left" },
      { label: "Right", value: "right" },
      { label: "Middle", value: "middle" }
    ]
  },
  {
    name: "decelerate",
    type: "boolean",
    label: "Decelerate",
    description: "Add momentum glide after the pointer lifts."
  },
  {
    name: "dragCursor",
    type: "text",
    label: "Drag cursor",
    description: "CSS cursor shown while panning. Default 'grabbing'."
  }
];

// src/editors/behaviours/drag-pan/mapping.ts
function optionsToForm9(o = {}) {
  return {
    modifier: o.modifier,
    mouseButtons: o.mouseButtons,
    decelerate: o.decelerate,
    dragCursor: o.dragCursor
  };
}
function formToOptions9(f) {
  const out = {};
  if (f.modifier !== void 0) out.modifier = f.modifier;
  if (f.mouseButtons !== void 0) out.mouseButtons = f.mouseButtons;
  if (f.decelerate !== void 0) out.decelerate = f.decelerate;
  if (f.dragCursor !== void 0) out.dragCursor = f.dragCursor;
  return out;
}

// src/editors/behaviours/pinch-zoom/fields.ts
var pinchZoomFields = [
  {
    name: "noDrag",
    type: "boolean",
    label: "No drag",
    description: "Pinch only zooms; suppress the implicit two-finger pan."
  },
  {
    name: "percent",
    type: "number",
    label: "Zoom speed",
    min: 0,
    max: 1,
    step: 0.01,
    description: "Zoom speed multiplier. Default 0.1 (10%)."
  }
];

// src/editors/behaviours/pinch-zoom/mapping.ts
function optionsToForm10(o = {}) {
  return {
    noDrag: o.noDrag,
    percent: o.percent
  };
}
function formToOptions10(f) {
  const out = {};
  if (f.noDrag !== void 0) out.noDrag = f.noDrag;
  if (f.percent !== void 0) out.percent = f.percent;
  return out;
}

// src/editors/behaviours/keyboard-camera/fields.ts
var keyboardCameraFields = [
  {
    name: "panStep",
    type: "number",
    label: "Pan step",
    min: 1,
    step: 1,
    description: "Pan distance per key press, in screen pixels. Default 40."
  },
  {
    name: "zoomFactor",
    type: "number",
    label: "Zoom factor",
    min: 1,
    step: 0.05,
    description: "Zoom multiplier per key press. 1.1 = 10% in/out. Default 1.1."
  }
];

// src/editors/behaviours/keyboard-camera/mapping.ts
function optionsToForm11(o = {}) {
  return {
    panStep: o.panStep,
    zoomFactor: o.zoomFactor
  };
}
function formToOptions11(f) {
  const out = {};
  if (f.panStep !== void 0) out.panStep = f.panStep;
  if (f.zoomFactor !== void 0) out.zoomFactor = f.zoomFactor;
  return out;
}

// src/editors/behaviours/keyboard-shortcuts/fields.ts
var keyboardShortcutsFields = [
  {
    name: "scope",
    type: "select",
    label: "Scope",
    options: [
      { label: "This canvas", value: "canvas" },
      { label: "Whole page", value: "document" }
    ],
    description: "This canvas: keys count after a click inside its app. Whole page: every key on the page."
  },
  {
    name: "bindingsText",
    type: "textarea",
    label: "Bindings",
    rows: 8,
    placeholder: 'mod+z \u2192 history.undo\nescape \u2192 tool.active {"value":"select"}',
    description: 'One per line: keys \u2192 command, then optional JSON args. mod = \u2318 on macOS, Ctrl elsewhere; "," separates alternative keys. Lines starting with # are ignored.'
  }
];

// src/editors/behaviours/keyboard-shortcuts/mapping.ts
var ARROW = "\u2192";
var ARROW_PATTERN = /\s*(?:→|->|=>)\s*/;
function bindingToLine(b) {
  const args = b.args === void 0 ? "" : ` ${JSON.stringify(b.args)}`;
  return `${b.keys} ${ARROW} ${b.command}${args}`;
}
function lineToBinding(line2) {
  const t = line2.trim();
  if (t === "" || t.startsWith("#")) return null;
  const parts = t.split(ARROW_PATTERN);
  if (parts.length < 2) return null;
  const keys = parts[0].trim();
  const rhs = parts.slice(1).join(" ").trim();
  const space = rhs.search(/\s/);
  const command = space < 0 ? rhs : rhs.slice(0, space);
  const argsText = space < 0 ? "" : rhs.slice(space).trim();
  if (!keys || !command) return null;
  if (argsText === "") return { keys, command };
  try {
    return { keys, command, args: JSON.parse(argsText) };
  } catch {
    return null;
  }
}
function optionsToForm12(o = {}) {
  return {
    scope: o.scope ?? "canvas",
    bindingsText: (o.bindings ?? []).map(bindingToLine).join("\n")
  };
}
function formToOptions12(f) {
  const out = {};
  if (f.scope !== void 0) out.scope = f.scope;
  if (f.bindingsText !== void 0) {
    out.bindings = f.bindingsText.split("\n").map(lineToBinding).filter((b) => b !== null);
  }
  return out;
}
function invalidBindingLines(text2) {
  const bad = [];
  text2.split("\n").forEach((line2, i) => {
    const t = line2.trim();
    if (t !== "" && !t.startsWith("#") && lineToBinding(line2) === null) bad.push(i + 1);
  });
  return bad;
}

// src/editors/behaviours/wheel-zoom/fields.ts
function wheelZoomFields(values = {}) {
  return [
    {
      name: "requireCtrl",
      type: "boolean",
      label: "Require Ctrl",
      description: "Only Ctrl+scroll zooms; plain scroll falls through to the page."
    },
    {
      name: "percent",
      type: "number",
      label: "Zoom speed",
      min: 0,
      max: 1,
      step: 0.01,
      description: "Zoom fraction per wheel tick. Default 0.1 (10%)."
    },
    {
      name: "smooth",
      type: "boolean",
      label: "Smooth scroll",
      description: "Ease-out zoom instead of an instant snap."
    },
    ...values.smooth ? [
      {
        name: "smoothFrames",
        type: "number",
        label: "Ease frames",
        min: 1,
        max: 60,
        step: 1,
        description: "Frame count for the ease-out. Higher = slower glide."
      }
    ] : []
  ];
}

// src/editors/behaviours/wheel-zoom/mapping.ts
function optionsToForm13(o = {}) {
  return {
    requireCtrl: o.requireCtrl,
    percent: o.percent,
    smooth: o.smooth !== void 0 ? o.smooth !== false : void 0,
    smoothFrames: typeof o.smooth === "number" ? o.smooth : void 0
  };
}
function formToOptions13(f) {
  const out = {};
  if (f.requireCtrl !== void 0) out.requireCtrl = f.requireCtrl;
  if (f.percent !== void 0) out.percent = f.percent;
  if (f.smooth !== void 0) out.smooth = f.smooth ? f.smoothFrames ?? 8 : false;
  return out;
}

// src/editors/behaviours/drag-shape/fields.ts
var dragShapeFields = [
  {
    name: "reRouteConnectors",
    type: "boolean",
    label: "Re-route connectors",
    description: "Recompute every connector after each move. Needed for obstacle-aware routers."
  },
  {
    name: "dragCursor",
    type: "text",
    label: "Drag cursor",
    description: "CSS cursor shown while dragging a shape. Default 'grabbing'."
  }
];

// src/editors/behaviours/drag-shape/mapping.ts
function optionsToForm14(o = {}) {
  return {
    reRouteConnectors: o.reRouteConnectors,
    dragCursor: o.dragCursor
  };
}
function formToOptions14(f) {
  const out = {};
  if (f.reRouteConnectors !== void 0) out.reRouteConnectors = f.reRouteConnectors;
  if (f.dragCursor !== void 0) out.dragCursor = f.dragCursor;
  return out;
}

// src/editors/behaviours/drag-node/fields.ts
var dragNodeFields = [
  {
    name: "dragCursor",
    type: "text",
    label: "Drag cursor",
    description: 'CSS cursor applied to the canvas while dragging. Default "grabbing".'
  },
  {
    name: "groupAware",
    type: "boolean",
    label: "Group aware",
    description: "Dragging an expanded group node translates its whole subtree together."
  },
  {
    name: "lockOnRelease",
    type: "boolean",
    label: "Lock on release",
    description: "Lock dragged nodes on drop so layouts keep them where the user placed them."
  },
  {
    name: "dragSelection",
    type: "boolean",
    label: "Drag selection",
    description: "Grabbing a selected node drags the whole selection together."
  },
  {
    name: "selectionState",
    type: "text",
    label: "Selection state",
    description: 'Layer visual-state name that marks a node as selected. Default "selected".'
  },
  {
    name: "selectionBodyDrag",
    type: "boolean",
    label: "Selection body drag",
    description: "Let a press in the empty space inside the selection box grab the whole set."
  },
  {
    name: "selectionBodyPadding",
    type: "number",
    label: "Selection body padding",
    min: 0,
    step: 1,
    description: "Extra world-space padding around the selection box for body-drag hit-testing."
  }
];

// src/editors/behaviours/drag-node/mapping.ts
function optionsToForm15(o = {}) {
  return {
    dragCursor: o.dragCursor,
    groupAware: o.groupAware,
    lockOnRelease: o.lockOnRelease,
    dragSelection: o.dragSelection,
    selectionState: o.selectionState,
    selectionBodyDrag: o.selectionBodyDrag,
    selectionBodyPadding: o.selectionBodyPadding
  };
}
function formToOptions15(f) {
  const out = {};
  if (f.dragCursor !== void 0) out.dragCursor = f.dragCursor;
  if (f.groupAware !== void 0) out.groupAware = f.groupAware;
  if (f.lockOnRelease !== void 0) out.lockOnRelease = f.lockOnRelease;
  if (f.dragSelection !== void 0) out.dragSelection = f.dragSelection;
  if (f.selectionState !== void 0) out.selectionState = f.selectionState;
  if (f.selectionBodyDrag !== void 0) out.selectionBodyDrag = f.selectionBodyDrag;
  if (f.selectionBodyPadding !== void 0) out.selectionBodyPadding = f.selectionBodyPadding;
  return out;
}

// src/editors/behaviours/hover-activate/fields.ts
var hoverActivateFields = [
  {
    name: "hoverEdges",
    type: "boolean",
    label: "Hover edges",
    description: "Whether hovering directly over an edge activates it. Off = nodes only (a hovered node\u2019s connecting edges still light up via degree)."
  },
  {
    name: "excludeNodeTypes",
    type: "text",
    label: "Exclude node types",
    description: "Comma-separated node types that never become the focal hover \u2014 scenery such as group frames. Neighbour highlighting is unaffected."
  },
  {
    name: "excludeGroups",
    type: "select",
    label: "Exclude groups",
    description: 'Which group frames never become the focal hover, by what they are rather than by type. "Expanded" (the default) makes an open frame scenery and leaves a collapsed one interactive.',
    options: [
      { value: "expanded", label: "Expanded frames" },
      { value: "always", label: "Every frame" },
      { value: "never", label: "Never \u2014 frames hover" }
    ]
  },
  {
    name: "excludeEdgeTypes",
    type: "text",
    label: "Exclude edge types",
    description: 'Comma-separated edge types that never become the focal hover. Only bites when "Hover edges" is on.'
  },
  {
    name: "state",
    type: "text",
    label: "Active state",
    description: 'State name applied to the hovered element (and neighbours). Default "hovered".'
  },
  {
    name: "inactiveState",
    type: "text",
    label: "Inactive state",
    description: 'State applied to everything NOT in the active set (e.g. "dimmed"). Blank to skip.'
  },
  {
    name: "raiseActive",
    type: "boolean",
    label: "Raise active",
    description: "Lift the hovered set above its peers so unrelated data does not paint over it."
  },
  {
    name: "degree",
    type: "number",
    label: "Neighbour degree",
    min: 0,
    max: 6,
    step: 1,
    description: "N-hop neighbour radius. 0 = hovered element only; 1 = direct neighbours; N = N-hop."
  },
  {
    name: "direction",
    type: "select",
    label: "Direction",
    options: [
      { label: "Both", value: "both" },
      { label: "In", value: "in" },
      { label: "Out", value: "out" }
    ],
    description: "Edge-traversal direction used when expanding neighbours."
  },
  {
    name: "zoomThreshold",
    type: "number",
    label: "Zoom threshold",
    min: 0,
    step: 0.01,
    description: "Camera scale at/below which the zoomed-out states + scale kick in. Blank disables."
  },
  {
    name: "zoomedOutState",
    type: "text",
    label: "Zoomed-out node state",
    description: "State applied to hovered nodes below the zoom threshold. Falls back to Active state."
  },
  {
    name: "zoomedOutEdgeState",
    type: "text",
    label: "Zoomed-out edge state",
    description: "State applied to connecting edges below the zoom threshold. Falls back to Active state."
  },
  {
    name: "zoomedOutScale",
    type: "number",
    label: "Zoomed-out scale",
    min: 1,
    step: 0.1,
    description: "Gfx-transform multiplier grown on hovered nodes below the threshold. 1 disables."
  }
];

// src/editors/behaviours/hover-activate/mapping.ts
function parseTypeList(text2) {
  if (text2 === void 0) return void 0;
  const parsed = text2.split(",").map((s) => s.trim()).filter((s) => s.length > 0);
  return [...new Set(parsed)];
}
function optionsToForm16(o = {}) {
  return {
    hoverEdges: o.hoverEdges,
    excludeNodeTypes: o.excludeNodeTypes?.join(", "),
    excludeGroups: o.excludeGroups,
    excludeEdgeTypes: o.excludeEdgeTypes?.join(", "),
    state: o.state,
    inactiveState: o.inactiveState,
    raiseActive: o.raiseActive,
    degree: o.degree,
    direction: o.direction,
    zoomThreshold: o.zoomThreshold,
    zoomedOutState: o.zoomedOutState,
    zoomedOutEdgeState: o.zoomedOutEdgeState,
    zoomedOutScale: o.zoomedOutScale
  };
}
function formToOptions16(f) {
  const out = {};
  if (f.hoverEdges !== void 0) out.hoverEdges = f.hoverEdges;
  const excludeNodeTypes = parseTypeList(f.excludeNodeTypes);
  if (excludeNodeTypes !== void 0) out.excludeNodeTypes = excludeNodeTypes;
  if (f.excludeGroups !== void 0) out.excludeGroups = f.excludeGroups;
  const excludeEdgeTypes = parseTypeList(f.excludeEdgeTypes);
  if (excludeEdgeTypes !== void 0) out.excludeEdgeTypes = excludeEdgeTypes;
  if (f.state !== void 0) out.state = f.state;
  if (f.inactiveState !== void 0) out.inactiveState = f.inactiveState;
  if (f.raiseActive !== void 0) out.raiseActive = f.raiseActive;
  if (f.degree !== void 0) out.degree = f.degree;
  if (f.direction !== void 0) out.direction = f.direction;
  if (f.zoomThreshold !== void 0) out.zoomThreshold = f.zoomThreshold;
  if (f.zoomedOutState !== void 0) out.zoomedOutState = f.zoomedOutState;
  if (f.zoomedOutEdgeState !== void 0) out.zoomedOutEdgeState = f.zoomedOutEdgeState;
  if (f.zoomedOutScale !== void 0) out.zoomedOutScale = f.zoomedOutScale;
  return out;
}

// src/editors/behaviours/click-select/fields.ts
var clickSelectFields = [
  {
    name: "excludeNodeTypes",
    type: "text",
    label: "Exclude node types",
    description: "Comma-separated node types a click can never select \u2014 scenery such as group frames. A click on one leaves the selection untouched."
  },
  {
    name: "excludeGroups",
    type: "select",
    label: "Exclude groups",
    description: 'Which group frames a click can never select, by what they are rather than by type. "Expanded" (the default) makes an open frame scenery and leaves a collapsed one selectable.',
    options: [
      { value: "expanded", label: "Expanded frames" },
      { value: "always", label: "Every frame" },
      { value: "never", label: "Never \u2014 frames select" }
    ]
  },
  {
    name: "excludeEdgeTypes",
    type: "text",
    label: "Exclude edge types",
    description: "Comma-separated edge types a click can never select."
  },
  {
    name: "multiple",
    type: "boolean",
    label: "Multi-select",
    description: "A qualifying click toggles membership instead of replacing the selection."
  },
  {
    name: "trigger",
    type: "select",
    label: "Modifier gate",
    description: 'Modifier required for a click to affect the selection. "None" = every click selects.',
    options: [
      { value: "none", label: "None" },
      { value: "shift", label: "Shift" },
      { value: "control", label: "Control" },
      { value: "alt", label: "Alt" },
      { value: "meta", label: "Meta" }
    ]
  },
  {
    name: "degree",
    type: "number",
    label: "Neighbour degree",
    min: 0,
    max: 10,
    step: 1,
    description: "N-hop neighbour radius around each clicked seed. 0 = clicked element only."
  },
  {
    name: "direction",
    type: "select",
    label: "Direction",
    description: "Edge-traversal direction for neighbour expansion.",
    options: [
      { value: "both", label: "Both" },
      { value: "in", label: "Incoming" },
      { value: "out", label: "Outgoing" }
    ]
  },
  {
    name: "state",
    type: "text",
    label: "Active state",
    description: 'State name applied to selected elements. Default "selected".'
  },
  {
    name: "unselectedState",
    type: "text",
    label: "Unselected state",
    description: "State applied to every non-selected element (dimming). Empty = no dimming."
  },
  {
    name: "raiseActive",
    type: "boolean",
    label: "Raise active",
    description: "Lift the selected set above its peers so nothing paints over it."
  },
  {
    name: "clearOnBackground",
    type: "boolean",
    label: "Clear on background",
    description: "Clear the selection when clicking the empty canvas background."
  }
];

// src/editors/behaviours/click-select/mapping.ts
function parseTypeList2(text2) {
  if (text2 === void 0) return void 0;
  const parsed = text2.split(",").map((s) => s.trim()).filter((s) => s.length > 0);
  return [...new Set(parsed)];
}
function optionsToForm17(o = {}) {
  return {
    excludeNodeTypes: o.excludeNodeTypes?.join(", "),
    excludeGroups: o.excludeGroups,
    excludeEdgeTypes: o.excludeEdgeTypes?.join(", "),
    multiple: o.multiple,
    trigger: o.trigger === void 0 ? void 0 : o.trigger[0] ?? "none",
    degree: o.degree,
    direction: o.direction,
    state: o.state,
    unselectedState: o.unselectedState,
    raiseActive: o.raiseActive,
    clearOnBackground: o.clearOnBackground
  };
}
function formToOptions17(f) {
  const out = {};
  const excludeNodeTypes = parseTypeList2(f.excludeNodeTypes);
  if (excludeNodeTypes !== void 0) out.excludeNodeTypes = excludeNodeTypes;
  if (f.excludeGroups !== void 0) out.excludeGroups = f.excludeGroups;
  const excludeEdgeTypes = parseTypeList2(f.excludeEdgeTypes);
  if (excludeEdgeTypes !== void 0) out.excludeEdgeTypes = excludeEdgeTypes;
  if (f.multiple !== void 0) out.multiple = f.multiple;
  if (f.trigger !== void 0) out.trigger = f.trigger === "none" ? [] : [f.trigger];
  if (f.degree !== void 0) out.degree = f.degree;
  if (f.direction !== void 0) out.direction = f.direction;
  if (f.state !== void 0) out.state = f.state;
  if (f.unselectedState !== void 0) out.unselectedState = f.unselectedState;
  if (f.raiseActive !== void 0) out.raiseActive = f.raiseActive;
  if (f.clearOnBackground !== void 0) out.clearOnBackground = f.clearOnBackground;
  return out;
}

// src/editors/behaviours/click-inspect/fields.ts
var clickInspectFields = [
  {
    name: "clearOnBackground",
    type: "boolean",
    label: "Clear on background",
    description: "Clear the inspected element when clicking the empty canvas background."
  }
];

// src/editors/behaviours/click-inspect/mapping.ts
function optionsToForm18(o = {}) {
  return {
    clearOnBackground: o.clearOnBackground
  };
}
function formToOptions18(f) {
  const out = {};
  if (f.clearOnBackground !== void 0) out.clearOnBackground = f.clearOnBackground;
  return out;
}

// src/editors/behaviours/focus/fields.ts
var focusFields = [
  {
    name: "focusState",
    type: "text",
    label: "Focus state",
    description: 'Runtime state written on focused nodes (and the edges between them). Default "highlighted".'
  },
  {
    name: "dimState",
    type: "text",
    label: "Dim state",
    description: 'State written on everything else when the focus dims. Default "dimmed"; blank never dims.'
  },
  {
    name: "includeEdges",
    type: "boolean",
    label: "Emphasise edges",
    description: "Also emphasise edges whose two endpoints are focused."
  },
  {
    name: "frame",
    type: "boolean",
    label: "Frame on focus",
    description: 'Frame the focused nodes after every focus change. Off: only a "focus" camera intent frames.'
  },
  {
    name: "framePadding",
    type: "number",
    label: "Frame padding",
    min: 0,
    step: 4,
    description: "Screen-px margin around the framed nodes. Default 80."
  },
  {
    name: "frameDurationMs",
    type: "number",
    label: "Frame duration (ms)",
    min: 0,
    step: 50,
    description: "Length of the framing glide. 0 snaps. Default 450."
  },
  {
    name: "frameMaxZoom",
    type: "number",
    label: "Max frame zoom",
    min: 0.1,
    step: 0.1,
    description: "Never zoom in past this when framing. Default 2."
  }
];

// src/editors/behaviours/focus/mapping.ts
var KEYS = [
  "focusState",
  "dimState",
  "includeEdges",
  "frame",
  "framePadding",
  "frameDurationMs",
  "frameMaxZoom"
];
function optionsToForm19(o = {}) {
  const out = {};
  for (const key of KEYS) out[key] = o[key];
  return out;
}
function formToOptions19(f) {
  const out = {};
  for (const key of KEYS) {
    const value = f[key];
    if (value === void 0 || value === null) continue;
    if (key === "focusState" && value === "") continue;
    if (typeof value === "number" && Number.isNaN(value)) continue;
    out[key] = value;
  }
  return out;
}

// src/editors/behaviours/click-view/fields.ts
var clickViewFields = [
  {
    name: "clearOnBackground",
    type: "boolean",
    label: "Clear on background",
    description: "Clear the viewed element when clicking the empty canvas background."
  }
];

// src/editors/behaviours/click-view/mapping.ts
function optionsToForm20(o = {}) {
  return {
    clearOnBackground: o.clearOnBackground
  };
}
function formToOptions20(f) {
  const out = {};
  if (f.clearOnBackground !== void 0) out.clearOnBackground = f.clearOnBackground;
  return out;
}

// src/editors/behaviours/hover-element-preview/fields.ts
var hoverElementPreviewFields = [
  {
    name: "openDelay",
    type: "number",
    label: "Open delay (ms)",
    min: 0,
    step: 10,
    description: "Dwell before a hovered element\u2019s card shows. Default 50ms."
  },
  {
    name: "closeDelay",
    type: "number",
    label: "Close delay (ms)",
    min: 0,
    step: 10,
    description: "Grace period after the pointer leaves before the card hides. Default 50ms."
  },
  {
    name: "placement",
    type: "select",
    label: "Placement",
    options: [
      { label: "Auto", value: "auto" },
      { label: "Top", value: "top" },
      { label: "Right", value: "right" },
      { label: "Bottom", value: "bottom" },
      { label: "Left", value: "left" },
      { label: "Top-left", value: "top-left" },
      { label: "Top-right", value: "top-right" },
      { label: "Bottom-left", value: "bottom-left" },
      { label: "Bottom-right", value: "bottom-right" }
    ],
    description: 'Anchor placement hint passed to the card renderer. Default "bottom-right".'
  },
  {
    name: "interactive",
    type: "boolean",
    label: "Interactive",
    description: "Let the pointer enter the card (select text, click links) without it vanishing."
  }
];

// src/editors/behaviours/hover-element-preview/mapping.ts
function optionsToForm21(o = {}) {
  return {
    openDelay: o.openDelay,
    closeDelay: o.closeDelay,
    placement: o.placement,
    interactive: o.interactive
  };
}
function formToOptions21(f) {
  const out = {};
  if (f.openDelay !== void 0) out.openDelay = f.openDelay;
  if (f.closeDelay !== void 0) out.closeDelay = f.closeDelay;
  if (f.placement !== void 0) out.placement = f.placement;
  if (f.interactive !== void 0) out.interactive = f.interactive;
  return out;
}

// src/editors/behaviours/brush-select/fields.ts
var brushSelectFields = [
  {
    name: "enableShapes",
    type: "boolean",
    label: "Select nodes",
    group: "Selection",
    description: "Include enclosed nodes in the brush selection."
  },
  {
    name: "enableConnectors",
    type: "boolean",
    label: "Select edges",
    group: "Selection",
    description: "Include enclosed edges (both endpoints inside the rect) in the selection."
  },
  {
    name: "trigger",
    type: "select",
    label: "Modifier gate",
    group: "Selection",
    description: 'Modifier held on pointerdown to activate the brush. "None" = any left-drag.',
    options: [
      { value: "none", label: "None" },
      { value: "shift", label: "Shift" },
      { value: "control", label: "Control" },
      { value: "alt", label: "Alt" },
      { value: "meta", label: "Meta" }
    ]
  },
  {
    name: "immediately",
    type: "boolean",
    label: "Live update",
    group: "Selection",
    description: "Update the selection as the rectangle grows. Off = apply on release."
  },
  {
    name: "state",
    type: "text",
    label: "State name",
    group: "Selection",
    description: 'Visual state applied to brushed elements on the fallback path. Default "selected".'
  },
  {
    name: "clearOnBackground",
    type: "boolean",
    label: "Clear on background",
    group: "Selection",
    description: "Clear the selection on a background click (no drag)."
  },
  {
    name: "styleFill",
    type: "color",
    label: "Fill color",
    group: "Rectangle",
    presetColors: [...COLOR_PRESETS],
    description: "Rubber-band rectangle fill colour."
  },
  { name: "styleFillAlpha", type: "number", label: "Fill alpha", group: "Rectangle", min: 0, max: 1, step: 0.01 },
  {
    name: "styleStroke",
    type: "color",
    label: "Stroke color",
    group: "Rectangle",
    presetColors: [...COLOR_PRESETS],
    description: "Rectangle border colour."
  },
  { name: "styleStrokeAlpha", type: "number", label: "Stroke alpha", group: "Rectangle", min: 0, max: 1, step: 0.01 },
  { name: "styleStrokeWidth", type: "number", label: "Stroke width", group: "Rectangle", min: 0, max: 10, step: 0.5 }
];

// src/editors/behaviours/brush-select/mapping.ts
function colorToField4(v) {
  if (typeof v === "number") return numberToHex(v);
  if (typeof v === "string") return v;
  return void 0;
}
function optionsToForm22(o = {}) {
  const s = o.style ?? {};
  return {
    enableShapes: o.enableElements === void 0 ? void 0 : o.enableElements.includes("shape"),
    enableConnectors: o.enableElements === void 0 ? void 0 : o.enableElements.includes("connector"),
    trigger: o.trigger === void 0 ? void 0 : o.trigger[0] ?? "none",
    immediately: o.immediately,
    state: o.state,
    clearOnBackground: o.clearOnBackground,
    styleFill: colorToField4(s.fill),
    styleFillAlpha: s.fillAlpha,
    styleStroke: colorToField4(s.stroke),
    styleStrokeAlpha: s.strokeAlpha,
    styleStrokeWidth: s.strokeWidth
  };
}
function formToOptions22(f) {
  const out = {};
  if (f.enableShapes !== void 0 || f.enableConnectors !== void 0) {
    const els = [];
    if (f.enableShapes) els.push("shape");
    if (f.enableConnectors) els.push("connector");
    out.enableElements = els;
  }
  if (f.trigger !== void 0) out.trigger = f.trigger === "none" ? [] : [f.trigger];
  if (f.immediately !== void 0) out.immediately = f.immediately;
  if (f.state !== void 0) out.state = f.state;
  if (f.clearOnBackground !== void 0) out.clearOnBackground = f.clearOnBackground;
  const style = {};
  if (f.styleFill) style.fill = hexToNumber(f.styleFill);
  if (f.styleFillAlpha !== void 0) style.fillAlpha = f.styleFillAlpha;
  if (f.styleStroke) style.stroke = hexToNumber(f.styleStroke);
  if (f.styleStrokeAlpha !== void 0) style.strokeAlpha = f.styleStrokeAlpha;
  if (f.styleStrokeWidth !== void 0) style.strokeWidth = f.styleStrokeWidth;
  if (Object.keys(style).length > 0) out.style = style;
  return out;
}

// src/editors/behaviours/lasso-select/fields.ts
var lassoSelectFields = [
  {
    name: "enableShapes",
    type: "boolean",
    label: "Select nodes",
    group: "Selection",
    description: "Include enclosed nodes in the lasso selection."
  },
  {
    name: "enableConnectors",
    type: "boolean",
    label: "Select edges",
    group: "Selection",
    description: "Include enclosed edges (both endpoints inside the polygon) in the selection."
  },
  {
    name: "trigger",
    type: "select",
    label: "Modifier gate",
    group: "Selection",
    description: 'Modifier held on pointerdown to activate the lasso. "None" = any left-drag.',
    options: [
      { value: "none", label: "None" },
      { value: "shift", label: "Shift" },
      { value: "control", label: "Control" },
      { value: "alt", label: "Alt" },
      { value: "meta", label: "Meta" }
    ]
  },
  {
    name: "immediately",
    type: "boolean",
    label: "Live update",
    group: "Selection",
    description: "Update the selection as the polygon grows. Off = apply on release."
  },
  {
    name: "state",
    type: "text",
    label: "State name",
    group: "Selection",
    description: 'Visual state applied to lassoed elements on the fallback path. Default "selected".'
  },
  {
    name: "clearOnBackground",
    type: "boolean",
    label: "Clear on background",
    group: "Selection",
    description: "Clear the selection on a background click (no drag)."
  },
  {
    name: "styleFill",
    type: "color",
    label: "Fill color",
    group: "Polygon",
    presetColors: [...COLOR_PRESETS],
    description: "Lasso polygon fill colour."
  },
  { name: "styleFillAlpha", type: "number", label: "Fill alpha", group: "Polygon", min: 0, max: 1, step: 0.01 },
  {
    name: "styleStroke",
    type: "color",
    label: "Stroke color",
    group: "Polygon",
    presetColors: [...COLOR_PRESETS],
    description: "Polygon border colour."
  },
  { name: "styleStrokeAlpha", type: "number", label: "Stroke alpha", group: "Polygon", min: 0, max: 1, step: 0.01 },
  {
    name: "styleStrokeWidth",
    type: "number",
    label: "Stroke width",
    group: "Polygon",
    min: 0,
    max: 10,
    step: 0.5,
    description: "Border width in screen pixels (auto-divided by zoom)."
  }
];

// src/editors/behaviours/lasso-select/mapping.ts
function colorToField5(v) {
  if (typeof v === "number") return numberToHex(v);
  if (typeof v === "string") return v;
  return void 0;
}
function optionsToForm23(o = {}) {
  const s = o.style ?? {};
  return {
    enableShapes: o.enableElements === void 0 ? void 0 : o.enableElements.includes("shape"),
    enableConnectors: o.enableElements === void 0 ? void 0 : o.enableElements.includes("connector"),
    trigger: o.trigger === void 0 ? void 0 : o.trigger[0] ?? "none",
    immediately: o.immediately,
    state: o.state,
    clearOnBackground: o.clearOnBackground,
    styleFill: colorToField5(s.fill),
    styleFillAlpha: s.fillAlpha,
    styleStroke: colorToField5(s.stroke),
    styleStrokeAlpha: s.strokeAlpha,
    styleStrokeWidth: s.strokeWidth
  };
}
function formToOptions23(f) {
  const out = {};
  if (f.enableShapes !== void 0 || f.enableConnectors !== void 0) {
    const els = [];
    if (f.enableShapes) els.push("shape");
    if (f.enableConnectors) els.push("connector");
    out.enableElements = els;
  }
  if (f.trigger !== void 0) out.trigger = f.trigger === "none" ? [] : [f.trigger];
  if (f.immediately !== void 0) out.immediately = f.immediately;
  if (f.state !== void 0) out.state = f.state;
  if (f.clearOnBackground !== void 0) out.clearOnBackground = f.clearOnBackground;
  const style = {};
  if (f.styleFill) style.fill = hexToNumber(f.styleFill);
  if (f.styleFillAlpha !== void 0) style.fillAlpha = f.styleFillAlpha;
  if (f.styleStroke) style.stroke = hexToNumber(f.styleStroke);
  if (f.styleStrokeAlpha !== void 0) style.strokeAlpha = f.styleStrokeAlpha;
  if (f.styleStrokeWidth !== void 0) style.strokeWidth = f.styleStrokeWidth;
  if (Object.keys(style).length > 0) out.style = style;
  return out;
}

// src/editors/_shared/modes.ts
var MODELLER_MODES = [
  { value: "select", label: "Select" },
  { value: "add", label: "Add node" },
  { value: "connect", label: "Connect" },
  { value: "delete", label: "Delete" }
];
function modesField() {
  return {
    name: "modes",
    type: "checkbox",
    label: "Live in tools",
    description: "Only run while the modeller tool is one of these. None ticked = always.",
    options: [...MODELLER_MODES],
    orientation: "horizontal"
  };
}
function modesToForm(modes) {
  return modes ? [...modes] : [];
}
function formToModes(values) {
  if (values === void 0) return void 0;
  return values.length > 0 ? [...values] : null;
}

// src/editors/behaviours/create-node/fields.ts
var createNodeFields = [
  {
    name: "throughGroups",
    type: "boolean",
    label: "Place inside groups",
    description: "A click on an expanded group frame places the node inside it instead of hitting the frame."
  },
  {
    name: "throughTypes",
    type: "text",
    label: "Place on node types",
    description: "Comma-separated node types that stand for a frame \u2014 an empty model drawn as a node. A click on one places the node there instead of hitting it."
  },
  modesField()
];

// src/editors/behaviours/create-node/mapping.ts
function parseTypeList3(text2) {
  if (text2 === void 0) return void 0;
  return [...new Set(text2.split(",").map((s) => s.trim()).filter((s) => s.length > 0))];
}
function optionsToForm24(o = {}) {
  return {
    throughGroups: o.throughGroups ?? false,
    throughTypes: (o.throughTypes ?? []).join(", "),
    modes: modesToForm(o.modes)
  };
}
function formToOptions24(f) {
  const out = {};
  if (f.throughGroups !== void 0) out.throughGroups = f.throughGroups;
  const throughTypes = parseTypeList3(f.throughTypes);
  if (throughTypes !== void 0) out.throughTypes = throughTypes;
  const modes = formToModes(f.modes);
  if (modes !== void 0) out.modes = modes ?? void 0;
  return out;
}

// src/editors/behaviours/draw-edge/fields.ts
var drawEdgeFields = [
  {
    name: "allowSelfLoop",
    type: "boolean",
    label: "Allow self-loops",
    description: "Releasing on the source node creates a loop edge instead of cancelling."
  },
  {
    name: "sourceState",
    type: "text",
    label: "Source state",
    description: "A node state the source wears while a line is drawn \u2014 an outline. Empty: none."
  },
  {
    name: "targetState",
    type: "text",
    label: "Target state",
    description: "A node state the valid target under the cursor wears. Empty: none."
  },
  {
    name: "dimState",
    type: "text",
    label: "Dim state",
    description: "The state targets the host refuses (canDrop) wear while a line is drawn. Default dimmed; empty dims none."
  },
  {
    name: "draftColorRole",
    type: "select",
    label: "Preview colour role",
    options: [
      { value: "none", label: "None \u2014 use the colour" },
      { value: "accent", label: "Accent" },
      { value: "selectionRing", label: "Selection ring" },
      { value: "hoverRing", label: "Hover ring" },
      { value: "muted", label: "Muted" },
      { value: "foreground", label: "Foreground" }
    ],
    description: "Take the line, pill and tooltip border colour from the theme. Wins over the preview colour."
  },
  {
    name: "draftColor",
    type: "color",
    label: "Preview colour",
    description: "Stroke colour of the rubber-band preview while drawing. Default light blue."
  },
  {
    name: "draftWidth",
    type: "number",
    label: "Preview width",
    min: 0,
    step: 0.5,
    description: "Line width of the preview stroke. Default 2."
  },
  {
    name: "draftAlpha",
    type: "number",
    label: "Preview opacity",
    min: 0,
    max: 1,
    step: 0.05,
    description: "Opacity of the preview stroke. Default 0.9."
  },
  {
    name: "draftDashLength",
    type: "number",
    label: "Dash length",
    min: 0,
    step: 1,
    description: "Length of each dash in the preview. Default 6."
  },
  {
    name: "draftDashGap",
    type: "number",
    label: "Dash gap",
    min: 0,
    step: 1,
    description: "Gap between dashes in the preview. Default 4."
  },
  modesField()
];

// src/editors/behaviours/draw-edge/mapping.ts
function optionsToForm25(o = {}) {
  const d = o.draftStyle;
  return {
    allowSelfLoop: o.allowSelfLoop,
    sourceState: o.sourceState,
    targetState: o.targetState,
    dimState: o.dimState === null ? "" : o.dimState,
    draftColorRole: d?.colorRole,
    draftColor: d?.color !== void 0 ? numberToHex(d.color) : void 0,
    draftWidth: d?.width,
    draftAlpha: d?.alpha,
    draftDashLength: d?.dash?.[0],
    draftDashGap: d?.dash?.[1],
    modes: modesToForm(o.modes)
  };
}
function formToOptions25(f) {
  const out = {};
  if (f.allowSelfLoop !== void 0) out.allowSelfLoop = f.allowSelfLoop;
  if (f.sourceState !== void 0) out.sourceState = f.sourceState || void 0;
  if (f.targetState !== void 0) out.targetState = f.targetState || void 0;
  if (f.dimState !== void 0) out.dimState = f.dimState === "" ? null : f.dimState;
  const draftStyle = {};
  if (f.draftColorRole && f.draftColorRole !== "none") draftStyle.colorRole = f.draftColorRole;
  if (f.draftColor !== void 0) draftStyle.color = hexToNumber(f.draftColor);
  if (f.draftWidth !== void 0) draftStyle.width = f.draftWidth;
  if (f.draftAlpha !== void 0) draftStyle.alpha = f.draftAlpha;
  if (f.draftDashLength !== void 0 || f.draftDashGap !== void 0) {
    draftStyle.dash = [f.draftDashLength ?? 6, f.draftDashGap ?? 4];
  }
  if (Object.keys(draftStyle).length > 0) out.draftStyle = draftStyle;
  const modes = formToModes(f.modes);
  if (modes !== void 0) out.modes = modes ?? void 0;
  return out;
}

// src/editors/behaviours/erase/fields.ts
var eraseFields = [
  {
    name: "target",
    type: "select",
    label: "Erase target",
    description: "Which element kinds a click removes. Erasing a node cascades its edges.",
    options: [
      { label: "Nodes and edges", value: "both" },
      { label: "Nodes only", value: "node" },
      { label: "Edges only", value: "edge" }
    ]
  },
  modesField()
];

// src/editors/behaviours/erase/mapping.ts
function optionsToForm26(o = {}) {
  return {
    target: o.target,
    modes: modesToForm(o.modes)
  };
}
function formToOptions26(f) {
  const out = {};
  if (f.target !== void 0) out.target = f.target;
  const modes = formToModes(f.modes);
  if (modes !== void 0) out.modes = modes ?? void 0;
  return out;
}

// src/editors/behaviours/node-resize/fields.ts
var nodeResizeFields = [
  {
    name: "handleRadius",
    type: "number",
    label: "Handle radius",
    min: 1,
    step: 1,
    description: "Resize-handle outer radius in px. Default 5."
  },
  {
    name: "handleFill",
    type: "color",
    label: "Handle fill",
    description: "Fill colour of the round resize handles. Default white."
  },
  {
    name: "frameColor",
    type: "color",
    label: "Frame colour",
    description: "Colour of the dashed frame border + handle outlines. Default blue."
  },
  {
    name: "dashLength",
    type: "number",
    label: "Dash length",
    min: 0,
    step: 1,
    description: "Dash segment length of the frame border in px. Default 5."
  },
  {
    name: "dashGap",
    type: "number",
    label: "Dash gap",
    min: 0,
    step: 1,
    description: "Gap between dash segments of the frame border in px. Default 4."
  },
  {
    name: "framePadding",
    type: "number",
    label: "Frame padding",
    min: 0,
    step: 1,
    description: "Gap between the host silhouette and the dashed frame. Default 4."
  },
  {
    name: "minSize",
    type: "number",
    label: "Minimum size",
    min: 1,
    step: 1,
    description: "Smallest width / height / radius allowed during a resize drag. Default 20."
  }
];

// src/editors/behaviours/node-resize/mapping.ts
function optionsToForm27(o = {}) {
  return {
    handleRadius: o.handleRadius,
    handleFill: o.handleFill !== void 0 ? numberToHex(o.handleFill) : void 0,
    frameColor: o.frameColor !== void 0 ? numberToHex(o.frameColor) : void 0,
    dashLength: o.dashArray?.[0],
    dashGap: o.dashArray?.[1],
    framePadding: o.framePadding,
    minSize: o.minSize
  };
}
function formToOptions27(f) {
  const out = {};
  if (f.handleRadius !== void 0) out.handleRadius = f.handleRadius;
  if (f.handleFill !== void 0) out.handleFill = hexToNumber(f.handleFill);
  if (f.frameColor !== void 0) out.frameColor = hexToNumber(f.frameColor);
  if (f.dashLength !== void 0 || f.dashGap !== void 0) {
    out.dashArray = [f.dashLength ?? 5, f.dashGap ?? 4];
  }
  if (f.framePadding !== void 0) out.framePadding = f.framePadding;
  if (f.minSize !== void 0) out.minSize = f.minSize;
  return out;
}

// src/editors/behaviours/collapse-expand/fields.ts
var collapseExpandFields = [
  {
    name: "doubleClickToToggle",
    type: "boolean",
    label: "Double-click to toggle",
    description: "Double-clicking a group frame opens or closes it, alongside its +/\u2212 button. A double-click that lands on a member node is left to that node."
  },
  {
    name: "relayoutOnToggle",
    type: "boolean",
    label: "Re-layout on toggle",
    description: "Re-run the active layout after a frame opens or closes, so neighbours close the gap or make room. The toggled frame stays where it is and the camera is left alone."
  },
  {
    name: "centerOnToggle",
    type: "boolean",
    label: "Centre on toggle",
    description: "Pan the camera to centre a frame after it opens or closes. Off by default \u2014 the camera stays put. Zoom is left alone."
  },
  {
    name: "centerDurationMs",
    type: "number",
    label: "Centre glide (ms)",
    description: "How long the re-centre pan glides for. 0 jumps straight to the frame. A pan or zoom during the glide cancels it.",
    min: 0,
    max: 1e3,
    step: 50
  },
  {
    name: "countBadge",
    type: "boolean",
    label: "Count badge",
    description: "Mark each collapsed frame with a small pill showing how many nodes it hides. Coloured from the theme; gone when the frame opens."
  },
  {
    name: "countBadgePlacement",
    type: "select",
    label: "Count badge placement",
    description: "Which corner or edge of the collapsed frame the count badge sits on, centred on that point.",
    options: [
      { value: "top-right", label: "Top right" },
      { value: "top-left", label: "Top left" },
      { value: "bottom-right", label: "Bottom right" },
      { value: "bottom-left", label: "Bottom left" },
      { value: "top", label: "Top" },
      { value: "bottom", label: "Bottom" },
      { value: "left", label: "Left" },
      { value: "right", label: "Right" }
    ]
  }
];

// src/editors/behaviours/collapse-expand/mapping.ts
var DEFAULT_CENTER_DURATION_MS = 300;
var DEFAULT_COUNT_BADGE_PLACEMENT = "top-right";
function optionsToForm28(o = {}) {
  return {
    doubleClickToToggle: o.doubleClickToToggle ?? true,
    centerOnToggle: o.centerOnToggle ?? false,
    centerDurationMs: o.centerDurationMs ?? DEFAULT_CENTER_DURATION_MS,
    relayoutOnToggle: o.relayoutOnToggle ?? false,
    countBadge: o.countBadge ?? false,
    countBadgePlacement: o.countBadgePlacement ?? DEFAULT_COUNT_BADGE_PLACEMENT
  };
}
function formToOptions28(f) {
  return {
    doubleClickToToggle: f.doubleClickToToggle ?? true,
    centerOnToggle: f.centerOnToggle ?? false,
    centerDurationMs: f.centerDurationMs ?? DEFAULT_CENTER_DURATION_MS,
    relayoutOnToggle: f.relayoutOnToggle ?? false,
    countBadge: f.countBadge ?? false,
    countBadgePlacement: f.countBadgePlacement ?? DEFAULT_COUNT_BADGE_PLACEMENT
  };
}

// src/editors/behaviours/color-by/fields.ts
function colorByFields(values = {}) {
  const mode = values.mode ?? "categorical";
  const scale = values.scale ?? "linear";
  const continuous = scale === "linear" || scale === "sqrt" || scale === "log";
  const shared = [
    {
      name: "mode",
      type: "select",
      label: "Mode",
      options: [
        { value: "categorical", label: "Categorical (which kind is this?)" },
        { value: "range", label: "Range (how much of this is there?)" }
      ],
      description: "Category assigns one colour per distinct value. Range maps a number onto a colour ramp."
    },
    {
      name: "nodeValueKey",
      type: "text",
      label: "Node field",
      description: "Root-relative dot path \u2014 'type' (default), 'data.riskScore', 'style.shape.kind'."
    },
    {
      name: "edgeValueKey",
      type: "text",
      label: "Edge field",
      description: "Root-relative dot path \u2014 'type' (default), 'data.errorRate'."
    },
    {
      name: "colorNodes",
      type: "boolean",
      label: "Colour nodes",
      description: "Fill each node from its field value. Default on."
    },
    {
      name: "colorEdges",
      type: "boolean",
      label: "Colour edges",
      description: "Stroke each edge from its field value. Default on."
    },
    {
      name: "fallbackColor",
      type: "color",
      label: "Fallback colour",
      description: "Colour for items whose value is missing, empty, or (in range mode) not a number. Default grey."
    }
  ];
  if (mode === "categorical") {
    return [
      ...shared,
      {
        name: "maxCategories",
        type: "number",
        label: "Max categories",
        description: 'Values beyond this many distinct ones share the fallback colour and collapse into one "other" legend row. Guards against colouring by a high-cardinality field. Default 24.'
      }
    ];
  }
  const rangeFields = [
    ...shared,
    {
      name: "scale",
      type: "select",
      label: "Scale",
      options: [
        { value: "linear", label: "Linear (continuous)" },
        { value: "sqrt", label: "Square root (continuous)" },
        { value: "log", label: "Logarithmic (continuous)" },
        { value: "quantile", label: "Quantile (equal-count bins)" },
        { value: "threshold", label: "Threshold (explicit bins)" }
      ],
      description: "How a number becomes a colour."
    }
  ];
  if (scale === "threshold") {
    return [
      ...rangeFields,
      {
        name: "nodeThresholds",
        type: "text",
        label: "Node bucket edges",
        description: 'Comma-separated, in the node field\u2019s units \u2014 "10, 50, 200" gives four buckets.'
      },
      {
        name: "edgeThresholds",
        type: "text",
        label: "Edge bucket edges",
        description: "Comma-separated, in the edge field\u2019s units."
      }
    ];
  }
  const domainFields = [
    {
      name: "nodeDomainMin",
      type: "number",
      label: "Node domain min",
      description: "Leave both bounds blank to auto-scan. \u26A0\uFE0F With auto-domain, loading a node that widens the range recolours every other node \u2014 set it explicitly for stable colours across a streaming load."
    },
    { name: "nodeDomainMax", type: "number", label: "Node domain max" },
    {
      name: "edgeDomainMin",
      type: "number",
      label: "Edge domain min",
      description: "Leave both bounds blank to auto-scan. Separate from the node domain because the two fields rarely share units."
    },
    { name: "edgeDomainMax", type: "number", label: "Edge domain max" }
  ];
  if (scale === "quantile") {
    return [
      ...rangeFields,
      {
        name: "bins",
        type: "number",
        label: "Bins",
        description: "Number of equal-count buckets. Default 5."
      },
      ...domainFields
    ];
  }
  return continuous ? [...rangeFields, ...domainFields] : rangeFields;
}

// src/editors/behaviours/color-by/mapping.ts
function parseThresholds(text2) {
  const parsed = text2.split(",").map((s) => Number(s.trim())).filter((n) => Number.isFinite(n));
  return [...new Set(parsed)].sort((a, b) => a - b);
}
function optionsToForm29(o = {}) {
  return {
    mode: o.mode,
    nodeValueKey: o.nodeValueKey,
    edgeValueKey: o.edgeValueKey,
    colorNodes: o.colorNodes,
    colorEdges: o.colorEdges,
    fallbackColor: o.fallbackColor !== void 0 ? numberToHex(o.fallbackColor) : void 0,
    maxCategories: o.maxCategories,
    scale: o.scale,
    nodeDomainMin: o.nodeDomain?.[0],
    nodeDomainMax: o.nodeDomain?.[1],
    edgeDomainMin: o.edgeDomain?.[0],
    edgeDomainMax: o.edgeDomain?.[1],
    bins: o.bins,
    nodeThresholds: o.nodeThresholds?.join(", "),
    edgeThresholds: o.edgeThresholds?.join(", ")
  };
}
function formToOptions29(f) {
  const out = {};
  if (f.mode !== void 0) out.mode = f.mode;
  if (f.nodeValueKey !== void 0 && f.nodeValueKey !== "") out.nodeValueKey = f.nodeValueKey;
  if (f.edgeValueKey !== void 0 && f.edgeValueKey !== "") out.edgeValueKey = f.edgeValueKey;
  if (f.colorNodes !== void 0) out.colorNodes = f.colorNodes;
  if (f.colorEdges !== void 0) out.colorEdges = f.colorEdges;
  if (f.fallbackColor !== void 0) out.fallbackColor = hexToNumber(f.fallbackColor);
  if (f.maxCategories !== void 0) out.maxCategories = f.maxCategories;
  if (f.scale !== void 0) out.scale = f.scale;
  if (f.nodeDomainMin !== void 0 && f.nodeDomainMax !== void 0) {
    out.nodeDomain = [f.nodeDomainMin, f.nodeDomainMax];
  }
  if (f.edgeDomainMin !== void 0 && f.edgeDomainMax !== void 0) {
    out.edgeDomain = [f.edgeDomainMin, f.edgeDomainMax];
  }
  if (f.bins !== void 0) out.bins = f.bins;
  if (f.nodeThresholds) out.nodeThresholds = parseThresholds(f.nodeThresholds);
  if (f.edgeThresholds) out.edgeThresholds = parseThresholds(f.edgeThresholds);
  return out;
}

// src/editors/behaviours/theme/fields.ts
var themeFields = [
  {
    name: "mode",
    type: "select",
    label: "Colour mode",
    description: `How the theme is chosen. "System" follows the OS setting; "Document" follows the host page's theme picker (the data-theme attribute on <html>) \u2014 family included.`,
    options: [
      { label: "System", value: "system" },
      { label: "Document", value: "document" },
      { label: "Light", value: "light" },
      { label: "Dark", value: "dark" }
    ]
  },
  {
    name: "active",
    type: "text",
    label: "Active theme",
    description: 'Name of the theme to apply (e.g. "default", "forest", "ocean").'
  },
  {
    name: "fallback",
    type: "text",
    label: "Fallback theme",
    description: 'Theme used when the active name is not found. Default "default".'
  },
  {
    name: "accentVar",
    type: "text",
    label: "Accent CSS variable",
    description: 'CSS custom property read for the accent role. Default "--color-primary".'
  }
];

// src/editors/behaviours/theme/mapping.ts
function optionsToForm30(o = {}) {
  return {
    mode: o.mode,
    active: o.active,
    fallback: o.fallback,
    accentVar: o.accentVar
  };
}
function formToOptions30(f) {
  const out = {};
  if (f.mode !== void 0) out.mode = f.mode;
  if (f.active !== void 0) out.active = f.active;
  if (f.fallback !== void 0) out.fallback = f.fallback;
  if (f.accentVar !== void 0) out.accentVar = f.accentVar;
  return out;
}

// src/editors/behaviours/fisheye/fields.ts
var MODIFIER_OPTIONS = [
  { value: "none", label: "None" },
  { value: "alt", label: "Alt" },
  { value: "shift", label: "Shift" },
  { value: "ctrl", label: "Ctrl" },
  { value: "meta", label: "Meta" }
];
var fisheyeFields = [
  {
    name: "trigger",
    type: "select",
    label: "Move lens on",
    group: "Lens",
    description: "Pointer move = follows the cursor; Click = placed by a click; Drag = placed by a click, moved by dragging it.",
    options: [
      { value: "pointermove", label: "Pointer move" },
      { value: "click", label: "Click" },
      { value: "drag", label: "Drag" }
    ]
  },
  {
    name: "radius",
    type: "number",
    label: "Radius (px)",
    group: "Lens",
    min: 0,
    step: 5,
    description: "Lens radius in screen pixels \u2014 same apparent size at any zoom. Default 120."
  },
  {
    name: "distortion",
    type: "number",
    label: "Distortion",
    group: "Lens",
    min: 0,
    step: 0.1,
    description: "How strongly the lens spreads nodes near its centre. 0 = none. Default 1.5."
  },
  {
    name: "nodeScale",
    type: "number",
    label: "Node scale",
    group: "Lens",
    min: 0.1,
    step: 0.1,
    description: "Node size multiplier at the lens centre, easing to 1 at the rim. 1 = no enlargement. Default 1.5."
  },
  {
    name: "showLabels",
    type: "boolean",
    label: "Show labels",
    group: "Lens",
    description: "Force labels visible inside the lens, even where text LOD or label collision hides them."
  },
  {
    name: "radiusWheelModifier",
    type: "select",
    label: "Radius wheel key",
    group: "Wheel",
    description: 'Hold this key and scroll inside the lens to resize it. "None" disables.',
    options: MODIFIER_OPTIONS
  },
  {
    name: "distortionWheelModifier",
    type: "select",
    label: "Distortion wheel key",
    group: "Wheel",
    description: 'Hold this key and scroll inside the lens to change the distortion. "None" disables.',
    options: MODIFIER_OPTIONS
  },
  { name: "minRadius", type: "number", label: "Min radius (px)", group: "Wheel", min: 0, step: 5 },
  {
    name: "maxRadius",
    type: "number",
    label: "Max radius (px)",
    group: "Wheel",
    min: 0,
    step: 5,
    description: "0 = half the canvas\u2019s shorter side."
  },
  { name: "minDistortion", type: "number", label: "Min distortion", group: "Wheel", min: 0, step: 0.1 },
  { name: "maxDistortion", type: "number", label: "Max distortion", group: "Wheel", min: 0, step: 0.1 },
  {
    name: "lensStrokeColor",
    type: "color",
    label: "Ring colour",
    group: "Appearance",
    presetColors: [...COLOR_PRESETS]
  },
  { name: "lensStrokeWidth", type: "number", label: "Ring width", group: "Appearance", min: 0, max: 10, step: 0.5 },
  {
    name: "lensFillColor",
    type: "color",
    label: "Fill colour",
    group: "Appearance",
    presetColors: [...COLOR_PRESETS]
  },
  { name: "lensFillAlpha", type: "number", label: "Fill alpha", group: "Appearance", min: 0, max: 1, step: 0.01 }
];

// src/editors/behaviours/fisheye/mapping.ts
function modifierToField(m) {
  if (m === void 0) return void 0;
  return m ?? "none";
}
function modifierToOption(m) {
  return m === "none" ? null : m;
}
function optionsToForm31(o = {}) {
  return {
    trigger: o.trigger,
    radius: o.radius,
    minRadius: o.minRadius,
    maxRadius: o.maxRadius === void 0 ? void 0 : o.maxRadius ?? 0,
    distortion: o.distortion,
    minDistortion: o.minDistortion,
    maxDistortion: o.maxDistortion,
    nodeScale: o.nodeScale,
    showLabels: o.showLabels,
    radiusWheelModifier: modifierToField(o.radiusWheelModifier),
    distortionWheelModifier: modifierToField(o.distortionWheelModifier),
    lensStrokeColor: o.lensStrokeColor === void 0 ? void 0 : numberToHex(o.lensStrokeColor),
    lensStrokeWidth: o.lensStrokeWidth,
    lensFillColor: o.lensFillColor === void 0 ? void 0 : numberToHex(o.lensFillColor),
    lensFillAlpha: o.lensFillAlpha
  };
}
function formToOptions31(f) {
  const out = {};
  if (f.trigger !== void 0) out.trigger = f.trigger;
  if (f.radius !== void 0) out.radius = f.radius;
  if (f.minRadius !== void 0) out.minRadius = f.minRadius;
  if (f.maxRadius !== void 0) out.maxRadius = f.maxRadius > 0 ? f.maxRadius : null;
  if (f.distortion !== void 0) out.distortion = f.distortion;
  if (f.minDistortion !== void 0) out.minDistortion = f.minDistortion;
  if (f.maxDistortion !== void 0) out.maxDistortion = f.maxDistortion;
  if (f.nodeScale !== void 0) out.nodeScale = f.nodeScale;
  if (f.showLabels !== void 0) out.showLabels = f.showLabels;
  if (f.radiusWheelModifier !== void 0) out.radiusWheelModifier = modifierToOption(f.radiusWheelModifier);
  if (f.distortionWheelModifier !== void 0) {
    out.distortionWheelModifier = modifierToOption(f.distortionWheelModifier);
  }
  if (f.lensStrokeColor) out.lensStrokeColor = hexToNumber(f.lensStrokeColor);
  if (f.lensStrokeWidth !== void 0) out.lensStrokeWidth = f.lensStrokeWidth;
  if (f.lensFillColor) out.lensFillColor = hexToNumber(f.lensFillColor);
  if (f.lensFillAlpha !== void 0) out.lensFillAlpha = f.lensFillAlpha;
  return out;
}

// src/editors/behaviours/node-centrality/fields.ts
var nodeCentralityFields = [
  {
    name: "direction",
    type: "select",
    label: "Direction",
    description: "Edges counted per node when computing degree.",
    options: [
      { value: "in", label: "In" },
      { value: "out", label: "Out" },
      { value: "both", label: "Both" }
    ]
  },
  {
    name: "minSize",
    type: "number",
    label: "Min size",
    min: 0,
    step: 1,
    description: "Output size for a node with degree 0. Default 8."
  },
  {
    name: "maxSize",
    type: "number",
    label: "Max size",
    min: 0,
    step: 1,
    description: "Output size for the max-degree node. Default 32."
  },
  {
    name: "scale",
    type: "select",
    label: "Scale",
    description: "Curve mapping normalized degree to size.",
    options: [
      { value: "linear", label: "Linear" },
      { value: "sqrt", label: "Square root" },
      { value: "log", label: "Logarithmic" }
    ]
  },
  {
    name: "weightKey",
    type: "text",
    label: "Weight field",
    description: 'Numeric edge-data field to sum for weighted degree (e.g. "weight"). Blank = raw edge count.'
  },
  {
    name: "labelScale",
    type: "number",
    label: "Label scale",
    min: 0,
    step: 0.05,
    description: "Grow the label with the node: labelFontSize = size \xD7 this (clamped). 0 = off."
  },
  {
    name: "labelMinSize",
    type: "number",
    label: "Label min size",
    min: 0,
    step: 1,
    description: "Lower clamp for the scaled label font. Default 8."
  },
  {
    name: "labelMaxSize",
    type: "number",
    label: "Label max size",
    min: 0,
    step: 1,
    description: "Upper clamp for the scaled label font. Default 40."
  }
];

// src/editors/behaviours/node-centrality/mapping.ts
function optionsToForm32(o = {}) {
  return {
    direction: o.direction,
    minSize: o.minSize,
    maxSize: o.maxSize,
    scale: o.scale,
    weightKey: o.weightKey,
    labelScale: o.labelScale,
    labelMinSize: o.labelMinSize,
    labelMaxSize: o.labelMaxSize
  };
}
function formToOptions32(f) {
  const out = {};
  if (f.direction !== void 0) out.direction = f.direction;
  if (f.minSize !== void 0) out.minSize = f.minSize;
  if (f.maxSize !== void 0) out.maxSize = f.maxSize;
  if (f.scale !== void 0) out.scale = f.scale;
  if (f.weightKey !== void 0) out.weightKey = f.weightKey;
  if (f.labelScale !== void 0) out.labelScale = f.labelScale;
  if (f.labelMinSize !== void 0) out.labelMinSize = f.labelMinSize;
  if (f.labelMaxSize !== void 0) out.labelMaxSize = f.labelMaxSize;
  return out;
}

// src/editors/behaviours/context-menu/fields.ts
var contextMenuFields = [
  {
    name: "targetNode",
    type: "boolean",
    label: "On nodes",
    description: "Fire the context-menu callback when a node is right-clicked."
  },
  {
    name: "targetEdge",
    type: "boolean",
    label: "On edges",
    description: "Fire the context-menu callback when an edge is right-clicked."
  },
  {
    name: "targetCanvas",
    type: "boolean",
    label: "On empty canvas",
    description: "Fire the context-menu callback when empty canvas is right-clicked."
  },
  {
    name: "state",
    type: "text",
    label: "Transient state",
    description: 'State name applied to the right-clicked element (e.g. "context-open"). Blank = none.'
  }
];

// src/editors/behaviours/context-menu/mapping.ts
function optionsToForm33(o = {}) {
  const t = o.targets;
  return {
    targetNode: t ? t.includes("node") : void 0,
    targetEdge: t ? t.includes("edge") : void 0,
    targetCanvas: t ? t.includes("canvas") : void 0,
    state: o.state ?? void 0
  };
}
function formToOptions33(f) {
  const out = {};
  if (f.targetNode !== void 0 || f.targetEdge !== void 0 || f.targetCanvas !== void 0) {
    const targets = [];
    if (f.targetNode) targets.push("node");
    if (f.targetEdge) targets.push("edge");
    if (f.targetCanvas) targets.push("canvas");
    out.targets = targets;
  }
  if (f.state !== void 0) out.state = f.state === "" ? null : f.state;
  return out;
}

// src/editors/behaviours/text-resolution-lod/fields.ts
var textResolutionLodFields = [
  {
    name: "baseResolution",
    type: "number",
    label: "Base resolution",
    min: 0,
    step: 0.5,
    description: "Base DPR multiplied by the active tier. Default devicePixelRatio."
  },
  {
    name: "hysteresis",
    type: "number",
    label: "Hysteresis",
    min: 0,
    step: 0.05,
    description: "Zoom margin before dropping down a tier \u2014 stops boundary flicker. Default 0.1."
  }
];

// src/editors/behaviours/text-resolution-lod/mapping.ts
function optionsToForm34(o = {}) {
  return {
    baseResolution: o.baseResolution,
    hysteresis: o.hysteresis
  };
}
function formToOptions34(f) {
  const out = {};
  if (f.baseResolution !== void 0) out.baseResolution = f.baseResolution;
  if (f.hysteresis !== void 0) out.hysteresis = f.hysteresis;
  return out;
}

// src/editors/behaviours/node-scale-lod/fields.ts
var nodeScaleLodFields = [
  {
    name: "scaleEpsilon",
    type: "number",
    label: "Scale epsilon",
    min: 0,
    step: 1e-3,
    description: "Skip apply below this relative zoom delta. Default 0.005."
  },
  {
    name: "settleMs",
    type: "number",
    label: "Settle (ms)",
    min: 0,
    step: 10,
    description: "0 = per-frame; > 0 debounces the apply after zoom silence."
  }
];

// src/editors/behaviours/node-scale-lod/mapping.ts
function optionsToForm35(o = {}) {
  return {
    scaleEpsilon: o.scaleEpsilon,
    settleMs: o.settleMs
  };
}
function formToOptions35(f) {
  const out = {};
  if (f.scaleEpsilon !== void 0) out.scaleEpsilon = f.scaleEpsilon;
  if (f.settleMs !== void 0) out.settleMs = f.settleMs;
  return out;
}

// src/editors/behaviours/edge-scale-lod/fields.ts
var edgeScaleLodFields = [
  {
    name: "scaleEpsilon",
    type: "number",
    label: "Scale epsilon",
    min: 0,
    step: 1e-3,
    description: "Skip apply below this relative zoom delta. Default 0.005."
  },
  {
    name: "settleMs",
    type: "number",
    label: "Settle (ms)",
    min: 0,
    step: 10,
    description: "0 = per-frame; > 0 debounces the apply after zoom silence. Default 80."
  }
];

// src/editors/behaviours/edge-scale-lod/mapping.ts
function optionsToForm36(o = {}) {
  return {
    scaleEpsilon: o.scaleEpsilon,
    settleMs: o.settleMs
  };
}
function formToOptions36(f) {
  const out = {};
  if (f.scaleEpsilon !== void 0) out.scaleEpsilon = f.scaleEpsilon;
  if (f.settleMs !== void 0) out.settleMs = f.settleMs;
  return out;
}

// src/editors/behaviours/parallel-edge/fields.ts
var parallelEdgeFields = [
  {
    name: "spacing",
    type: "number",
    label: "Spacing",
    min: 0,
    step: 1,
    description: "Gap between adjacent ranks in world units. Default 12."
  },
  {
    name: "basis",
    type: "select",
    label: "Basis",
    description: "How a rank is translated into a fan direction.",
    options: [
      { value: "auto", label: "Auto" },
      { value: "perpendicular", label: "Perpendicular" },
      { value: "axis-aligned", label: "Axis-aligned" }
    ]
  },
  {
    name: "anchorOffset",
    type: "boolean",
    label: "Anchor offset",
    description: "Fan port-anchored endpoints along the host face, not just waypoints."
  },
  {
    name: "byVisibleEnds",
    type: "boolean",
    label: "Group by drawn ends",
    description: "An end under a collapsed frame counts as the frame, so edges a collapse draws between the same two frames fan out."
  }
];

// src/editors/behaviours/parallel-edge/mapping.ts
function optionsToForm37(o = {}) {
  return {
    spacing: o.spacing,
    basis: o.basis,
    anchorOffset: o.anchorOffset,
    byVisibleEnds: o.byVisibleEnds
  };
}
function formToOptions37(f) {
  const out = {};
  if (f.spacing !== void 0) out.spacing = f.spacing;
  if (f.basis !== void 0) out.basis = f.basis;
  if (f.anchorOffset !== void 0) out.anchorOffset = f.anchorOffset;
  if (f.byVisibleEnds !== void 0) out.byVisibleEnds = f.byVisibleEnds;
  return out;
}

// src/editors/behaviours/entrance/fields.ts
var entranceFields = [
  {
    name: "durationMs",
    type: "number",
    label: "Fade duration",
    group: "Timing",
    min: 1,
    max: 3e3,
    step: 10,
    description: "How long each element takes to fade in, in ms. Default 320."
  },
  {
    name: "staggerMs",
    type: "number",
    label: "Stagger per item",
    group: "Timing",
    min: 0,
    max: 200,
    step: 1,
    description: "Delay added per element along the sweep axis, in ms. 0 fades everything together."
  },
  {
    name: "maxStaggerMs",
    type: "number",
    label: "Max sweep length",
    group: "Timing",
    min: 0,
    max: 5e3,
    step: 50,
    description: "Ceiling on the whole sweep, in ms. The per-item step is compressed to fit, so a large graph still arrives promptly."
  },
  {
    name: "easing",
    type: "select",
    label: "Easing",
    group: "Timing",
    description: "Named curve for each fade. Named (not a function) so the setting stays serialisable.",
    options: [
      { value: "easeOutCubic", label: "Ease out cubic" },
      { value: "easeOutQuad", label: "Ease out quad" },
      { value: "easeInOutSine", label: "Ease in-out sine" },
      { value: "easeInOutCubic", label: "Ease in-out cubic" },
      { value: "linear", label: "Linear" }
    ]
  },
  {
    name: "order",
    type: "select",
    label: "Sweep direction",
    group: "Sweep",
    description: 'Axis the entrance reads along. "None" fades the whole scene at once.',
    options: [
      { value: "x", label: "Left to right" },
      { value: "y", label: "Top to bottom" },
      { value: "none", label: "None (all together)" }
    ]
  },
  {
    name: "includeEdges",
    type: "boolean",
    label: "Fade edges",
    group: "Sweep",
    description: "Fade edges too, each behind the later of its two endpoints."
  }
];

// src/editors/behaviours/entrance/mapping.ts
function optionsToForm38(o = {}) {
  return {
    durationMs: o.durationMs,
    staggerMs: o.staggerMs,
    maxStaggerMs: o.maxStaggerMs,
    order: o.order,
    includeEdges: o.includeEdges,
    easing: o.easing
  };
}
function formToOptions38(f) {
  const out = {};
  if (f.durationMs !== void 0) out.durationMs = f.durationMs;
  if (f.staggerMs !== void 0) out.staggerMs = f.staggerMs;
  if (f.maxStaggerMs !== void 0) out.maxStaggerMs = f.maxStaggerMs;
  if (f.order !== void 0) out.order = f.order;
  if (f.includeEdges !== void 0) out.includeEdges = f.includeEdges;
  if (f.easing !== void 0) out.easing = f.easing;
  return out;
}

// src/editors/behaviours/content-lod/fields.ts
var contentLODFields = [
  {
    name: "minZoom",
    type: "number",
    label: "Min zoom",
    min: 0,
    step: 0.1,
    description: "Hide the content below this camera zoom. Blank = no lower bound."
  },
  {
    name: "maxZoom",
    type: "number",
    label: "Max zoom",
    min: 0,
    step: 0.1,
    description: "Hide the content above this camera zoom. Blank / 0 = no upper bound."
  }
];
var labelSizeFields = [
  {
    name: "sizeLabels",
    type: "boolean",
    label: "Size labels on zoom",
    description: "Off = labels keep the size their node gives them. On = the zoom growth and font bounds below apply."
  },
  {
    name: "zoomGrowth",
    type: "number",
    label: "Zoom growth",
    min: 0,
    max: 1,
    step: 0.05,
    description: "How on-screen size follows zoom: 1 = grows with the world, 0.5 = with its square root, 0 = fixed size."
  },
  {
    name: "minFontPx",
    type: "number",
    label: "Min font (px)",
    min: 0,
    step: 1,
    description: "Smallest on-screen font size \u2014 keeps zoomed-out labels readable. Blank / 0 = no floor."
  },
  {
    name: "maxFontPx",
    type: "number",
    label: "Max font (px)",
    min: 0,
    step: 1,
    description: "Largest on-screen font size \u2014 stops labels ballooning when zoomed in. Blank / 0 = no cap."
  }
];
var nodeLabelLODFields = [
  ...contentLODFields,
  {
    name: "alwaysShowTop",
    type: "number",
    label: "Always-show top (fraction)",
    min: 0,
    max: 1,
    step: 0.01,
    description: "Keep labels shown for the most central nodes even below the band \u2014 a fraction by degree (0.05 = top 5%). Relative, so it adapts across graphs. Blank / 0 = off."
  },
  ...labelSizeFields
];
var edgeLabelLODFields = [...contentLODFields, ...labelSizeFields];

// src/editors/behaviours/content-lod/mapping.ts
function positiveOrNull(v) {
  return v > 0 ? v : null;
}
function optionsToForm39(o = {}) {
  return {
    minZoom: o.minZoom,
    maxZoom: o.maxZoom ?? void 0,
    alwaysShowTop: o.alwaysShowTop
  };
}
function formToOptions39(f) {
  const out = {};
  if (f.minZoom !== void 0) out.minZoom = f.minZoom;
  if (f.maxZoom !== void 0) out.maxZoom = positiveOrNull(f.maxZoom);
  if (f.alwaysShowTop !== void 0) out.alwaysShowTop = f.alwaysShowTop;
  return out;
}
function labelLodOptionsToForm(o = {}) {
  const zoomGrowth = o.zoomGrowth ?? void 0;
  const minFontPx = o.minFontPx ?? void 0;
  const maxFontPx = o.maxFontPx ?? void 0;
  return {
    ...optionsToForm39(o),
    sizeLabels: zoomGrowth !== void 0 || minFontPx !== void 0 || maxFontPx !== void 0,
    zoomGrowth,
    minFontPx,
    maxFontPx
  };
}
function labelLodFormToOptions(f) {
  const out = formToOptions39(f);
  if (f.sizeLabels === false) {
    out.zoomGrowth = null;
    out.minFontPx = null;
    out.maxFontPx = null;
  } else if (f.sizeLabels === true) {
    out.zoomGrowth = f.zoomGrowth ?? 0;
    out.minFontPx = f.minFontPx === void 0 ? null : positiveOrNull(f.minFontPx);
    out.maxFontPx = f.maxFontPx === void 0 ? null : positiveOrNull(f.maxFontPx);
  }
  return out;
}

// src/editors/behaviours/edge-lod/fields.ts
var edgeLODFields = [
  {
    name: "minZoom",
    type: "number",
    label: "Thin below zoom",
    min: 0,
    step: 0.1,
    description: "Thin edges when the camera scale is below this. Default 0.5."
  },
  {
    name: "keepFraction",
    type: "number",
    label: "Keep fraction",
    min: 0,
    max: 1,
    step: 0.05,
    description: "Fraction of edges kept visible when thinned (0..1). Default 0.1."
  },
  {
    name: "keepBy",
    type: "select",
    label: "Keep by",
    description: "Which edges survive thinning.",
    options: [
      { value: "sample", label: "Sample (stable subset)" },
      { value: "weight", label: "Weight (highest)" },
      { value: "degree", label: "Degree (backbone)" }
    ]
  },
  {
    name: "weightKey",
    type: "text",
    label: "Weight field",
    description: "Numeric edge-data field used when Keep by = Weight."
  }
];

// src/editors/behaviours/edge-lod/mapping.ts
function optionsToForm40(o = {}) {
  return {
    minZoom: o.minZoom,
    keepFraction: o.keepFraction,
    keepBy: o.keepBy,
    weightKey: o.weightKey
  };
}
function formToOptions40(f) {
  const out = {};
  if (f.minZoom !== void 0) out.minZoom = f.minZoom;
  if (f.keepFraction !== void 0) out.keepFraction = f.keepFraction;
  if (f.keepBy !== void 0) out.keepBy = f.keepBy;
  if (f.weightKey !== void 0) out.weightKey = f.weightKey;
  return out;
}

// src/editors/behaviours/tracking/fields.ts
var trackingFields = [
  { name: "renderDelayMs", type: "number", label: "Render delay (ms)", min: 0, step: 100, description: "Objects are drawn this far in the past so there are two fixes to interpolate between. The picture is this far behind the feed. Default 1500." },
  { name: "maxExtrapolateMs", type: "number", label: "Dead-reckon for (ms)", min: 0, step: 1e3, description: "Past the newest fix, move on speed and course for at most this long, then hold. Default 30000." },
  { name: "staleAfterMs", type: "number", label: "Stale after (ms)", min: 0, step: 1e3, description: "No fix for this long \u2192 the stale state. Default 60000." },
  { name: "lostAfterMs", type: "number", label: "Lost after (ms)", min: 0, step: 1e3, description: "No fix for this long \u2192 the lost state. Default 180000." },
  { name: "stoppedBelowSpeed", type: "number", label: "Stopped below speed", min: 0, step: 1e-4, description: "Speed in world units per second under which an object counts as stopped. Leave empty for no stopped state." },
  { name: "stoppedAfterMs", type: "number", label: "Stopped after (ms)", min: 0, step: 1e3, description: "How long the speed must stay below the threshold. Default 30000." },
  { name: "courseKey", type: "text", label: "Heading data key", description: 'The data key the sampled heading is written to, for an icon bound with rotationBind. Default "course"; empty writes no heading.' },
  { name: "courseEpsilonDeg", type: "number", label: "Heading step (\xB0)", min: 0, step: 0.5, description: "Write the heading only when it moved by this much. Default 1." },
  { name: "followTargetId", type: "text", label: "Follow object", description: "Id of the object the camera follows. Empty follows nothing." }
];

// src/editors/behaviours/tracking/mapping.ts
function optionsToForm41(o = {}) {
  return {
    renderDelayMs: o.renderDelayMs,
    maxExtrapolateMs: o.maxExtrapolateMs,
    staleAfterMs: o.staleAfterMs,
    lostAfterMs: o.lostAfterMs,
    stoppedBelowSpeed: o.stoppedBelowSpeed,
    stoppedAfterMs: o.stoppedAfterMs,
    courseKey: o.courseKey === null ? "" : o.courseKey,
    courseEpsilonDeg: o.courseEpsilonDeg,
    followTargetId: o.follow?.targetId ?? void 0
  };
}
function formToOptions41(f) {
  const out = {};
  if (f.renderDelayMs !== void 0) out.renderDelayMs = f.renderDelayMs;
  if (f.maxExtrapolateMs !== void 0) out.maxExtrapolateMs = f.maxExtrapolateMs;
  if (f.staleAfterMs !== void 0) out.staleAfterMs = f.staleAfterMs;
  if (f.lostAfterMs !== void 0) out.lostAfterMs = f.lostAfterMs;
  if (f.stoppedBelowSpeed !== void 0) out.stoppedBelowSpeed = f.stoppedBelowSpeed;
  if (f.stoppedAfterMs !== void 0) out.stoppedAfterMs = f.stoppedAfterMs;
  if (f.courseKey !== void 0) out.courseKey = f.courseKey === "" ? null : f.courseKey;
  if (f.courseEpsilonDeg !== void 0) out.courseEpsilonDeg = f.courseEpsilonDeg;
  if (f.followTargetId !== void 0) out.follow = { targetId: f.followTargetId === "" ? null : f.followTargetId };
  return out;
}

// src/editors/behaviours/draw-geo-feature/fields.ts
var drawGeoFeatureFields = [
  {
    name: "tool",
    type: "select",
    label: "Tool",
    description: 'What a click draws. Setting one holds the map still (no pan, no double-click zoom); "none" gives it back.',
    options: [
      { value: "none", label: "None" },
      { value: "polygon", label: "Polygon" },
      { value: "line", label: "Line" },
      { value: "circle", label: "Circle" }
    ]
  },
  { name: "author", type: "text", label: "Author", description: "Recorded on each drawn feature as its author. Empty records none." },
  { name: "idPrefix", type: "text", label: "Id prefix", description: 'Generated feature ids start with this. Default "feature-".' }
];

// src/editors/behaviours/draw-geo-feature/mapping.ts
function optionsToForm42(o = {}) {
  return { tool: o.tool === void 0 ? void 0 : o.tool ?? "none", author: o.author, idPrefix: o.idPrefix };
}
function formToOptions42(f) {
  const out = {};
  if (f.tool !== void 0) out.tool = f.tool === "none" ? null : f.tool;
  if (f.author) out.author = f.author;
  if (f.idPrefix) out.idPrefix = f.idPrefix;
  return out;
}

// src/editors/behaviours/measure/fields.ts
var measureFields = [
  {
    name: "tool",
    type: "select",
    label: "Tool",
    description: 'Distance reads total length and the last bearing; area reads km\xB2. Setting one holds the map still; "none" gives it back.',
    options: [
      { value: "none", label: "None" },
      { value: "distance", label: "Distance" },
      { value: "area", label: "Area" }
    ]
  }
];

// src/editors/behaviours/measure/mapping.ts
function optionsToForm43(o = {}) {
  return { tool: o.tool === void 0 ? void 0 : o.tool ?? "none" };
}
function formToOptions43(f) {
  return f.tool === void 0 ? {} : { tool: f.tool === "none" ? null : f.tool };
}

// src/editors/behaviours/area-query/fields.ts
var areaQueryFields = [
  { name: "autoQuery", type: "boolean", label: "Select on draw", description: "Selecting what is inside a feature as soon as it is added or changed. Default off." },
  { name: "withinKm", type: "number", label: "Within (km)", min: 0, step: 1, description: "0 selects what is inside; more also selects what is within this distance of the feature. Default 0." }
];

// src/editors/behaviours/area-query/mapping.ts
function optionsToForm44(o = {}) {
  return { autoQuery: o.autoQuery, withinKm: o.withinKm };
}
function formToOptions44(f) {
  const out = {};
  if (f.autoQuery !== void 0) out.autoQuery = f.autoQuery;
  if (f.withinKm !== void 0) out.withinKm = f.withinKm;
  return out;
}

// src/editors/layers/geo-features-layer/fields.ts
var colour = (name, label, description) => ({
  name,
  type: "color",
  label,
  presetColors: [...COLOR_PRESETS],
  description
});
var px = (name, label, description, max = 30) => ({ name, type: "number", label, min: 0, max, step: 0.5, description });
var unit = (name, label, description) => ({ name, type: "number", label, min: 0, max: 1, step: 0.05, description });
var geoFeaturesLayerFields = [
  colour("polygonStroke", "Area border", "Border colour of areas whose properties do not set one."),
  px("polygonStrokeWidthPx", "Area border width (px)", "Screen pixels, at every zoom."),
  unit("polygonStrokeOpacity", "Area border opacity", "0\u20131."),
  colour("polygonFill", "Area fill", "Fill colour of areas."),
  unit("polygonFillOpacity", "Area fill opacity", "0\u20131. 0 draws no fill."),
  colour("lineStroke", "Route colour", "Colour of lines."),
  px("lineStrokeWidthPx", "Route width (px)", "Screen pixels, at every zoom."),
  unit("lineStrokeOpacity", "Route opacity", "0\u20131."),
  colour("pointStroke", "Point outline", "Outline colour of points and circles."),
  px("pointStrokeWidthPx", "Point outline width (px)", "Screen pixels."),
  colour("pointFill", "Point fill", "Fill colour of points and circles."),
  unit("pointFillOpacity", "Point fill opacity", "0\u20131."),
  px("pointRadiusPx", "Point radius (px)", "Radius of a point that has no radiusKm.", 60),
  { name: "labelKey", type: "text", label: "Label property", description: 'The feature property a label reads. Default "name".' },
  px("labelFontPx", "Label size (px)", "Screen pixels, at every zoom. Default 12.", 48),
  colour("labelColor", "Label colour", "Text colour."),
  { name: "labelBackground", type: "boolean", label: "Label background", description: "A white pill behind the text. Default on." },
  { name: "labelMinZoom", type: "number", label: "Labels from scale", min: 0, step: 1, description: "Camera scale (2 ** map zoom) below which labels hide. Empty = always." },
  { name: "labelMaxZoom", type: "number", label: "Labels up to scale", min: 0, step: 1, description: "Camera scale above which labels hide. Empty = never." },
  unit("unconfirmedBelow", "Unconfirmed below confidence", "A feature with confidence under this draws dashed and faded. Default 0.5."),
  unit("unconfirmedAlpha", "Unconfirmed opacity", "Multiplier on opacity for an unconfirmed feature. Default 0.6."),
  unit("uncertaintyFillOpacity", "Uncertainty ring opacity", "Fill of the uncertaintyKm ring. Default 0.12."),
  px("hitTolerancePx", "Click tolerance (px)", "A click within this of a line or point hits it. Default 6.", 30),
  { name: "republishDebounceMs", type: "number", label: "Redraw debounce (ms)", min: 0, step: 10, description: "Wait after a zoom or an edit before redrawing. Default 100." }
];

// src/editors/layers/geo-features-layer/mapping.ts
var toHex = (c) => typeof c === "number" ? numberToHex(c) : c;
var fromHex = (c) => c ? hexToNumber(c) : void 0;
function optionsToForm45(o = {}) {
  const poly = o.defaults?.polygon ?? {};
  const line2 = o.defaults?.line ?? {};
  const point = o.defaults?.point ?? {};
  return {
    polygonStroke: toHex(poly.stroke),
    polygonStrokeWidthPx: poly.strokeWidthPx,
    polygonStrokeOpacity: poly.strokeOpacity,
    polygonFill: toHex(poly.fill),
    polygonFillOpacity: poly.fillOpacity,
    lineStroke: toHex(line2.stroke),
    lineStrokeWidthPx: line2.strokeWidthPx,
    lineStrokeOpacity: line2.strokeOpacity,
    pointStroke: toHex(point.stroke),
    pointStrokeWidthPx: point.strokeWidthPx,
    pointFill: toHex(point.fill),
    pointFillOpacity: point.fillOpacity,
    pointRadiusPx: point.pointRadiusPx,
    labelKey: o.labelKey,
    labelFontPx: o.labelFontPx,
    labelColor: toHex(o.labelColor),
    labelBackground: o.labelBackground,
    labelMinZoom: o.labelMinZoom,
    labelMaxZoom: o.labelMaxZoom,
    unconfirmedBelow: o.unconfirmed?.below,
    unconfirmedAlpha: o.unconfirmed?.alpha,
    uncertaintyFillOpacity: o.uncertaintyFillOpacity,
    hitTolerancePx: o.hitTolerancePx,
    republishDebounceMs: o.republishDebounceMs
  };
}
function formToOptions45(f) {
  const out = {};
  const kind = (s) => {
    const clean = Object.fromEntries(Object.entries(s).filter(([, v]) => v !== void 0));
    return Object.keys(clean).length > 0 ? clean : void 0;
  };
  const polygon = kind({
    stroke: fromHex(f.polygonStroke),
    strokeWidthPx: f.polygonStrokeWidthPx,
    strokeOpacity: f.polygonStrokeOpacity,
    fill: fromHex(f.polygonFill),
    fillOpacity: f.polygonFillOpacity
  });
  const line2 = kind({ stroke: fromHex(f.lineStroke), strokeWidthPx: f.lineStrokeWidthPx, strokeOpacity: f.lineStrokeOpacity });
  const point = kind({
    stroke: fromHex(f.pointStroke),
    strokeWidthPx: f.pointStrokeWidthPx,
    fill: fromHex(f.pointFill),
    fillOpacity: f.pointFillOpacity,
    pointRadiusPx: f.pointRadiusPx
  });
  if (polygon || line2 || point) out.defaults = { ...polygon ? { polygon } : {}, ...line2 ? { line: line2 } : {}, ...point ? { point } : {} };
  if (f.labelKey) out.labelKey = f.labelKey;
  if (f.labelFontPx !== void 0) out.labelFontPx = f.labelFontPx;
  if (f.labelColor) out.labelColor = hexToNumber(f.labelColor);
  if (f.labelBackground !== void 0) out.labelBackground = f.labelBackground;
  if (f.labelMinZoom !== void 0) out.labelMinZoom = f.labelMinZoom;
  if (f.labelMaxZoom !== void 0) out.labelMaxZoom = f.labelMaxZoom;
  if (f.unconfirmedBelow !== void 0 || f.unconfirmedAlpha !== void 0) {
    out.unconfirmed = {
      ...f.unconfirmedBelow !== void 0 ? { below: f.unconfirmedBelow } : {},
      ...f.unconfirmedAlpha !== void 0 ? { alpha: f.unconfirmedAlpha } : {}
    };
  }
  if (f.uncertaintyFillOpacity !== void 0) out.uncertaintyFillOpacity = f.uncertaintyFillOpacity;
  if (f.hitTolerancePx !== void 0) out.hitTolerancePx = f.hitTolerancePx;
  if (f.republishDebounceMs !== void 0) out.republishDebounceMs = f.republishDebounceMs;
  return out;
}

// src/editors/layers/trails-layer/fields.ts
var trailsLayerFields = [
  { name: "ids", type: "text", label: "Trails for", description: '"all", or comma-separated object ids. Every id costs a few paths \u2014 name the ones you need at scale.' },
  { name: "maxPoints", type: "number", label: "Most points", min: 2, max: 2e3, step: 1, description: "Points kept in a recent trail. Default 30." },
  { name: "maxAgeMs", type: "number", label: "Max age (ms)", min: 0, step: 1e3, description: "Drop points older than this, from the object's newest fix. Default 600000." },
  { name: "fadeBands", type: "number", label: "Fade bands", min: 1, max: 20, step: 1, description: "Segments the trail fades over. Default 5." },
  { name: "color", type: "color", label: "Colour", presetColors: [...COLOR_PRESETS], description: "Stroke colour." },
  { name: "alpha", type: "number", label: "Alpha", min: 0, max: 1, step: 0.01, description: "Alpha of the newest band; older bands fall off. Default 0.85." },
  { name: "strokeWidthPx", type: "number", label: "Width (px)", min: 0.5, max: 20, step: 0.5, description: "Stroke width in screen pixels. Default 2." },
  { name: "fullTrackIds", type: "text", label: "Full track for", description: "Comma-separated ids that also draw their whole track." },
  { name: "fullTrackMaxPoints", type: "number", label: "Full track points", min: 2, max: 2e4, step: 100, description: "Points kept for a full track. Default 2000." },
  { name: "publishDebounceMs", type: "number", label: "Republish debounce (ms)", min: 0, step: 10, description: "Wait this long after a fix or a zoom before redrawing. Default 100." }
];

// src/editors/layers/trails-layer/mapping.ts
var listToText = (ids) => ids ? ids.join(", ") : void 0;
var textToList = (text2) => text2.split(",").map((s) => s.trim()).filter(Boolean);
function optionsToForm46(o = {}) {
  return {
    ids: o.ids === "all" ? "all" : listToText(o.ids),
    maxPoints: o.maxPoints,
    maxAgeMs: o.maxAgeMs,
    fadeBands: o.fadeBands,
    color: typeof o.color === "number" ? numberToHex(o.color) : void 0,
    alpha: o.alpha,
    strokeWidthPx: o.strokeWidthPx,
    fullTrackIds: listToText(o.fullTrackIds),
    fullTrackMaxPoints: o.fullTrackMaxPoints,
    publishDebounceMs: o.publishDebounceMs
  };
}
function formToOptions46(f) {
  const out = {};
  if (f.ids !== void 0) out.ids = f.ids.trim().toLowerCase() === "all" ? "all" : textToList(f.ids);
  if (f.maxPoints !== void 0) out.maxPoints = f.maxPoints;
  if (f.maxAgeMs !== void 0) out.maxAgeMs = f.maxAgeMs;
  if (f.fadeBands !== void 0) out.fadeBands = f.fadeBands;
  if (f.color) out.color = hexToNumber(f.color);
  if (f.alpha !== void 0) out.alpha = f.alpha;
  if (f.strokeWidthPx !== void 0) out.strokeWidthPx = f.strokeWidthPx;
  if (f.fullTrackIds !== void 0) out.fullTrackIds = textToList(f.fullTrackIds);
  if (f.fullTrackMaxPoints !== void 0) out.fullTrackMaxPoints = f.fullTrackMaxPoints;
  if (f.publishDebounceMs !== void 0) out.publishDebounceMs = f.publishDebounceMs;
  return out;
}

// src/editors/layers/lanes-layer/fields.ts
var lanesLayerFields = [
  { name: "laneBy", type: "text", label: "Lane from", placeholder: "e.g. data.lane", description: "Dotted path on a node to its lane's key." },
  { name: "lanes", type: "textarea", label: "Lanes", placeholder: "source: SOURCES", description: "One lane per line, `key: Title`, left to right." },
  { name: "padding", type: "number", label: "Padding", min: 0, max: 400, step: 1, description: "Space between the outermost nodes and the bands' outer edges. Default 32." },
  { name: "headerHeight", type: "number", label: "Title strip", min: 0, max: 200, step: 1, description: "Height of the title strip above the nodes. Default 36." },
  { name: "emptyWidth", type: "number", label: "Empty lane width", min: 20, max: 1e3, step: 1, description: "Width of a band with no nodes. Default 160." },
  { name: "color", type: "color", label: "Colour", presetColors: [...COLOR_PRESETS], description: "Wash and title colour." },
  { name: "fillAlpha", type: "number", label: "Wash alpha", min: 0, max: 1, step: 0.01, description: "Wash on every other band. Default 0.05." }
];

// src/editors/layers/lanes-layer/mapping.ts
function optionsToForm47(o = {}) {
  return {
    lanes: o.lanes?.map((l) => `${l.key}: ${l.title}`).join("\n"),
    laneBy: o.laneBy,
    padding: o.padding,
    headerHeight: o.headerHeight,
    emptyWidth: o.emptyWidth,
    color: typeof o.color === "number" ? numberToHex(o.color) : void 0,
    fillAlpha: o.fillAlpha
  };
}
function formToOptions47(f) {
  const out = {};
  if (f.lanes !== void 0) {
    out.lanes = f.lanes.split("\n").map((line2) => line2.trim()).filter(Boolean).map((line2) => {
      const at = line2.indexOf(":");
      const key = (at < 0 ? line2 : line2.slice(0, at)).trim();
      return { key, title: at < 0 ? key : line2.slice(at + 1).trim() };
    });
  }
  if (f.laneBy) out.laneBy = f.laneBy;
  if (f.padding !== void 0) out.padding = f.padding;
  if (f.headerHeight !== void 0) out.headerHeight = f.headerHeight;
  if (f.emptyWidth !== void 0) out.emptyWidth = f.emptyWidth;
  if (f.color) out.color = hexToNumber(f.color);
  if (f.fillAlpha !== void 0) out.fillAlpha = f.fillAlpha;
  return out;
}

// src/editors/behaviours/label-collision/fields.ts
var labelCollisionFields = [
  {
    name: "strategy",
    type: "select",
    label: "Strategy",
    description: "What to do with overlapping labels.",
    options: [{ value: "hide", label: "Hide" }]
  },
  {
    name: "prioritise",
    type: "select",
    label: "Prioritise by",
    description: "How labels are ranked when resolving overlaps.",
    options: [
      { value: "priority-field", label: "Priority field" },
      { value: "node-degree", label: "Node degree" }
    ]
  },
  {
    name: "flickerGuardMs",
    type: "number",
    label: "Flicker guard (ms)",
    min: 0,
    step: 10,
    description: "Minimum hold before a just-flipped label can flip back. Default 100."
  },
  {
    name: "groupNodes",
    type: "text",
    label: "Node group",
    description: 'Collision group name for node labels. Default "nodes".'
  },
  {
    name: "groupEdges",
    type: "text",
    label: "Edge group",
    description: 'Collision group name for edge labels. Default "edges".'
  }
];

// src/editors/behaviours/label-collision/mapping.ts
function optionsToForm48(o = {}) {
  return {
    strategy: o.strategy,
    prioritise: o.prioritise,
    flickerGuardMs: o.flickerGuardMs,
    groupNodes: o.groups?.nodes,
    groupEdges: o.groups?.edges
  };
}
function formToOptions48(f) {
  const out = {};
  if (f.strategy !== void 0) out.strategy = f.strategy;
  if (f.prioritise !== void 0) out.prioritise = f.prioritise;
  if (f.flickerGuardMs !== void 0) out.flickerGuardMs = f.flickerGuardMs;
  if (f.groupNodes || f.groupEdges) {
    out.groups = {};
    if (f.groupNodes) out.groups.nodes = f.groupNodes;
    if (f.groupEdges) out.groups.edges = f.groupEdges;
  }
  return out;
}

// src/editors/layouts/d3-force-layout/fields.ts
var withGroup8 = (group) => (f) => ({ ...f, group });
var SIMULATION_FIELDS = [
  {
    name: "animate",
    type: "boolean",
    label: "Animate",
    description: "Write positions every tick (live settle) vs. flush once when settled."
  },
  {
    name: "reheatAlpha",
    type: "number",
    label: "Reheat alpha",
    min: 0,
    max: 1,
    step: 0.01,
    description: "Alpha for incremental streaming adds (only with Animate off). Default 0.5."
  },
  { name: "alpha", type: "number", label: "Alpha", min: 0, max: 1, step: 0.01, description: "Initial simulation heat. d3 default 1." },
  { name: "alphaMin", type: "number", label: "Alpha min", min: 0, max: 1, step: 1e-3, description: "Stop threshold. d3 default 0.001." },
  { name: "alphaDecay", type: "number", label: "Alpha decay", min: 0, max: 1, step: 1e-3, description: "Cooling rate per tick. d3 default ~0.0228." },
  { name: "alphaTarget", type: "number", label: "Alpha target", min: 0, max: 1, step: 0.01, description: "Alpha the sim decays toward. d3 default 0." },
  { name: "velocityDecay", type: "number", label: "Velocity decay", min: 0, max: 1, step: 0.01, description: "Friction per tick. d3 default 0.4." }
];
var LINK_FIELDS = [
  { name: "linkDistance", type: "number", label: "Distance", min: 0, max: 2e3, step: 1, description: "Target distance between connected nodes." },
  { name: "linkStrength", type: "number", label: "Strength", min: 0, max: 2, step: 0.01, description: "How rigidly links hold their distance." },
  { name: "linkIterations", type: "number", label: "Iterations", min: 1, max: 20, step: 1, description: "Constraint-relaxation passes per tick." }
];
var CHARGE_FIELDS = [
  { name: "chargeStrength", type: "number", label: "Strength", min: -2e3, max: 2e3, step: 10, description: "n-body charge: negative repels, positive attracts." },
  { name: "chargeTheta", type: "number", label: "Theta", min: 0, max: 2, step: 0.1, description: "Barnes\u2013Hut accuracy threshold. d3 default 0.9." },
  { name: "chargeDistanceMin", type: "number", label: "Distance min", min: 0, max: 1e3, step: 1, description: "Minimum inter-node distance considered." },
  { name: "chargeDistanceMax", type: "number", label: "Distance max", min: 0, max: 1e5, step: 10, description: "Maximum inter-node distance considered." }
];
var CENTER_FIELDS = [
  { name: "centerX", type: "number", label: "Center X", min: -1e4, max: 1e4, step: 10, description: "Centroid target x." },
  { name: "centerY", type: "number", label: "Center Y", min: -1e4, max: 1e4, step: 10, description: "Centroid target y." },
  { name: "centerStrength", type: "number", label: "Strength", min: 0, max: 2, step: 0.01, description: "Recentring strength." }
];
var COLLIDE_FIELDS = [
  { name: "collideRadius", type: "number", label: "Radius", min: 0, max: 500, step: 1, description: "Collision radius (constant). Per-node functions are out of scope here." },
  { name: "collideStrength", type: "number", label: "Strength", min: 0, max: 1, step: 0.01, description: "Overlap-resolution strength in [0, 1]." },
  { name: "collideIterations", type: "number", label: "Iterations", min: 1, max: 20, step: 1, description: "Constraint-relaxation passes per tick." }
];
var CLUSTER_FIELDS = [
  { name: "clusterStrength", type: "number", label: "Strength", min: 0, max: 1, step: 0.01, description: "Pull `parentId` group members toward their centroid so group frames stay compact. Empty = off. Default 0.2." }
];
var SEPARATION_FIELDS = [
  { name: "separateGroups", type: "boolean", label: "Separate groups", description: "Push overlapping group frames apart (each group moves as one). Loose nodes inside another group's frame are pushed out too." },
  { name: "separateGroupsStrength", type: "number", label: "Strength", min: 0, max: 2, step: 0.05, description: "How hard overlapping frames are pushed apart. Empty = 0.8." },
  { name: "separateGroupsPadding", type: "number", label: "Gap", min: 0, max: 400, step: 4, description: "Extra space kept between frames, in world units. Empty = 24." }
];
var d3ForceLayoutFields = [
  ...SIMULATION_FIELDS.map(withGroup8("Simulation")),
  ...LINK_FIELDS.map(withGroup8("Link force")),
  ...CHARGE_FIELDS.map(withGroup8("Charge force")),
  ...CENTER_FIELDS.map(withGroup8("Center force")),
  ...COLLIDE_FIELDS.map(withGroup8("Collide force")),
  ...CLUSTER_FIELDS.map(withGroup8("Group cluster")),
  ...SEPARATION_FIELDS.map(withGroup8("Group separation"))
];

// src/editors/layouts/d3-force-layout/mapping.ts
function optionsToForm49(o = {}) {
  return {
    animate: o.animate,
    reheatAlpha: o.reheatAlpha,
    alpha: o.alpha,
    alphaMin: o.alphaMin,
    alphaDecay: o.alphaDecay,
    alphaTarget: o.alphaTarget,
    velocityDecay: o.velocityDecay,
    linkDistance: o.link?.distance,
    linkStrength: o.link?.strength,
    linkIterations: o.link?.iterations,
    chargeStrength: o.charge?.strength,
    chargeTheta: o.charge?.theta,
    chargeDistanceMin: o.charge?.distanceMin,
    chargeDistanceMax: o.charge?.distanceMax,
    centerX: o.center?.x,
    centerY: o.center?.y,
    centerStrength: o.center?.strength,
    collideRadius: typeof o.collide?.radius === "number" ? o.collide.radius : void 0,
    collideStrength: o.collide?.strength,
    collideIterations: o.collide?.iterations,
    clusterStrength: o.cluster?.strength,
    separateGroups: o.separateGroups !== void 0,
    separateGroupsStrength: o.separateGroups?.strength,
    separateGroupsPadding: o.separateGroups?.padding
  };
}
function formToOptions49(f) {
  const out = {};
  if (f.animate !== void 0) out.animate = f.animate;
  if (f.reheatAlpha !== void 0) out.reheatAlpha = f.reheatAlpha;
  if (f.alpha !== void 0) out.alpha = f.alpha;
  if (f.alphaMin !== void 0) out.alphaMin = f.alphaMin;
  if (f.alphaDecay !== void 0) out.alphaDecay = f.alphaDecay;
  if (f.alphaTarget !== void 0) out.alphaTarget = f.alphaTarget;
  if (f.velocityDecay !== void 0) out.velocityDecay = f.velocityDecay;
  if (f.linkDistance !== void 0 || f.linkStrength !== void 0 || f.linkIterations !== void 0) {
    out.link = {
      ...f.linkDistance !== void 0 ? { distance: f.linkDistance } : {},
      ...f.linkStrength !== void 0 ? { strength: f.linkStrength } : {},
      ...f.linkIterations !== void 0 ? { iterations: f.linkIterations } : {}
    };
  }
  if (f.chargeStrength !== void 0 || f.chargeTheta !== void 0 || f.chargeDistanceMin !== void 0 || f.chargeDistanceMax !== void 0) {
    out.charge = {
      ...f.chargeStrength !== void 0 ? { strength: f.chargeStrength } : {},
      ...f.chargeTheta !== void 0 ? { theta: f.chargeTheta } : {},
      ...f.chargeDistanceMin !== void 0 ? { distanceMin: f.chargeDistanceMin } : {},
      ...f.chargeDistanceMax !== void 0 ? { distanceMax: f.chargeDistanceMax } : {}
    };
  }
  if (f.centerX !== void 0 || f.centerY !== void 0 || f.centerStrength !== void 0) {
    out.center = {
      ...f.centerX !== void 0 ? { x: f.centerX } : {},
      ...f.centerY !== void 0 ? { y: f.centerY } : {},
      ...f.centerStrength !== void 0 ? { strength: f.centerStrength } : {}
    };
  }
  if (f.collideRadius !== void 0 || f.collideStrength !== void 0 || f.collideIterations !== void 0) {
    out.collide = {
      ...f.collideRadius !== void 0 ? { radius: f.collideRadius } : {},
      ...f.collideStrength !== void 0 ? { strength: f.collideStrength } : {},
      ...f.collideIterations !== void 0 ? { iterations: f.collideIterations } : {}
    };
  }
  if (f.clusterStrength !== void 0) {
    out.cluster = { strength: f.clusterStrength };
  }
  if (f.separateGroups) {
    out.separateGroups = {
      ...f.separateGroupsStrength !== void 0 ? { strength: f.separateGroupsStrength } : {},
      ...f.separateGroupsPadding !== void 0 ? { padding: f.separateGroupsPadding } : {}
    };
  }
  return out;
}

// src/editors/layouts/elk-layout/fields.ts
var withGroup9 = (group) => (f) => ({ ...f, group });
var ALGORITHM_FIELD = {
  name: "algorithm",
  type: "select",
  label: "Algorithm",
  description: "ELK layout algorithm. `layered` (Sugiyama) is the default for directed graphs.",
  options: [
    { value: "layered", label: "Layered (Sugiyama)" },
    { value: "mrtree", label: "Tree (mrtree)" },
    { value: "radial", label: "Radial" },
    { value: "force", label: "Force" },
    { value: "stress", label: "Stress" },
    { value: "disco", label: "Disconnected packing" },
    { value: "box", label: "Box packing" },
    { value: "rectpacking", label: "Rect packing" },
    { value: "random", label: "Random" },
    { value: "fixed", label: "Fixed" }
  ]
};
var DIRECTION_FIELD = {
  name: "direction",
  type: "select",
  label: "Direction",
  description: "Primary layout axis. Respected by `layered`, `mrtree`, \u2026",
  options: [
    { value: "RIGHT", label: "Right" },
    { value: "LEFT", label: "Left" },
    { value: "DOWN", label: "Down" },
    { value: "UP", label: "Up" }
  ]
};
var LAYER_SPACING_FIELD = {
  name: "layerSpacing",
  type: "number",
  label: "Layer spacing",
  min: 0,
  max: 1e3,
  step: 1,
  description: "Gap between consecutive layers (layered algorithm only)."
};
var NODE_SPACING_FIELD = {
  name: "nodeSpacing",
  type: "number",
  label: "Node spacing",
  min: 0,
  max: 1e3,
  step: 1,
  description: "Minimum gap between sibling nodes."
};
var OTHER_SPACING_FIELDS = [
  { name: "edgeNodeSpacing", type: "number", label: "Edge\u2013node spacing", min: 0, max: 1e3, step: 1, description: "Gap between an edge and a node." },
  { name: "edgeSpacing", type: "number", label: "Edge spacing", min: 0, max: 1e3, step: 1, description: "Gap between parallel edges." },
  { name: "padding", type: "number", label: "Padding", min: 0, max: 1e3, step: 1, description: "Symmetric graph-level padding." }
];
var EDGE_FIELDS = [
  {
    name: "edgeRouting",
    type: "select",
    label: "Edge routing",
    description: "Node-avoiding edge geometry written back as waypoints. `ORTHOGONAL` suits layered graphs.",
    options: [
      { value: "ORTHOGONAL", label: "Orthogonal" },
      { value: "POLYLINE", label: "Polyline" },
      { value: "SPLINES", label: "Splines" }
    ]
  }
];
var NODE_SIZE_FIELDS = [
  { name: "defaultNodeWidth", type: "number", label: "Default node width", min: 1, max: 1e3, step: 1, description: "Fallback width when a node has no resolvable shape. Default 40." },
  { name: "defaultNodeHeight", type: "number", label: "Default node height", min: 1, max: 1e3, step: 1, description: "Fallback height when a node has no resolvable shape. Default 40." }
];
var GROUP_FIELDS = [
  { name: "includeGroups", type: "boolean", label: "Nest groups", description: "Default on. Groups become nested containers with their members packed inside the frame; plain parent/child trees are unaffected." }
];
var PACK_FIELD = {
  name: "packGroups",
  type: "boolean",
  label: "Pack frames in a block",
  description: "Lay each group out inside its frame, then pack the frames in a block instead of one row. Edges across frames are not laid out."
};
var PACK_DETAIL_FIELDS = [
  { name: "packToViewport", type: "boolean", label: "Fit the block to the screen", description: "Take the width : height from the canvas viewport; the ratio below is the fallback." },
  { name: "packAspectRatio", type: "number", label: "Block aspect ratio", min: 0.2, max: 10, step: 0.1, description: "Width : height of the block. Default 1.6." },
  { name: "packSpacing", type: "number", label: "Gap between frames", min: 0, max: 1e3, step: 1, description: "Default the node spacing, else 40." }
];
var COLUMN_FIELDS = [
  { name: "partitionBy", type: "text", label: "Column from", placeholder: "e.g. data.lane", description: "Pin each node to a column read off this field (layered only)." },
  { name: "partitionOrder", type: "text", label: "Column order", placeholder: "e.g. source, step, sink", description: "The field's values, comma-separated, left to right." }
];
var TRANSITION_FIELDS = [
  { name: "transition", type: "boolean", label: "Animate", description: "Glide nodes to their new positions instead of snapping." },
  { name: "transitionEase", type: "text", label: "Ease", placeholder: "e.g. cubic-in-out" }
];
function elkLayoutFields(values = {}) {
  const spacing = values.algorithm === "layered" ? [NODE_SPACING_FIELD, LAYER_SPACING_FIELD, ...OTHER_SPACING_FIELDS] : [NODE_SPACING_FIELD, ...OTHER_SPACING_FIELDS];
  return [
    ...[ALGORITHM_FIELD, DIRECTION_FIELD].map(withGroup9("Algorithm")),
    ...spacing.map(withGroup9("Spacing")),
    ...EDGE_FIELDS.map(withGroup9("Edges")),
    ...NODE_SIZE_FIELDS.map(withGroup9("Node size")),
    ...GROUP_FIELDS.map(withGroup9("Groups")),
    ...values.algorithm === "layered" ? [PACK_FIELD, ...values.packGroups ? PACK_DETAIL_FIELDS : []].map(withGroup9("Groups")) : [],
    ...values.algorithm === "layered" ? COLUMN_FIELDS.map(withGroup9("Columns")) : [],
    ...TRANSITION_FIELDS.map(withGroup9("Transition"))
  ];
}

// src/editors/layouts/elk-layout/mapping.ts
function optionsToForm50(o = {}) {
  return {
    algorithm: o.algorithm,
    direction: o.direction,
    nodeSpacing: o.nodeSpacing,
    layerSpacing: o.layerSpacing,
    edgeNodeSpacing: o.edgeNodeSpacing,
    edgeSpacing: o.edgeSpacing,
    edgeRouting: o.edgeRouting,
    padding: typeof o.padding === "number" ? o.padding : void 0,
    defaultNodeWidth: o.defaultNodeSize?.width,
    defaultNodeHeight: o.defaultNodeSize?.height,
    // Defaults to on in the layout, so an untouched config must show checked —
    // `undefined` would render the toggle off and misreport what ELK will do.
    includeGroups: o.includeGroups ?? true,
    packGroups: o.packGroups ?? false,
    packAspectRatio: o.packAspectRatio,
    packToViewport: o.packToViewport ?? false,
    packSpacing: o.packSpacing,
    partitionBy: o.partition?.bind,
    partitionOrder: o.partition?.map ? Object.entries(o.partition.map).sort(([, a], [, b]) => a - b).map(([value]) => value).join(", ") : void 0,
    transition: o.transition,
    transitionEase: o.transitionEase
  };
}
function formToOptions50(f) {
  const out = {};
  if (f.algorithm !== void 0) out.algorithm = f.algorithm;
  if (f.direction !== void 0) out.direction = f.direction;
  if (f.nodeSpacing !== void 0) out.nodeSpacing = f.nodeSpacing;
  if (f.layerSpacing !== void 0) out.layerSpacing = f.layerSpacing;
  if (f.edgeNodeSpacing !== void 0) out.edgeNodeSpacing = f.edgeNodeSpacing;
  if (f.edgeSpacing !== void 0) out.edgeSpacing = f.edgeSpacing;
  if (f.edgeRouting !== void 0) out.edgeRouting = f.edgeRouting;
  if (f.padding !== void 0) out.padding = f.padding;
  if (f.includeGroups !== void 0) out.includeGroups = f.includeGroups;
  if (f.packGroups !== void 0) out.packGroups = f.packGroups;
  if (f.packAspectRatio !== void 0) out.packAspectRatio = f.packAspectRatio;
  if (f.packToViewport !== void 0) out.packToViewport = f.packToViewport;
  if (f.packSpacing !== void 0) out.packSpacing = f.packSpacing;
  if (f.partitionBy) {
    const order = (f.partitionOrder ?? "").split(",").map((v) => v.trim()).filter(Boolean);
    out.partition = { bind: f.partitionBy, map: Object.fromEntries(order.map((v, i) => [v, i])) };
  }
  if (f.transition !== void 0) out.transition = f.transition;
  if (f.transitionEase) out.transitionEase = f.transitionEase;
  if (f.defaultNodeWidth !== void 0 || f.defaultNodeHeight !== void 0) {
    out.defaultNodeSize = {
      ...f.defaultNodeWidth !== void 0 ? { width: f.defaultNodeWidth } : {},
      ...f.defaultNodeHeight !== void 0 ? { height: f.defaultNodeHeight } : {}
    };
  }
  return out;
}

// src/editors/layouts/d3-hierarchy-layout/fields.ts
var withGroup10 = (group) => (f) => ({ ...f, group });
var MODE_FIELD = {
  name: "mode",
  type: "select",
  label: "Mode",
  description: "Hierarchy layout family. Default `radial-tree`.",
  options: [
    { value: "tree", label: "Tree" },
    { value: "cluster", label: "Cluster" },
    { value: "radial-tree", label: "Radial tree" },
    { value: "radial-cluster", label: "Radial cluster" },
    { value: "pack", label: "Pack" },
    { value: "sunburst", label: "Sunburst" }
  ]
};
var ROOT_FIELD = {
  name: "rootId",
  type: "text",
  label: "Root id",
  placeholder: "auto-detected",
  description: "Explicit tree root. Auto-detected (unique node with no parent) when blank."
};
var ORIENTATION_FIELD = {
  name: "orientation",
  type: "select",
  label: "Orientation",
  description: "Cartesian depth axis. Default `vertical`.",
  options: [
    { value: "vertical", label: "Vertical" },
    { value: "horizontal", label: "Horizontal" }
  ]
};
var SIZE_FIELDS = [
  { name: "sizeWidth", type: "number", label: "Size width", min: 0, max: 2e4, step: 10, description: "Cartesian layout width. Default 640 (with height)." },
  { name: "sizeHeight", type: "number", label: "Size height", min: 0, max: 2e4, step: 10, description: "Cartesian layout height. Default 480 (with width)." },
  { name: "nodeSizeX", type: "number", label: "Node size X", min: 0, max: 5e3, step: 1, description: "Per-node horizontal spacing. Mutually exclusive with Size." },
  { name: "nodeSizeY", type: "number", label: "Node size Y", min: 0, max: 5e3, step: 1, description: "Per-node vertical spacing. Mutually exclusive with Size." }
];
var RADIUS_FIELD = {
  name: "radius",
  type: "number",
  label: "Radius",
  min: 0,
  max: 1e4,
  step: 10,
  description: "Polar radius for radial modes. Default 400."
};
var PADDING_FIELD = {
  name: "padding",
  type: "number",
  label: "Padding",
  min: 0,
  max: 500,
  step: 1,
  description: "Pack-only: padding between sibling circles. Default 0."
};
var POSITION_FIELDS = [
  { name: "centerX", type: "number", label: "Center X", min: -1e4, max: 1e4, step: 10 },
  { name: "centerY", type: "number", label: "Center Y", min: -1e4, max: 1e4, step: 10 }
];
var TRANSITION_FIELDS2 = [
  { name: "transition", type: "boolean", label: "Animate", description: "Glide nodes to their new positions (ignored for pack / sunburst)." },
  { name: "transitionEase", type: "text", label: "Ease", placeholder: "e.g. cubic-in-out" }
];
var isCartesian = (mode) => mode === "tree" || mode === "cluster";
var isRadial = (mode) => mode === "radial-tree" || mode === "radial-cluster";
var GROUP_FIELDS2 = [
  {
    name: "includeGroups",
    type: "boolean",
    label: "Nest groups",
    description: "Lay each group out as its own subtree, then place the whole group as one box. Each group must contain a single subtree."
  }
];
function modeFields(mode) {
  if (isCartesian(mode)) return [ORIENTATION_FIELD, ...SIZE_FIELDS];
  if (isRadial(mode)) return [RADIUS_FIELD];
  if (mode === "pack") return [PADDING_FIELD];
  return [];
}
function d3HierarchyLayoutFields(values = {}) {
  return [
    ...[MODE_FIELD, ROOT_FIELD, ...modeFields(values.mode)].map(withGroup10("Layout")),
    ...POSITION_FIELDS.map(withGroup10("Position")),
    ...values.mode === "pack" || values.mode === "sunburst" ? [] : GROUP_FIELDS2.map(withGroup10("Groups")),
    ...TRANSITION_FIELDS2.map(withGroup10("Transition"))
  ];
}

// src/editors/layouts/d3-hierarchy-layout/mapping.ts
function optionsToForm51(o = {}) {
  return {
    mode: o.mode,
    rootId: o.rootId,
    sizeWidth: o.size?.[0],
    sizeHeight: o.size?.[1],
    nodeSizeX: o.nodeSize?.[0],
    nodeSizeY: o.nodeSize?.[1],
    radius: o.radius,
    orientation: o.orientation,
    centerX: o.center?.x,
    centerY: o.center?.y,
    padding: o.padding,
    includeGroups: o.includeGroups,
    transition: o.transition,
    transitionEase: o.transitionEase
  };
}
function formToOptions51(f) {
  const out = {};
  if (f.mode !== void 0) out.mode = f.mode;
  if (f.rootId) out.rootId = f.rootId;
  if (f.radius !== void 0) out.radius = f.radius;
  if (f.orientation !== void 0) out.orientation = f.orientation;
  if (f.padding !== void 0) out.padding = f.padding;
  if (f.includeGroups !== void 0) out.includeGroups = f.includeGroups;
  if (f.transition !== void 0) out.transition = f.transition;
  if (f.transitionEase) out.transitionEase = f.transitionEase;
  if (f.sizeWidth !== void 0 && f.sizeHeight !== void 0) {
    out.size = [f.sizeWidth, f.sizeHeight];
  }
  if (f.nodeSizeX !== void 0 && f.nodeSizeY !== void 0) {
    out.nodeSize = [f.nodeSizeX, f.nodeSizeY];
  }
  if (f.centerX !== void 0 || f.centerY !== void 0) {
    out.center = {
      ...f.centerX !== void 0 ? { x: f.centerX } : {},
      ...f.centerY !== void 0 ? { y: f.centerY } : {}
    };
  }
  return out;
}

// src/editors/layouts/d3-sankey-layout/fields.ts
var withGroup11 = (group) => (f) => ({ ...f, group });
var LAYOUT_FIELDS3 = [
  {
    name: "nodeAlign",
    type: "select",
    label: "Node align",
    description: "Column-alignment strategy. Default `justify` (sources left, sinks right).",
    options: [
      { value: "justify", label: "Justify" },
      { value: "left", label: "Left" },
      { value: "right", label: "Right" },
      { value: "center", label: "Center" }
    ]
  },
  { name: "nodeWidth", type: "number", label: "Node width", min: 1, max: 500, step: 1, description: "Column rectangle width. Default 24." },
  { name: "nodePadding", type: "number", label: "Node padding", min: 0, max: 200, step: 1, description: "Vertical gap between nodes in a column. Default 8." },
  { name: "iterations", type: "number", label: "Iterations", min: 1, max: 100, step: 1, description: "Relaxation passes. More = tighter, slower. Default 6." },
  { name: "sizeWidth", type: "number", label: "Size width", min: 0, max: 2e4, step: 10, description: "Viewport width the layout fills. Default 1000 (with height)." },
  { name: "sizeHeight", type: "number", label: "Size height", min: 0, max: 2e4, step: 10, description: "Viewport height the layout fills. Default 600 (with width)." }
];
var POSITION_FIELDS2 = [
  { name: "centerX", type: "number", label: "Center X", min: -1e4, max: 1e4, step: 10 },
  { name: "centerY", type: "number", label: "Center Y", min: -1e4, max: 1e4, step: 10 }
];
var d3SankeyLayoutFields = [
  ...LAYOUT_FIELDS3.map(withGroup11("Layout")),
  ...POSITION_FIELDS2.map(withGroup11("Position"))
];

// src/editors/layouts/d3-sankey-layout/mapping.ts
function optionsToForm52(o = {}) {
  return {
    sizeWidth: o.size?.[0],
    sizeHeight: o.size?.[1],
    nodeWidth: o.nodeWidth,
    nodePadding: o.nodePadding,
    iterations: o.iterations,
    nodeAlign: o.nodeAlign,
    centerX: o.center?.x,
    centerY: o.center?.y
  };
}
function formToOptions52(f) {
  const out = {};
  if (f.nodeWidth !== void 0) out.nodeWidth = f.nodeWidth;
  if (f.nodePadding !== void 0) out.nodePadding = f.nodePadding;
  if (f.iterations !== void 0) out.iterations = f.iterations;
  if (f.nodeAlign !== void 0) out.nodeAlign = f.nodeAlign;
  if (f.sizeWidth !== void 0 && f.sizeHeight !== void 0) {
    out.size = [f.sizeWidth, f.sizeHeight];
  }
  if (f.centerX !== void 0 || f.centerY !== void 0) {
    out.center = {
      ...f.centerX !== void 0 ? { x: f.centerX } : {},
      ...f.centerY !== void 0 ? { y: f.centerY } : {}
    };
  }
  return out;
}

// src/editors/layouts/geometric-layout/fields.ts
var MODE_FIELD2 = {
  name: "mode",
  type: "select",
  label: "Mode",
  options: [
    { value: "grid", label: "Grid" },
    { value: "snake", label: "Snake" },
    { value: "circular", label: "Circular" }
  ]
};
var GRID_FIELDS = [
  { name: "columns", type: "number", label: "Columns", min: 1, max: 200, step: 1, description: "Default \u2308\u221An\u2309 (a square-ish block)." },
  { name: "columnGap", type: "number", label: "Column gap", min: 0, max: 500, step: 1 },
  { name: "rowGap", type: "number", label: "Row gap", min: 0, max: 500, step: 1 }
];
var CIRCULAR_FIELDS = [
  { name: "radius", type: "number", label: "Radius", min: 0, max: 5e3, step: 10, description: "Default: auto from node count + spacing." },
  { name: "nodeSpacing", type: "number", label: "Node spacing", min: 1, max: 500, step: 1, description: "Arc spacing used to auto-derive radius." },
  { name: "startAngle", type: "number", label: "Start angle", min: -6.2832, max: 6.2832, step: 0.0873, description: "First node angle, in radians. Default -\u03C0/2 (12 o\u2019clock)." },
  { name: "clockwise", type: "boolean", label: "Clockwise" }
];
var POSITION_FIELDS3 = [
  { name: "centerX", type: "number", label: "Center X", min: -1e4, max: 1e4, step: 10 },
  { name: "centerY", type: "number", label: "Center Y", min: -1e4, max: 1e4, step: 10 }
];
var GROUP_FIELDS3 = [
  {
    name: "includeGroups",
    type: "boolean",
    label: "Nest groups",
    description: "Lay each group out among its own members, then place the whole group as one box."
  }
];
var TRANSITION_FIELDS3 = [
  { name: "transition", type: "boolean", label: "Animate", description: "Glide nodes to their new positions instead of snapping." },
  { name: "transitionEase", type: "text", label: "Ease", placeholder: "e.g. cubic-in-out" }
];
var withGroup12 = (group) => (f) => ({ ...f, group });
function modeFields2(mode) {
  const perMode = mode === "circular" ? CIRCULAR_FIELDS : GRID_FIELDS;
  return [MODE_FIELD2, ...perMode];
}
function geometricLayoutFields(values = {}) {
  return [
    ...modeFields2(values.mode).map(withGroup12("Layout")),
    ...POSITION_FIELDS3.map(withGroup12("Position")),
    ...GROUP_FIELDS3.map(withGroup12("Groups")),
    ...TRANSITION_FIELDS3.map(withGroup12("Transition"))
  ];
}

// src/editors/layouts/geometric-layout/mapping.ts
function optionsToForm53(o = {}) {
  return {
    mode: o.mode,
    columns: o.columns,
    columnGap: o.columnGap,
    rowGap: o.rowGap,
    radius: o.radius,
    nodeSpacing: o.nodeSpacing,
    startAngle: o.startAngle,
    clockwise: o.clockwise,
    centerX: o.center?.x,
    centerY: o.center?.y,
    includeGroups: o.includeGroups,
    transition: o.transition,
    transitionEase: o.transitionEase
  };
}
function formToOptions53(f) {
  const out = {};
  if (f.mode !== void 0) out.mode = f.mode;
  if (f.columns !== void 0) out.columns = f.columns;
  if (f.columnGap !== void 0) out.columnGap = f.columnGap;
  if (f.rowGap !== void 0) out.rowGap = f.rowGap;
  if (f.radius !== void 0) out.radius = f.radius;
  if (f.nodeSpacing !== void 0) out.nodeSpacing = f.nodeSpacing;
  if (f.startAngle !== void 0) out.startAngle = f.startAngle;
  if (f.clockwise !== void 0) out.clockwise = f.clockwise;
  if (f.includeGroups !== void 0) out.includeGroups = f.includeGroups;
  if (f.transition !== void 0) out.transition = f.transition;
  if (f.transitionEase) out.transitionEase = f.transitionEase;
  if (f.centerX !== void 0 || f.centerY !== void 0) {
    out.center = {
      ...f.centerX !== void 0 ? { x: f.centerX } : {},
      ...f.centerY !== void 0 ? { y: f.centerY } : {}
    };
  }
  return out;
}

// src/editor-panels/canvas-settings/registry.ts
var DEFAULT_CANVAS_SETTINGS_SCHEMAS = {
  // Layers
  "background-layer": { section: "layers", typeLabel: "Background Layer", fields: backgroundLayerFields, toForm: optionsToForm, toOptions: formToOptions },
  "dev-info-layer": { section: "layers", typeLabel: "Dev Info Layer", fields: devInfoLayerFields, toForm: optionsToForm2, toOptions: formToOptions2 },
  "minimap-layer": { section: "layers", typeLabel: "Mini-map Layer", fields: miniMapLayerFields, toForm: optionsToForm3, toOptions: formToOptions3 },
  "graph-legend-layer": { section: "layers", typeLabel: "Graph Legend Layer", fields: graphLegendLayerFields, toForm: optionsToForm4, toOptions: formToOptions4 },
  "density-contour-fill-layer": { section: "layers", typeLabel: "Density Contour Fill", fields: densityContourFillLayerFields, toForm: optionsToForm5, toOptions: formToOptions5 },
  "density-contour-stroke-layer": { section: "layers", typeLabel: "Density Contour Stroke", fields: densityContourStrokeLayerFields, toForm: optionsToForm6, toOptions: formToOptions6 },
  "bubble-sets-layer": { section: "layers", typeLabel: "Bubble Sets Layer", fields: bubbleSetsLayerFields, toForm: optionsToForm7, toOptions: formToOptions7 },
  "map-layer": { section: "layers", typeLabel: "Map Layer", fields: mapLayerFields, toForm: optionsToForm8, toOptions: formToOptions8 },
  // Behaviours
  "drag-pan": { section: "behaviours", typeLabel: "Drag Pan", fields: dragPanFields, toForm: optionsToForm9, toOptions: formToOptions9 },
  "pinch-zoom": { section: "behaviours", typeLabel: "Pinch Zoom", fields: pinchZoomFields, toForm: optionsToForm10, toOptions: formToOptions10 },
  "keyboard-camera": { section: "behaviours", typeLabel: "Keyboard Camera", fields: keyboardCameraFields, toForm: optionsToForm11, toOptions: formToOptions11 },
  "keyboard-shortcuts": { section: "behaviours", typeLabel: "Keyboard Shortcuts", fields: keyboardShortcutsFields, toForm: optionsToForm12, toOptions: formToOptions12 },
  "wheel-zoom": { section: "behaviours", typeLabel: "Wheel Zoom", fields: wheelZoomFields, toForm: optionsToForm13, toOptions: formToOptions13 },
  "drag-shape": { section: "behaviours", typeLabel: "Drag Shape", fields: dragShapeFields, toForm: optionsToForm14, toOptions: formToOptions14 },
  "drag-node": { section: "behaviours", typeLabel: "Drag Node", fields: dragNodeFields, toForm: optionsToForm15, toOptions: formToOptions15 },
  "hover-activate": { section: "behaviours", typeLabel: "Hover Activate", fields: hoverActivateFields, toForm: optionsToForm16, toOptions: formToOptions16 },
  "click-select": { section: "behaviours", typeLabel: "Click Select", fields: clickSelectFields, toForm: optionsToForm17, toOptions: formToOptions17 },
  "click-inspect": { section: "behaviours", typeLabel: "Click Inspect", fields: clickInspectFields, toForm: optionsToForm18, toOptions: formToOptions18 },
  focus: { section: "behaviours", typeLabel: "Focus", fields: focusFields, toForm: optionsToForm19, toOptions: formToOptions19 },
  "click-view": { section: "behaviours", typeLabel: "Click View", fields: clickViewFields, toForm: optionsToForm20, toOptions: formToOptions20 },
  "hover-element-preview": { section: "behaviours", typeLabel: "Hover Preview", fields: hoverElementPreviewFields, toForm: optionsToForm21, toOptions: formToOptions21 },
  "brush-select": { section: "behaviours", typeLabel: "Brush Select", fields: brushSelectFields, toForm: optionsToForm22, toOptions: formToOptions22 },
  "lasso-select": { section: "behaviours", typeLabel: "Lasso Select", fields: lassoSelectFields, toForm: optionsToForm23, toOptions: formToOptions23 },
  "create-node": { section: "behaviours", typeLabel: "Create Node", fields: createNodeFields, toForm: optionsToForm24, toOptions: formToOptions24 },
  "draw-edge": { section: "behaviours", typeLabel: "Draw Edge", fields: drawEdgeFields, toForm: optionsToForm25, toOptions: formToOptions25 },
  "erase": { section: "behaviours", typeLabel: "Erase", fields: eraseFields, toForm: optionsToForm26, toOptions: formToOptions26 },
  "node-resize": { section: "behaviours", typeLabel: "Node Resize", fields: nodeResizeFields, toForm: optionsToForm27, toOptions: formToOptions27 },
  "collapse-expand": { section: "behaviours", typeLabel: "Collapse / Expand", fields: collapseExpandFields, toForm: optionsToForm28, toOptions: formToOptions28 },
  "color-by": { section: "behaviours", typeLabel: "Color by", fields: colorByFields, toForm: optionsToForm29, toOptions: formToOptions29 },
  "theme": { section: "behaviours", typeLabel: "Theme", fields: themeFields, toForm: optionsToForm30, toOptions: formToOptions30 },
  "degree-size": { section: "behaviours", typeLabel: "Degree Size", fields: nodeCentralityFields, toForm: optionsToForm32, toOptions: formToOptions32 },
  "fisheye": { section: "behaviours", typeLabel: "Fisheye Lens", fields: fisheyeFields, toForm: optionsToForm31, toOptions: formToOptions31 },
  "context-menu": { section: "behaviours", typeLabel: "Context Menu", fields: contextMenuFields, toForm: optionsToForm33, toOptions: formToOptions33 },
  "label-resolution-lod": { section: "behaviours", typeLabel: "Label Resolution LOD", fields: textResolutionLodFields, toForm: optionsToForm34, toOptions: formToOptions34 },
  "node-size-lod": { section: "behaviours", typeLabel: "Node Size LOD", fields: nodeScaleLodFields, toForm: optionsToForm35, toOptions: formToOptions35 },
  "edge-size-lod": { section: "behaviours", typeLabel: "Edge Size LOD", fields: edgeScaleLodFields, toForm: optionsToForm36, toOptions: formToOptions36 },
  "node-label-lod": { section: "behaviours", typeLabel: "Node Label LOD", fields: nodeLabelLODFields, toForm: labelLodOptionsToForm, toOptions: labelLodFormToOptions },
  "edge-label-lod": { section: "behaviours", typeLabel: "Edge Label LOD", fields: edgeLabelLODFields, toForm: labelLodOptionsToForm, toOptions: labelLodFormToOptions },
  "icon-lod": { section: "behaviours", typeLabel: "Icon LOD", fields: contentLODFields, toForm: optionsToForm39, toOptions: formToOptions39 },
  "image-lod": { section: "behaviours", typeLabel: "Image LOD", fields: contentLODFields, toForm: optionsToForm39, toOptions: formToOptions39 },
  "edge-lod": { section: "behaviours", typeLabel: "Edge Thinning LOD", fields: edgeLODFields, toForm: optionsToForm40, toOptions: formToOptions40 },
  "parallel-edge": { section: "behaviours", typeLabel: "Parallel Edge", fields: parallelEdgeFields, toForm: optionsToForm37, toOptions: formToOptions37 },
  "draw-geo-feature": { section: "behaviours", typeLabel: "Draw Geo Feature", fields: drawGeoFeatureFields, toForm: optionsToForm42, toOptions: formToOptions42 },
  "measure": { section: "behaviours", typeLabel: "Measure", fields: measureFields, toForm: optionsToForm43, toOptions: formToOptions43 },
  "area-query": { section: "behaviours", typeLabel: "Area Query", fields: areaQueryFields, toForm: optionsToForm44, toOptions: formToOptions44 },
  "tracking": { section: "behaviours", typeLabel: "Tracking", fields: trackingFields, toForm: optionsToForm41, toOptions: formToOptions41 },
  "geo-features-layer": { section: "layers", typeLabel: "Geo Features Layer", fields: geoFeaturesLayerFields, toForm: optionsToForm45, toOptions: formToOptions45 },
  "trails-layer": { section: "layers", typeLabel: "Trails Layer", fields: trailsLayerFields, toForm: optionsToForm46, toOptions: formToOptions46 },
  "lanes-layer": { section: "layers", typeLabel: "Lanes Layer", fields: lanesLayerFields, toForm: optionsToForm47, toOptions: formToOptions47 },
  "label-collision": { section: "behaviours", typeLabel: "Label Collision", fields: labelCollisionFields, toForm: optionsToForm48, toOptions: formToOptions48 },
  "entrance": { section: "behaviours", typeLabel: "Entrance", fields: entranceFields, toForm: optionsToForm38, toOptions: formToOptions38 },
  // Layouts
  "d3-force-layout": { section: "layouts", typeLabel: "D3 Force", fields: d3ForceLayoutFields, toForm: optionsToForm49, toOptions: formToOptions49 },
  "elk-layout": { section: "layouts", typeLabel: "ELK", fields: elkLayoutFields, toForm: optionsToForm50, toOptions: formToOptions50 },
  "d3-hierarchy-layout": { section: "layouts", typeLabel: "D3 Hierarchy", fields: d3HierarchyLayoutFields, toForm: optionsToForm51, toOptions: formToOptions51 },
  "d3-sankey-layout": { section: "layouts", typeLabel: "D3 Sankey", fields: d3SankeyLayoutFields, toForm: optionsToForm52, toOptions: formToOptions52 },
  "geometric-layout": { section: "layouts", typeLabel: "Geometric", fields: geometricLayoutFields, toForm: optionsToForm53, toOptions: formToOptions53 }
};
var selectDefinition = (s) => s.definition;
function readOptions2(instance) {
  const getOptions = instance.getOptions;
  if (typeof getOptions === "function") {
    const opts = getOptions.call(instance);
    if (opts && typeof opts === "object") return { ...opts };
  }
  const options = instance.options;
  if (options && typeof options === "object") return { ...options };
  return {};
}
var defaultResolveKind = (instance) => instance.kind ?? instance.constructor?.name;
var TOOLBARS_LABEL = "Toolbars";
var SECTIONS = [
  { id: "layers", label: "Layers" },
  { id: "behaviours", label: "Behaviours" },
  { id: "layouts", label: "Layouts" }
];
var CHEVRON_RIGHT = "[&>svg]:-rotate-90 [&[data-state=open]>svg]:rotate-0";
function resolve(fields, values) {
  return typeof fields === "function" ? fields(values) : fields;
}
function instanceHaystack(instance, entry) {
  const parts = [instance.id, instance.typeLabel ?? entry?.typeLabel ?? instance.kind];
  for (const f of resolve(entry?.fields ?? [], {})) {
    parts.push(f.name, f.label ?? "", f.description ?? "", f.group ?? "");
    for (const o of f.options ?? []) parts.push(o.label, String(o.value));
  }
  return parts.join(" ").toLowerCase();
}
function deriveDefaults(fields) {
  const out = {};
  for (const f of fields) {
    if (f.defaultValue !== void 0) {
      out[f.name] = f.defaultValue;
      continue;
    }
    switch (f.type) {
      case "boolean":
      case "checkbox":
        out[f.name] = false;
        break;
      case "number":
        out[f.name] = f.min ?? 0;
        break;
      case "select":
      case "radio":
        out[f.name] = f.options?.[0]?.value ?? "";
        break;
      case "color":
        out[f.name] = f.presetColors?.[0]?.value ?? "#64748b";
        break;
      default:
        out[f.name] = "";
    }
  }
  return out;
}
function seedValues(entry, settings) {
  const base = deriveDefaults(resolve(entry.fields, {}));
  const mapped = entry.toForm(settings ?? {});
  for (const [k, v] of Object.entries(mapped)) if (v !== void 0) base[k] = v;
  return base;
}
function InstanceEditor({
  entry,
  instance,
  applyMode,
  onChange
}) {
  const initial = useMemo(() => seedValues(entry, instance.settings), [entry, instance.settings]);
  const form = useForm({ defaultValues: { opts: initial } });
  const values = form.watch("opts");
  const lastMappedRef = useRef(
    entry.toOptions(initial)
  );
  const emit = () => {
    const mapped = entry.toOptions(form.getValues("opts"));
    const last = lastMappedRef.current;
    const patch = {};
    for (const key of Object.keys(mapped)) {
      if (JSON.stringify(mapped[key]) !== JSON.stringify(last[key])) patch[key] = mapped[key];
    }
    lastMappedRef.current = mapped;
    if (Object.keys(patch).length > 0) onChange?.(patch);
  };
  const emitRef = useRef(emit);
  emitRef.current = emit;
  useEffect(() => {
    if (applyMode !== "live") return;
    const sub = form.watch((_v, { name }) => {
      if (!name) return;
      emitRef.current();
    });
    return () => sub.unsubscribe();
  }, [form, applyMode]);
  const fields = resolve(entry.fields, values ?? {}).map((f) => ({
    ...f,
    description: void 0,
    group: void 0
  }));
  if (fields.length === 0) {
    return /* @__PURE__ */ jsx("p", { className: "px-3 py-2 text-sm italic text-muted-foreground", children: "No settings for this instance." });
  }
  return /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-2", children: [
    /* @__PURE__ */ jsx(
      SettingsPanel,
      {
        form,
        name: "opts",
        fields,
        labelPosition: "top",
        size: "sm",
        columns: 2,
        className: "border-0 bg-transparent shadow-none",
        contentClassName: "max-h-none overflow-visible p-3"
      }
    ),
    applyMode === "manual" && /* @__PURE__ */ jsx("div", { className: "flex justify-end px-3 pb-2", children: /* @__PURE__ */ jsx(Button, { size: "sm", onClick: emit, children: "Apply" }) })
  ] });
}
function CanvasSettingsEditorPanel({ canvas, className, ...rest }) {
  if (!canvas) {
    return /* @__PURE__ */ jsx(Card, { className: cn("flex h-full w-full items-center justify-center", className), children: /* @__PURE__ */ jsx("p", { className: "p-4 text-base text-muted-foreground", children: "Failed to load \u2014 no canvas." }) });
  }
  return /* @__PURE__ */ jsx(CanvasSettingsEditorPanelContent, { canvas, className, ...rest });
}
function CanvasSettingsEditorPanelContent({
  canvas,
  className,
  resolveKind = defaultResolveKind,
  schemas = DEFAULT_CANVAS_SETTINGS_SCHEMAS,
  applyMode = "live",
  title = "Canvas Settings",
  showToolbars = true
}) {
  const config = useStore(canvas.store.view, selectDefinition);
  const update = useCallback((patch, action) => canvas.update(patch, action), [canvas]);
  const resolveKindRef = useRef(resolveKind);
  resolveKindRef.current = resolveKind;
  const [instances, setInstances] = useState({ layers: [], behaviours: [], layouts: [] });
  useEffect(() => {
    const map = (list) => list.map((i) => ({ id: i.id, kind: resolveKindRef.current(i), inst: i }));
    const read = () => setInstances({
      layers: map(canvas.layers.list()),
      behaviours: map(canvas.behaviours.list()),
      layouts: map(canvas.layouts.list())
    });
    read();
    const offs = [
      canvas.events.on("scene:layer:add", read),
      canvas.events.on("scene:layer:remove", read),
      canvas.events.on("scene:behaviour:register", read),
      canvas.events.on("scene:behaviour:unregister", read),
      canvas.events.on("scene:layout:add", read),
      canvas.events.on("scene:layout:remove", read)
    ];
    return () => {
      for (const off of offs) off();
    };
  }, [canvas]);
  const definition = useMemo(() => {
    const build = (list, bag, withEnabled) => list.map(({ id, kind, inst }) => {
      const stored = bag?.[id];
      return {
        id,
        kind: kind ?? inst.constructor.name,
        settings: { ...readOptions2(inst), ...stored ?? {} },
        ...withEnabled ? {
          enabled: stored?.enabled ?? inst.enabled
        } : {}
      };
    });
    return {
      layers: build(instances.layers, config.layers, false),
      behaviours: build(instances.behaviours, config.behaviours, true),
      layouts: build(instances.layouts, config.layouts, false),
      activeLayoutId: config.activeLayout ?? void 0
    };
  }, [instances, config]);
  const applyChange = (section, id, patch) => update({ [section]: { [id]: patch } }, `edit:settings:${section}:${id}`);
  const applyToggle = (section, id, enabled) => update({ [section]: { [id]: { enabled } } }, `edit:settings:${section}:${id}:enabled`);
  const applyActiveLayout = (id) => update({ activeLayout: id }, "edit:settings:active-layout");
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const [openRows, setOpenRows] = useState({});
  const instancesBySection = {
    layers: definition.layers ?? [],
    behaviours: definition.behaviours ?? [],
    layouts: definition.layouts ?? []
  };
  const toolbarsMatch = showToolbars && (q === "" || TOOLBARS_LABEL.toLowerCase().includes(q));
  const noMatches = q !== "" && !toolbarsMatch && !SECTIONS.some(
    (s) => s.label.toLowerCase().includes(q) || instancesBySection[s.id].some(
      (inst) => instanceHaystack(inst, schemas[inst.kind]).includes(q)
    )
  );
  const renderSectionItems = (sectionId, items) => items.length === 0 ? /* @__PURE__ */ jsx("p", { className: "px-2 py-1 text-sm italic text-muted-foreground", children: "None registered" }) : (
    // One expandable instance per row, with a tree-style indentation guide line.
    /* @__PURE__ */ jsx("div", { className: "ml-2 border-l pl-2", children: /* @__PURE__ */ jsx(
      Accordion,
      {
        type: "multiple",
        value: openRows[sectionId] ?? [],
        onValueChange: (v) => setOpenRows((s) => ({ ...s, [sectionId]: v })),
        children: items.map((inst) => {
          const entry = schemas[inst.kind];
          const rowValue = `${sectionId}:${inst.id}`;
          const toggleable = sectionId !== "layouts" && inst.enabled !== void 0;
          const rowOff = toggleable && inst.enabled === false;
          const isActive = sectionId === "layouts" && inst.id === definition.activeLayoutId;
          return /* @__PURE__ */ jsxs(AccordionItem, { value: rowValue, className: "last:border-b-0", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
              toggleable && /* @__PURE__ */ jsx(
                Switch,
                {
                  checked: inst.enabled !== false,
                  onCheckedChange: (v) => {
                    applyToggle(sectionId, inst.id, v);
                    if (!v)
                      setOpenRows((s) => ({
                        ...s,
                        [sectionId]: (s[sectionId] ?? []).filter((val) => val !== rowValue)
                      }));
                  },
                  "aria-label": `Toggle ${inst.id}`,
                  className: "ml-1 shrink-0"
                }
              ),
              /* @__PURE__ */ jsx("div", { className: "min-w-0 flex-1", children: /* @__PURE__ */ jsx(
                AccordionTrigger,
                {
                  disabled: rowOff,
                  className: cn("py-2 hover:no-underline", CHEVRON_RIGHT, rowOff && "opacity-50"),
                  children: /* @__PURE__ */ jsxs("span", { className: "flex min-w-0 items-center gap-2", children: [
                    /* @__PURE__ */ jsx("span", { className: "truncate font-medium", children: inst.id }),
                    /* @__PURE__ */ jsx("span", { className: "truncate text-sm text-muted-foreground", children: inst.typeLabel ?? entry?.typeLabel ?? inst.kind }),
                    isActive && /* @__PURE__ */ jsx(Badge, { variant: "secondary", className: "px-1.5 py-0 text-[10px]", children: "active" }),
                    !entry && /* @__PURE__ */ jsx(Badge, { variant: "outline", className: "px-1.5 py-0 text-[10px] opacity-60", children: "no editor" })
                  ] })
                }
              ) })
            ] }),
            /* @__PURE__ */ jsx(AccordionContent, { className: "p-0", children: /* @__PURE__ */ jsxs("div", { className: "ml-2 border-l pl-2", children: [
              sectionId === "layouts" && !isActive && /* @__PURE__ */ jsx("div", { className: "px-3 pt-2", children: /* @__PURE__ */ jsx(Button, { size: "sm", variant: "outline", onClick: () => applyActiveLayout(inst.id), children: "Make active" }) }),
              entry ? /* @__PURE__ */ jsx(
                InstanceEditor,
                {
                  entry,
                  instance: inst,
                  applyMode,
                  onChange: (patch) => applyChange(sectionId, inst.id, patch)
                }
              ) : /* @__PURE__ */ jsxs("p", { className: "px-3 py-2 text-sm italic text-muted-foreground", children: [
                "No settings editor registered for ",
                inst.kind,
                "."
              ] })
            ] }) })
          ] }, inst.id);
        })
      }
    ) })
  );
  const sections = SECTIONS.map((section) => {
    const sectionMatches = q !== "" && section.label.toLowerCase().includes(q);
    const items = instancesBySection[section.id].filter(
      (inst) => !q || sectionMatches || instanceHaystack(inst, schemas[inst.kind]).includes(q)
    );
    return { section, items };
  }).filter(({ items }) => !q || items.length > 0).map(({ section, items }) => ({
    id: section.id,
    title: /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground", children: [
      section.label,
      /* @__PURE__ */ jsx(Badge, { variant: "secondary", className: "px-1.5 py-0 text-[10px]", children: instancesBySection[section.id].length })
    ] }),
    content: renderSectionItems(section.id, items)
  }));
  if (toolbarsMatch) {
    sections.push({
      id: "toolbars",
      title: /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground", children: [
        TOOLBARS_LABEL,
        /* @__PURE__ */ jsx(Badge, { variant: "secondary", className: "px-1.5 py-0 text-[10px]", children: Object.keys(config.toolbars ?? {}).length })
      ] }),
      content: /* @__PURE__ */ jsx(ToolbarsEditor, { canvas })
    });
  }
  return (
    // `PanelStack` fills its parent's height, so the card is a full-height flex
    // column and the stack takes the remaining space under the title + search.
    /* @__PURE__ */ jsx(Card, { className: cn("flex h-full w-full flex-col", className), children: /* @__PURE__ */ jsxs(CardContent, { className: "flex min-h-0 flex-1 flex-col gap-1 p-2", children: [
      title != null && /* @__PURE__ */ jsx("h2", { className: "px-1 py-1 text-base font-semibold", children: title }),
      /* @__PURE__ */ jsxs("div", { className: "relative mb-1 px-1", children: [
        /* @__PURE__ */ jsx(Search, { className: "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }),
        /* @__PURE__ */ jsx(
          Input,
          {
            value: query,
            onChange: (e) => setQuery(e.target.value),
            placeholder: "Search settings\u2026",
            className: "h-8 pl-8"
          }
        )
      ] }),
      noMatches ? /* @__PURE__ */ jsxs("p", { className: "px-2 py-6 text-center text-base italic text-muted-foreground", children: [
        "No settings match \u201C",
        query.trim(),
        "\u201D."
      ] }) : (
        // Folders: Layers / Behaviours / Layouts — a resizable, collapsible stack.
        /* @__PURE__ */ jsx("div", { className: "min-h-0 flex-1", children: /* @__PURE__ */ jsx(PanelStack, { sections }) })
      )
    ] }) })
  );
}
function isSafeImageSrc2(s) {
  const t = s.trim();
  return /^data:image\//i.test(t) || /^https:\/\//i.test(t);
}
function PreviewRow({ label, value, mono }) {
  return /* @__PURE__ */ jsxs("div", { className: "flex justify-between gap-3 text-sm", children: [
    /* @__PURE__ */ jsx("span", { className: "shrink-0 text-muted-foreground", children: label }),
    /* @__PURE__ */ jsx("span", { className: cn("truncate text-right text-foreground", mono && "font-mono"), title: value, children: value })
  ] });
}
function NodePreviewCard({
  image,
  imageSize = 40,
  title,
  subtitle,
  tags,
  rows,
  className
}) {
  return /* @__PURE__ */ jsxs(Card, { className: cn("w-72 shadow-xl", className), children: [
    /* @__PURE__ */ jsxs(CardHeader, { className: "space-y-2", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-3", children: [
        image && isSafeImageSrc2(image) ? /* @__PURE__ */ jsx(
          "img",
          {
            src: image,
            alt: "",
            style: { width: imageSize, height: imageSize },
            className: "shrink-0 rounded-md bg-muted object-cover",
            onError: (e) => {
              e.currentTarget.style.display = "none";
            }
          }
        ) : null,
        /* @__PURE__ */ jsxs("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsx(CardTitle, { className: "truncate text-base leading-tight", children: title }),
          subtitle ? /* @__PURE__ */ jsx("p", { className: "mt-1 line-clamp-2 text-sm text-muted-foreground", children: subtitle }) : null
        ] })
      ] }),
      tags && tags.length > 0 ? /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-1", children: tags.map((t) => /* @__PURE__ */ jsx(Badge, { variant: "secondary", children: t }, t)) }) : null
    ] }),
    rows && rows.length > 0 ? /* @__PURE__ */ jsxs(CardContent, { className: "space-y-2", children: [
      /* @__PURE__ */ jsx(Separator, {}),
      rows.map((r) => /* @__PURE__ */ jsx(PreviewRow, { ...r }, r.label))
    ] }) : null
  ] });
}
function EdgePreviewCard({ badge, title, subtitle, rows, className }) {
  return /* @__PURE__ */ jsxs(Card, { className: cn("w-72 shadow-xl", className), children: [
    /* @__PURE__ */ jsxs(CardHeader, { className: "space-y-1.5", children: [
      badge ? /* @__PURE__ */ jsx(Badge, { className: "w-fit font-mono text-[10px]", children: badge }) : null,
      /* @__PURE__ */ jsx(CardTitle, { className: "text-base", children: title }),
      subtitle ? /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: subtitle }) : null
    ] }),
    rows && rows.length > 0 ? /* @__PURE__ */ jsxs(CardContent, { className: "space-y-2", children: [
      /* @__PURE__ */ jsx(Separator, {}),
      rows.map((r) => /* @__PURE__ */ jsx(PreviewRow, { ...r }, r.label))
    ] }) : null
  ] });
}
function PlaybookViewPanel({ canvas, className, ...rest }) {
  const fromContext = useContext(CanvasContext);
  const resolved = canvas === void 0 ? fromContext : canvas;
  if (!resolved) {
    return /* @__PURE__ */ jsx(Card, { className: cn("flex h-full w-full items-center justify-center", className), children: /* @__PURE__ */ jsx("p", { className: "text-muted-foreground p-4 text-base", children: "No canvas yet." }) });
  }
  return /* @__PURE__ */ jsx(PlaybookViewPanelContent, { canvas: resolved, className, ...rest });
}
function hasWork(step) {
  return step.data !== void 0 || step.settings !== void 0 || step.view !== void 0;
}
function PlaybookViewPanelContent({
  canvas,
  showSaveStep = true,
  showCopyJson = true,
  playEvery,
  className
}) {
  const { stepper, playbook: script } = usePlaybookStepper(canvas, { playEvery });
  const { playbook, title, steps, current, index } = script;
  const { canNext, busy } = stepper;
  const entries = useHistoryEntries(void 0, canvas);
  const unsaved = entries.length > 0 && entries[entries.length - 1].stepId === void 0;
  const [failed, setError] = useState(null);
  const error = stepper.error ?? failed;
  const [draft, setDraft] = useState("");
  const [copied, setCopied] = useState(false);
  const saveStep = useCallback(() => {
    const stepTitle = draft.trim() || `Step ${steps.length + 1}`;
    const step = canvas.history.sinceLastStep(stepTitle);
    setError(null);
    if (!hasWork(step)) {
      setError("Nothing to save: the work since the last step changes nothing.");
      return;
    }
    try {
      playbook.addStep(step);
      setDraft("");
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    }
  }, [canvas, playbook, draft, steps.length]);
  const copyJson = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(playbook.toJSON(), null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      setError(`Copy failed: ${err instanceof Error ? err.message : String(err)}`);
    }
  }, [playbook]);
  return /* @__PURE__ */ jsxs("div", { className: cn("flex h-full flex-col gap-2 overflow-hidden p-2 text-base", className), children: [
    /* @__PURE__ */ jsx("span", { className: "truncate font-medium", children: title }),
    /* @__PURE__ */ jsxs("div", { className: "bg-muted/40 flex flex-col gap-1 rounded-md p-2", children: [
      /* @__PURE__ */ jsx("span", { className: "font-medium", children: current ? current.title : "Start" }),
      current?.narration ? /* @__PURE__ */ jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: current.narration }) : !current && /* @__PURE__ */ jsx("p", { className: "text-muted-foreground text-sm", children: "Before the first step." })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1", children: [
      /* @__PURE__ */ jsx(StepperControls, { stepper }),
      showCopyJson && /* @__PURE__ */ jsxs(Button, { variant: "ghost", size: "sm", className: "ml-auto", onClick: () => void copyJson(), title: "Copy the playbook as JSON", children: [
        /* @__PURE__ */ jsx(Copy, { className: "size-4" }),
        " ",
        copied ? "Copied" : "JSON"
      ] })
    ] }),
    error && /* @__PURE__ */ jsx("p", { className: "text-destructive text-sm", children: error }),
    /* @__PURE__ */ jsx(Separator, {}),
    /* @__PURE__ */ jsxs("ol", { className: "flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto", children: [
      steps.map((step, i) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs(
        Button,
        {
          variant: "ghost",
          size: "sm",
          "aria-current": i === index ? "step" : void 0,
          onClick: () => {
            if (i !== index) void stepper.goTo(i);
          },
          className: cn(
            "h-auto w-full justify-start gap-2 px-2 py-1 text-left font-normal",
            i === index && ACTIVE_CLASS,
            i > index && "text-muted-foreground"
          ),
          children: [
            /* @__PURE__ */ jsx("span", { className: "w-5 shrink-0 text-right text-sm tabular-nums", children: i + 1 }),
            /* @__PURE__ */ jsx("span", { className: "min-w-0 flex-1 truncate", children: step.title }),
            step.actor && /* @__PURE__ */ jsx(Badge, { variant: "outline", className: "shrink-0 px-1.5 py-0 text-[10px]", children: step.actor })
          ]
        }
      ) }, step.id)),
      steps.length === 0 && /* @__PURE__ */ jsx("li", { className: "text-muted-foreground px-2 text-sm", children: "No steps yet." })
    ] }),
    showSaveStep && /* @__PURE__ */ jsxs(Fragment$1, { children: [
      /* @__PURE__ */ jsx(Separator, {}),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1", children: [
        /* @__PURE__ */ jsx(
          Input,
          {
            value: draft,
            onChange: (e) => setDraft(e.target.value),
            onKeyDown: (e) => {
              if (e.key === "Enter" && unsaved && !canNext && !busy) saveStep();
            },
            placeholder: `Step ${steps.length + 1}`,
            className: "h-8 text-sm"
          }
        ),
        /* @__PURE__ */ jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            disabled: busy || !unsaved || canNext,
            onClick: saveStep,
            title: canNext ? "Go to the last step to save your work as a step" : "Save the work since the last step as a step",
            children: [
              /* @__PURE__ */ jsx(Plus, { className: "size-4" }),
              " Save as step"
            ]
          }
        )
      ] })
    ] })
  ] });
}
function PlaybookPresenter({ canvas, className, ...rest }) {
  const fromContext = useContext(CanvasContext);
  const resolved = canvas === void 0 ? fromContext : canvas;
  if (!resolved) {
    return /* @__PURE__ */ jsx(Card, { className: cn("flex items-center justify-center p-3", className), children: /* @__PURE__ */ jsx("p", { className: "text-muted-foreground", children: "No canvas yet." }) });
  }
  return /* @__PURE__ */ jsx(PlaybookPresenterContent, { canvas: resolved, className, ...rest });
}
function PlaybookPresenterContent({
  canvas,
  showDots = true,
  className,
  variant = "deck",
  playEvery,
  onClose,
  renderTitleIcon,
  narrationIcon
}) {
  const { stepper, playbook } = usePlaybookStepper(canvas, { playEvery });
  const { steps } = playbook;
  return /* @__PURE__ */ jsx(
    Presenter,
    {
      stepper,
      steps: steps.map((s) => ({ id: s.id, title: s.title, narration: s.narration })),
      variant,
      showDots,
      onClose,
      label: "Playbook presenter",
      renderTitleIcon: renderTitleIcon ? (s) => renderTitleIcon(steps.find((step) => step.id === s.id)) : void 0,
      narrationIcon,
      className
    }
  );
}
var APP_LAYOUT_COMMAND = "app.layoutPresets";
var W = 340;
var EDGE = 12;
function AppLayoutPopover() {
  const canvas = useCanvas();
  const [at, setAt] = useState(null);
  const card = useLayoutPresetCards(canvas);
  const ref = useRef(null);
  const open = useRef(at);
  open.current = at;
  useEffect(
    () => canvas.commands.register(APP_LAYOUT_COMMAND, {
      label: "Layout\u2026",
      category: "Layout",
      isActive: () => open.current !== null,
      run: (_c, args) => {
        const bag = args;
        const p = bag?.target?.screen ?? bag;
        setAt(open.current ? null : { x: p?.x ?? 48, y: p?.y ?? 48 });
      }
    }),
    [canvas]
  );
  useEffect(() => canvas.commands.invalidate(), [canvas, at]);
  useEffect(() => {
    if (!at) return;
    const onDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setAt(null);
    };
    const onKey = (e) => {
      if (e.key === "Escape") setAt(null);
    };
    window.addEventListener("pointerdown", onDown, true);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onDown, true);
      window.removeEventListener("keydown", onKey);
    };
  }, [at]);
  const [place, setPlace] = useState(null);
  useLayoutEffect(() => {
    if (!at) return setPlace(null);
    const el = ref.current;
    const host = el?.offsetParent;
    if (!el || !host) return setPlace({ left: at.x, top: at.y });
    const left = Math.max(EDGE, Math.min(at.x, host.clientWidth - W - EDGE));
    const top = Math.max(EDGE, Math.min(at.y, host.clientHeight - el.offsetHeight - EDGE));
    setPlace({ left, top, maxHeight: host.clientHeight - 2 * EDGE });
  }, [at, card.label]);
  if (!at) return null;
  return /* @__PURE__ */ jsx(
    "div",
    {
      ref,
      className: "pointer-events-auto absolute z-[8]",
      style: {
        left: place?.left ?? at.x,
        top: place?.top ?? at.y,
        width: W,
        ...place?.maxHeight ? { maxHeight: place.maxHeight, overflowY: "auto" } : {},
        // Hidden for the one layout pass before it is placed.
        visibility: place ? "visible" : "hidden"
      },
      children: /* @__PURE__ */ jsx(
        FloatingPanel,
        {
          title: "Layout",
          ...card.label && card.label !== "Layout" ? { aside: card.label } : {},
          onClose: () => setAt(null),
          children: /* @__PURE__ */ jsx(
            LayoutPresetsViewPanel,
            {
              value: card.value,
              presets: card.presets,
              onChange: card.onChange,
              ...card.onRunAgain ? { onRunAgain: card.onRunAgain } : {}
            }
          )
        }
      )
    }
  );
}

// src/apps/dock.ts
var APP_EDGE = 12;
var APP_DOCK = { width: 232, minimapHeight: 116, barHeight: 32 };
var DISABLED_CLASS = "pointer-events-none opacity-50";
function buildItems2(refs, states2, labelOf2, run, opts) {
  const icons = { ...DEFAULT_TOOLBAR_ICONS, ...opts.icons };
  const seen = /* @__PURE__ */ new Map();
  const items = [];
  refs.forEach((ref, i) => {
    const state = states2[i];
    if (!state || !state.available && !opts.showUnavailable) return;
    const n = seen.get(ref.command) ?? 0;
    seen.set(ref.command, n + 1);
    const id = ref.id ?? (n === 0 ? ref.command : `${ref.command}#${n}`);
    const icon2 = state.active ? Check : ref.icon ? icons[ref.icon] : void 0;
    const base = {
      id,
      label: labelOf2(ref),
      ...icon2 ? { icon: icon2 } : {},
      ...ref.shortcut ? { shortcut: ref.shortcut } : {}
    };
    if (state.options.length > 0 && !ref.toggle) {
      const bag = ref.args && typeof ref.args === "object" ? ref.args : {};
      items.push({
        ...base,
        ...state.enabled ? {} : { className: DISABLED_CLASS },
        children: state.options.map((o) => ({
          id: `${id}:${o.value}`,
          label: o.label,
          // The option's line under its label (Detail › Cards: "A card per type"), as the dropdown draws it.
          ...o.description ? { description: o.description } : {},
          ...o.value === state.value ? { icon: Check } : o.icon && icons[o.icon] ? { icon: icons[o.icon] } : {},
          ...state.enabled ? { onClick: () => run(ref.command, { ...bag, value: o.value }) } : { className: DISABLED_CLASS }
        }))
      });
      return;
    }
    items.push(state.enabled ? { ...base, onClick: () => run(ref.command, ref.args) } : { ...base, className: DISABLED_CLASS });
  });
  return items;
}
function readStates(canvas, refs) {
  const c = canvas.commands;
  return refs.map(({ command, args }) => ({
    available: c.has(command),
    enabled: c.isEnabled(command, args),
    active: c.isActive(command, args),
    value: c.value(command, args),
    options: c.options(command, args)
  }));
}
function commandMenuItems(canvas, refs, opts = {}) {
  const labelOf2 = (ref) => ref.label ?? canvas.commands.get(ref.command)?.label ?? ref.command;
  return buildItems2(refs, readStates(canvas, refs), labelOf2, (command, args) => void canvas.commands.run(command, args), opts);
}
function useCommandMenuItems(refs, canvas, opts = {}) {
  const resolved = useResolvedCanvas(canvas);
  const { states: states2, run } = useCommandStates(refs, resolved);
  const { icons, showUnavailable } = opts;
  return useMemo(() => {
    const labelOf2 = (ref) => ref.label ?? resolved.commands.get(ref.command)?.label ?? ref.command;
    return buildItems2(refs, states2, labelOf2, (command, args) => void run(command, args), {
      ...icons ? { icons } : {},
      ...showUnavailable !== void 0 ? { showUnavailable } : {}
    });
  }, [refs, states2, run, resolved, icons, showUnavailable]);
}
var GRAPH_EXPAND_COMMAND = "graph.expand";
var GRAPH_COLLAPSE_COMMAND = "graph.collapse";
function openAppPanel(canvas, id) {
  if (canvas.commands.value(APP_PANEL_COMMAND) !== id) void canvas.commands.run(APP_PANEL_COMMAND, { value: id });
}
function openElementEditor(canvas, kind, id, isNew = false) {
  editElement(canvas, { kind, id }, { isNew });
  openAppPanel(canvas, "element");
}
function newElementId() {
  return `new-${globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2)}`;
}
var targetOf = (args) => args && typeof args === "object" ? args.target : void 0;
function useElementCommands(canvas, layerId = "graph", newId = newElementId) {
  useEffect(() => {
    if (!canvas) return;
    const offs = [
      canvas.commands.register("element.edit", {
        label: "Edit",
        category: "Edit",
        isEnabled: (_c, args) => {
          const t = targetOf(args);
          return (t?.kind === "node" || t?.kind === "edge") && !!t.id;
        },
        run: (c, args) => {
          const t = targetOf(args);
          if ((t?.kind === "node" || t?.kind === "edge") && t.id) openElementEditor(c, t.kind, t.id);
        }
      }),
      canvas.commands.register("element.add", {
        label: "Add a node here",
        category: "Edit",
        isEnabled: (c, args) => !!targetOf(args)?.world && !!c.layers.get(layerId),
        run: (c, args) => {
          const world = targetOf(args)?.world;
          const store = c.layers.get(layerId)?.store;
          if (!world || !store) return;
          const node = { id: newId(), type: UNKNOWN_TYPE, position: { x: world.x, y: world.y }, locked: true };
          store.addData({ nodes: [node], edges: [] });
          openElementEditor(c, "node", node.id, true);
        }
      })
    ];
    return () => {
      for (const off of offs) off();
    };
  }, [canvas, layerId, newId]);
}
function withAutoClose(items, close) {
  return items.map((item) => {
    const next = { ...item };
    if (item.children) next.children = withAutoClose(item.children, close);
    if (item.onClick) {
      const original = item.onClick;
      next.onClick = () => {
        original();
        close();
      };
    }
    return next;
  });
}
function GraphContextMenuRoot({
  target,
  id,
  layerId = "graph",
  enabled = true,
  zIndex,
  style,
  autoClose = true,
  state = null,
  selectTarget,
  build,
  version
}) {
  const canvas = useCanvas();
  const { menu, open, close } = useContextMenu();
  const opened = useRef(null);
  const showRef = useRef(() => {
  });
  showRef.current = (event, base) => {
    const built = build(event, base);
    const { items, header } = Array.isArray(built) ? { items: built, header: void 0 } : built;
    if (items.length === 0) {
      if (!base.refreshing) opened.current = null;
      return;
    }
    open(event.screen.x, event.screen.y, {
      items: autoClose ? withAutoClose(items, close) : items,
      ...header ? { header } : {}
    });
  };
  const show = useCallback((event, base) => showRef.current(event, base), []);
  const onContextMenu = useCallback(
    (event) => {
      const base = {
        world: event.world,
        screen: event.screen,
        canvas,
        close
      };
      if (selectTarget && target !== "canvas" && typeof event.id === "string") {
        const select2 = canvas.behaviours.get(selectTarget);
        if (select2 && !select2.isSelected(event.id)) select2.select(event.id, target === "edge" ? "connector" : "shape");
      }
      opened.current = { event, base };
      show(event, base);
    },
    [canvas, close, selectTarget, target, show]
  );
  const isOpen = menu !== null;
  useEffect(() => {
    if (!isOpen) opened.current = null;
  }, [isOpen]);
  useEffect(() => {
    const last = opened.current;
    if (version === void 0 || !last) return;
    show(last.event, { ...last.base, refreshing: true });
  }, [version, show]);
  return /* @__PURE__ */ jsxs(Fragment$1, { children: [
    /* @__PURE__ */ jsx(
      ContextMenuBehaviour,
      {
        id,
        targetLayerId: layerId,
        enabled,
        targets: [target],
        state,
        onContextMenu
      }
    ),
    menu && /* @__PURE__ */ jsx(
      ContextMenuOverlay,
      {
        x: menu.x,
        y: menu.y,
        items: menu.items.items,
        ...menu.items.header ? { header: menu.items.header } : {},
        zIndex,
        style
      }
    )
  ] });
}
var DISABLED_CLASS2 = "pointer-events-none opacity-50";
var truthy2 = (v) => v !== null && v !== void 0 && v !== false && v !== "" && v !== 0;
function fill(label, target, typeName, named) {
  const type = target.type ? typeName?.(target.type) ?? target.type : "";
  const id = target.id ?? "";
  return label.replace(/\{type\}/g, type).replace(/\{id\}/g, id).replace(/\{label\}/g, named ?? id);
}
function appMenuRows(canvas, items, mode, target, slots, typeName, named) {
  const on = (name) => !!name && canvas.commands.has(name) && truthy2(canvas.commands.value(name));
  const out = [];
  let n = 0;
  for (const item of items) {
    if (item.hidden || !inAppMode(item.modes, mode)) continue;
    if (item.when !== void 0 && !on(item.when)) continue;
    if (on(item.hiddenWhen)) continue;
    if (item.type === "divider") {
      if (out.length > 0 && !out[out.length - 1].separator) out.push({ id: `sep-${n++}`, label: "", separator: true });
      continue;
    }
    const disabled = item.disabled === true || on(item.disabledWhen);
    const shortcut = typeof item.shortcut === "string" ? item.shortcut : void 0;
    if (item.type === "command" || item.type === "toggle" || item.type === "choice") {
      const args = { ...item.args && typeof item.args === "object" ? item.args : {}, target };
      const rows = commandMenuItems(canvas, [
        {
          command: item.command,
          args,
          // The row's key, so two rows on one command (Expand · Expand out) keep apart.
          ...item.key ? { id: item.key } : {},
          // A toggle is on or off: a check, never a submenu of the command's options.
          ...item.type === "toggle" ? { toggle: true } : {},
          ...item.label ? { label: fill(item.label, target, typeName, named) } : {},
          ...shortcut ? { shortcut } : {}
        }
      ]);
      for (const row of rows) {
        const destructive = item.type === "command" && item.destructive;
        out.push({
          ...row,
          ...destructive ? { destructive: true } : {},
          ...disabled ? { onClick: void 0, className: DISABLED_CLASS2 } : {}
        });
      }
      continue;
    }
    if (item.type === "panel") {
      out.push({
        id: item.key ?? `panel-${item.panel}`,
        label: fill(item.label, target, typeName, named),
        ...shortcut ? { shortcut } : {},
        ...disabled ? { className: DISABLED_CLASS2 } : { onClick: () => openAppPanel(canvas, item.panel) }
      });
      continue;
    }
    if (item.type === "slot") {
      const rows = slots?.rows[item.slot]?.(target, { opening: slots.opening }) ?? [];
      for (const row of rows) out.push(disabled ? { ...row, onClick: void 0, disabled: true } : row);
      continue;
    }
    if (item.type === "link") {
      out.push({
        id: item.key ?? item.href,
        label: fill(item.label, target, typeName, named),
        ...disabled ? { className: DISABLED_CLASS2 } : { href: item.href }
      });
    }
  }
  while (out.length > 0 && out[out.length - 1].separator) out.pop();
  return out;
}
function presetLabel(canvas) {
  const id = canvas.store.view.getState().definition.layoutPreset?.id;
  if (!id) return void 0;
  return canvas.commands.options("layout.preset").find((o) => o.value === id)?.label ?? id;
}
function AppContextMenus({ menus, slots, version, typeName, layerId = "graph", selectBehaviourId = "click-select" }) {
  const canvas = useCanvas();
  const mode = useAppMode(canvas);
  useElementCommands(canvas, layerId);
  const lists = useMemo(
    () => ({
      canvas: menus.canvas ? catalogItems(menus.canvas) : void 0,
      node: menus.node ? catalogItems(menus.node) : void 0,
      edge: menus.edge ? catalogItems(menus.edge) : void 0,
      selection: menus.selection ? catalogItems(menus.selection) : void 0
    }),
    [menus]
  );
  const at = (base) => ({ world: { ...base.world }, screen: { ...base.screen } });
  const slotsFor = useCallback(
    (base) => slots ? { rows: slots, opening: !base.refreshing } : void 0,
    [slots]
  );
  const buildCanvas = useCallback(
    (_e, base) => lists.canvas ? {
      items: appMenuRows(canvas, lists.canvas, mode, { kind: "canvas", ...at(base) }, slotsFor(base), typeName),
      header: { title: "Board", sub: presetLabel(canvas) }
    } : [],
    [lists, canvas, mode, slotsFor, typeName]
  );
  const buildNode = useCallback(
    (e, base) => {
      const id = e.id;
      const select2 = canvas.behaviours.get(selectBehaviourId);
      const picked = select2?.getSelectedShapeIds() ?? [];
      if (lists.selection && picked.length > 1 && picked.includes(id)) {
        const edgeIds = select2?.getSelectedConnectorIds() ?? [];
        return {
          items: appMenuRows(canvas, lists.selection, mode, { kind: "selection", nodeIds: picked, edgeIds, ...at(base) }, slotsFor(base), typeName),
          header: { title: "Selection", sub: `${picked.length} nodes` }
        };
      }
      if (!lists.node) return [];
      if (select2 && !select2.isSelected(id)) {
        select2.clearSelection();
        select2.select(id, "shape");
      }
      const layer = canvas.layers.get(layerId);
      const n = layer?.store.getNode(id);
      const type = n?.type ?? "";
      const swatch = n && layer ? nodeSwatchColor(layer.resolveNodeStyle(n)) : void 0;
      const header = { title: id, sub: type && (typeName?.(type) ?? type), ...swatch ? { swatch } : {} };
      const named = n ? readableLabel(n) : void 0;
      return { items: appMenuRows(canvas, lists.node, mode, { kind: "node", id, type, ...at(base) }, slotsFor(base), typeName, named), header };
    },
    [canvas, layerId, selectBehaviourId, lists, mode, slotsFor, typeName]
  );
  const buildEdge = useCallback(
    (e, base) => {
      if (!lists.edge) return [];
      const id = e.id;
      const ed = canvas.layers.get(layerId)?.store.getEdge(id);
      const type = ed?.type ?? "";
      const title = ed ? `${ed.source} \u2192 ${ed.target}` : id;
      return {
        items: appMenuRows(canvas, lists.edge, mode, { kind: "edge", id, type, ...at(base) }, slotsFor(base), typeName),
        header: { title, sub: type && (typeName?.(type) ?? type) }
      };
    },
    [canvas, layerId, lists, mode, slotsFor, typeName]
  );
  return /* @__PURE__ */ jsxs(Fragment$1, { children: [
    lists.canvas && /* @__PURE__ */ jsx(GraphContextMenuRoot, { target: "canvas", id: "board-menu", layerId, build: buildCanvas, version }),
    (lists.node || lists.selection) && /* @__PURE__ */ jsx(GraphContextMenuRoot, { target: "node", id: "board-node-menu", layerId, build: buildNode, version }),
    lists.edge && /* @__PURE__ */ jsx(GraphContextMenuRoot, { target: "edge", id: "board-edge-menu", layerId, build: buildEdge, version })
  ] });
}
var DENSITY_ORDER = ["quiet", "hover", "on", "full"];
var DEFAULT_ITEM_DENSITY = "on";
var rank = (density, fallback) => {
  const at = density === void 0 ? -1 : DENSITY_ORDER.indexOf(density);
  return at === -1 ? DENSITY_ORDER.indexOf(fallback) : at;
};
function showsAtDensity(itemDensity, current) {
  if (current === null || current === void 0) return true;
  return rank(itemDensity, DEFAULT_ITEM_DENSITY) <= rank(current, "full");
}
function itemsAtDensity(items, current) {
  if (current === null || current === void 0) return [...items];
  return tidyDividers(items.filter((item) => showsAtDensity(item.density, current)));
}
function boardDensity({ density, maximised, narrow, pointerOver }) {
  if (maximised) return "full";
  if (narrow) return "quiet";
  if (density === "hover") return pointerOver ? "hover" : "quiet";
  return density;
}
var CanvasDensityContext = createContext(null);
function CanvasDensityProvider({ density, children }) {
  return createElement(CanvasDensityContext.Provider, { value: density }, children);
}
function useCanvasDensity() {
  return useContext(CanvasDensityContext);
}

// src/toolbar/surface.ts
function surfaceClass(surface) {
  if (surface === "hairline") return "rounded-md border border-border bg-background/80 p-0.5 backdrop-blur-sm";
  return surface === true && "rounded-md border border-border bg-background p-0.5 shadow-sm";
}

// src/toolbar/regions.ts
function rowOf(region) {
  if (region?.startsWith("header-")) return "header";
  if (region?.startsWith("footer-")) return "footer";
  return null;
}
function anchorOf(spec) {
  return rowOf(spec.region) ? "top-left" : spec.region ?? "top-left";
}
function defaultOrientation(anchor) {
  return anchor === "left" || anchor === "right" ? "vertical" : "horizontal";
}
function tooltipSideFor(anchor) {
  if (anchor === "right") return "left";
  if (anchor === "left") return "right";
  if (anchor.startsWith("bottom")) return "top";
  return "bottom";
}
function stretches(spec) {
  const a = anchorOf(spec);
  return spec.stretch === true && !spec.insets && (a === "top" || a === "bottom" || a === "left" || a === "right");
}
function placement(spec) {
  if (spec.insets) return { position: "absolute", ...spec.insets };
  const anchor = anchorOf(spec);
  const off = spec.offset ?? 8;
  const ox = typeof off === "number" ? off : off.x;
  const oy = typeof off === "number" ? off : off.y;
  const vertical = anchor.startsWith("top") ? "top" : anchor.startsWith("bottom") ? "bottom" : "middle";
  const horizontal = anchor.endsWith("left") ? "left" : anchor.endsWith("right") ? "right" : "middle";
  const stretch = stretches(spec);
  const style = { position: "absolute" };
  const translate = [];
  if (vertical === "top") style.top = oy;
  else if (vertical === "bottom") style.bottom = oy;
  else if (stretch) {
    style.top = oy;
    style.bottom = oy;
  } else {
    style.top = "50%";
    translate.push("translateY(-50%)");
  }
  if (horizontal === "left") style.left = ox;
  else if (horizontal === "right") style.right = ox;
  else if (stretch) {
    style.left = ox;
    style.right = ox;
  } else {
    style.left = "50%";
    translate.push("translateX(-50%)");
  }
  if (translate.length) style.transform = translate.join(" ");
  return style;
}
function itemsInMode(items, mode, density) {
  return tidyDividers(items.filter((item) => inAppMode(item.modes, mode) && showsAtDensity(item.density, density)));
}
var JUSTIFY = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end"
};
var IDLE_MS = 2e3;
function usePointerIdle(on) {
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    if (!on) {
      setIdle(false);
      return;
    }
    let timer = setTimeout(() => setIdle(true), IDLE_MS);
    const wake = () => {
      setIdle(false);
      clearTimeout(timer);
      timer = setTimeout(() => setIdle(true), IDLE_MS);
    };
    window.addEventListener("pointermove", wake);
    window.addEventListener("keydown", wake);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("pointermove", wake);
      window.removeEventListener("keydown", wake);
    };
  }, [on]);
  return idle;
}
function ToolbarView({
  spec,
  canvas,
  zIndex,
  folded,
  onFold,
  mode,
  grouped = false
}) {
  const fold = spec.collapsible;
  const density = useCanvasDensity();
  const shown = useMemo(() => {
    const items2 = itemsInMode(spec.items, mode, density);
    return fold && folded ? items2.filter((it) => it.key !== void 0 && fold.keep.includes(it.key)) : items2;
  }, [spec.items, fold, folded, mode, density]);
  const idle = usePointerIdle(spec.fade === "idle");
  const controls = useToolbarItems(shown, { canvas, ...spec.display ? { display: spec.display } : {} });
  const items = fold ? [
    ...controls,
    { type: "divider", key: "fold-divider" },
    folded ? {
      type: "button",
      key: "fold",
      icon: ChevronDown,
      label: fold.showLabel ?? "Show the tools",
      text: fold.showLabel ?? "Show the tools",
      onClick: () => onFold(false)
    } : { type: "button", key: "fold", icon: ChevronLeft, label: fold.hideLabel ?? "Hide the tools", onClick: () => onFold(true) }
  ] : controls;
  if (density !== null && shown.length === 0) return null;
  const orientation = spec.orientation ?? defaultOrientation(anchorOf(spec));
  const surface = spec.surface ?? true;
  const fill2 = stretches(spec);
  const width = spec.width;
  const panel = /* @__PURE__ */ jsx(
    "div",
    {
      style: width !== void 0 ? { width } : void 0,
      className: cn(
        "pointer-events-auto flex transition-opacity duration-300",
        fill2 ? "h-full w-full" : "shrink-0",
        surfaceClass(surface),
        idle && "opacity-35 focus-within:opacity-100 hover:opacity-100"
      ),
      children: /* @__PURE__ */ jsx(
        "div",
        {
          className: cn(
            "flex items-center gap-0.5",
            orientation === "vertical" && "flex-col",
            (width !== void 0 || fill2) && (orientation === "vertical" ? "h-full" : "w-full"),
            spec.align ? JUSTIFY[spec.align] : width !== void 0 && "justify-between"
          ),
          children: /* @__PURE__ */ jsx(ToolbarSizeContext.Provider, { value: spec.size ?? "sm", children: /* @__PURE__ */ jsx(ToolbarControls, { items, orientation, tooltipSide: tooltipSideFor(anchorOf(spec)), bare: true }) })
        }
      )
    }
  );
  if (grouped) return panel;
  return (
    // The positioner lets the canvas keep every pointer event its content doesn't claim.
    /* @__PURE__ */ jsx("div", { style: { ...placement(spec), zIndex, pointerEvents: "none" }, children: panel })
  );
}
function placementKey(id, spec) {
  if (spec.insets || stretches(spec)) return `own:${id}`;
  return `${anchorOf(spec)}|${JSON.stringify(spec.offset ?? 8)}`;
}
function Toolbars({ zIndex = 5, canvas }) {
  const resolved = useResolvedCanvas(canvas);
  const panels = useToolbars(resolved);
  const mode = useAppMode(resolved);
  const [folded, setFolded] = useState({});
  const isFolded = (id, spec) => folded[id] ?? spec.collapsed === true;
  const hidden = /* @__PURE__ */ new Set();
  for (const [id, spec] of Object.entries(panels)) {
    if (spec.collapsible && isFolded(id, spec)) for (const other of spec.collapsible.hides ?? []) hidden.add(other);
  }
  const groups = /* @__PURE__ */ new Map();
  for (const [id, spec] of Object.entries(panels)) {
    if (spec.visible === false || hidden.has(id) || !inAppMode(spec.modes, mode) || rowOf(spec.region) !== null) continue;
    const key = placementKey(id, spec);
    groups.set(key, [...groups.get(key) ?? [], [id, spec]]);
  }
  const view = ([id, spec], grouped) => /* @__PURE__ */ jsx(
    ToolbarView,
    {
      spec,
      canvas: resolved,
      zIndex,
      folded: isFolded(id, spec),
      mode,
      grouped,
      onFold: (next) => setFolded((f) => ({ ...f, [id]: next }))
    },
    id
  );
  return /* @__PURE__ */ jsx(Fragment$1, { children: [...groups.entries()].map(([key, members]) => {
    if (members.length === 1) return view(members[0], false);
    const first = members[0][1];
    const anchor = anchorOf(first);
    const column = anchor === "left" || anchor === "right";
    return (
      // One positioner for the anchor; the toolbars flow along its free edge, 8 px apart.
      /* @__PURE__ */ jsx("div", { style: { ...placement(first), zIndex, pointerEvents: "none" }, children: /* @__PURE__ */ jsx("div", { className: cn("flex gap-2", column ? "flex-col" : "items-start", anchor.startsWith("bottom") && "items-end"), children: [...members].sort(([a], [b]) => Number(b === anchor) - Number(a === anchor)).map((m) => view(m, true)) }) }, key)
    );
  }) });
}
function hasRegionToolbars(panels, rail) {
  return Object.values(panels).some((p) => p.visible !== false && rowOf(p.region) === rail);
}
function RailPanelView({
  spec,
  canvas,
  rail
}) {
  const mode = useAppMode(canvas);
  const density = useCanvasDensity();
  const shown = useMemo(() => itemsInMode(spec.items, mode, density), [spec.items, mode, density]);
  const items = useToolbarItems(shown, { canvas, ...spec.display ? { display: spec.display } : {} });
  const orientation = spec.orientation ?? "horizontal";
  const controls = (
    // Tooltips open away from the window edge the rail sits on; a column's open beside it.
    /* @__PURE__ */ jsx(
      ToolbarControls,
      {
        items,
        orientation,
        tooltipSide: orientation === "vertical" ? "right" : rail === "header" ? "bottom" : "top"
      }
    )
  );
  return /* @__PURE__ */ jsx("div", { className: cn("flex shrink-0", spec.surface === true ? "rounded-md border border-border bg-background p-0.5" : surfaceClass(spec.surface ?? false)), children: spec.size ? /* @__PURE__ */ jsx(ToolbarSizeContext.Provider, { value: spec.size, children: controls }) : controls });
}
function RegionToolbars({ rail, region, canvas }) {
  const resolved = useResolvedCanvas(canvas);
  const panels = useToolbars(resolved);
  const placement2 = `${rail}-${region}`;
  const mode = useAppMode(resolved);
  return /* @__PURE__ */ jsx(Fragment$1, { children: Object.entries(panels).map(
    ([id, spec]) => spec.visible === false || spec.region !== placement2 || !inAppMode(spec.modes, mode) ? null : /* @__PURE__ */ jsx(RailPanelView, { spec, canvas: resolved, rail }, id)
  ) });
}
function HeaderToolbars(props) {
  return /* @__PURE__ */ jsx(RegionToolbars, { rail: "header", ...props });
}
function AppPanel({ spec, canvas, onClose, className }) {
  const { panels } = useAppRegistry();
  const Body = panels[spec.component];
  const { states: states2 } = useCommandStates(spec.count ? [{ command: spec.count }] : [], canvas);
  const count2 = states2[0]?.value;
  return /* @__PURE__ */ jsx(
    FloatingPanel,
    {
      title: spec.title,
      aside: count2 ?? void 0,
      actions: spec.actions && spec.actions.length > 0 ? /* @__PURE__ */ jsx(ToolbarItems, { items: spec.actions, canvas }) : void 0,
      onClose,
      className,
      children: Body ? /* @__PURE__ */ jsx(Body, { canvas, options: spec.options ?? {}, close: onClose }) : /* @__PURE__ */ jsxs("p", { className: "text-muted-foreground p-3 text-sm", children: [
        "No panel is registered as \u201C",
        spec.component,
        "\u201D."
      ] })
    }
  );
}
function mergePanels(base, over) {
  const asItems = (list) => list.map((p) => ({ ...p, key: p.id }));
  return mergeItems(asItems(base), asItems(over)).map((entry) => {
    const panel = { ...entry };
    delete panel.key;
    return panel;
  });
}
function mergeAppSpec(base, over) {
  if (!over) return base;
  const regions = { ...base.regions };
  for (const [region, toolbar] of Object.entries(over.regions ?? {})) {
    const prev = regions[region];
    regions[region] = toolbar === null || !prev ? toolbar : { ...prev, ...toolbar, items: mergeItems(prev.items ?? [], toolbar.items ?? []) };
  }
  const layout = over.layout ?? base.layout;
  const defaultPanel = over.defaultPanel ?? base.defaultPanel;
  const left = over.left === void 0 ? base.left : over.left === null || !base.left ? over.left : { ...base.left, ...over.left, options: { ...base.left.options, ...over.left.options } };
  const menus = { ...base.menus };
  for (const [menu, items] of Object.entries(over.menus ?? {})) {
    menus[menu] = mergeItems(menus[menu] ?? [], items);
  }
  return {
    ...layout ? { layout } : {},
    regions,
    panels: mergePanels(base.panels ?? [], over.panels ?? []),
    ...defaultPanel ? { defaultPanel } : {},
    ...left ? { left } : {},
    ...Object.keys(menus).length > 0 ? { menus } : {}
  };
}
function railItems(panels) {
  return panels.filter((p) => p.rail !== false).flatMap((p) => [
    ...p.separatorBefore ? [{ type: "divider", ...p.modes ? { modes: p.modes } : {} }] : [],
    {
      type: "panel",
      key: p.id,
      panel: p.id,
      icon: p.icon,
      label: p.title,
      ...p.badge ? { badge: p.badge } : {},
      ...p.modes ? { modes: p.modes } : {},
      ...p.when ? { when: p.when } : {},
      ...p.density ? { density: p.density } : {}
    }
  ]);
}
var FLOATING_RAIL = { rail: true, orientation: "vertical", surface: "hairline" };
function appToolbars(spec, resolve2) {
  const panels = spec.panels ?? [];
  const regions = { ...spec.regions };
  if (spec.layout === "floating" && panels.length > 0 && regions["top-right"] === void 0) regions["top-right"] = FLOATING_RAIL;
  const toolbars = {};
  for (const [region, toolbar] of Object.entries(regions)) {
    if (toolbar === void 0) continue;
    if (toolbar === null) {
      toolbars[region] = null;
      continue;
    }
    const items = toolbar.rail && !toolbar.items?.length ? railItems(panels) : toolbar.items;
    toolbars[region] = { ...toolbar, region, ...items ? { items } : {} };
  }
  return mergeConfig({}, { toolbars }, resolve2);
}
function railRegion(spec) {
  const regions = spec.regions ?? {};
  for (const [region, toolbar] of Object.entries(regions)) {
    if (toolbar?.rail && rowOf(region) === null) return region;
  }
  if (spec.layout === "floating" && (spec.panels?.length ?? 0) > 0 && regions["top-right"] === void 0) return "top-right";
  return null;
}
function headerShown(spec) {
  if (spec.layout === "floating") return false;
  if (spec.layout === "custom") return Object.keys(spec.regions ?? {}).some((r) => r.startsWith("header-"));
  return true;
}
var ACTIVE_LAYOUT_ID = "graph-force";
var LAYOUT_PRESETS = remapLayoutPresets(DEFAULT_LAYOUT_PRESETS, {
  network: ACTIVE_LAYOUT_ID
});
var BASE_CONFIG = {
  activeLayout: ACTIVE_LAYOUT_ID,
  // Centre the graph once on load (engine one-shot). Consumers opt out with
  // `config={{ fitOnLoad: false }}`.
  fitOnLoad: true,
  layers: {
    background: { type: "pattern", patternType: "grid", alpha: 0.5 },
    graph: {
      node: {
        style: {
          shape: { kind: "circle", radius: 8 },
          // Neutral default fill so nodes stay visible when nothing tints them
          // (e.g. the `color` behaviour is off). The colour-by-label behaviour
          // overrides `bgFill` per category while enabled, and restores to this
          // default on disable.
          bgFill: 9741240,
          bgStrokeWidth: 1.5,
          labelFontSize: 11,
          labelPlacement: "bottom",
          labelOffsetY: 4
        }
      },
      edge: { style: { strokeWidth: 1, arrowTargetShape: "none" } }
    }
  },
  layouts: {
    [ACTIVE_LAYOUT_ID]: {
      charge: { strength: -160 },
      // Link force on, but no fixed `distance` — a hardcoded length pulls large
      // nodes / composite cards to a center gap smaller than their own width, so
      // they overlap. Let collision set the spacing instead.
      link: {},
      // Size-aware collision: leave `radius` unset so `D3ForceLayout` derives it
      // per node from the render footprint (`max(width, height) / 2`). A fixed
      // radius treats every node as one disc size, so anything bigger overlaps.
      collide: {},
      animate: false
    }
  },
  behaviours: {
    pan: { enabled: true },
    wheel: { enabled: true },
    "drag-node": { enabled: true },
    hover: { enabled: true, state: "highlighted", degree: 1 },
    color: {
      enabled: true,
      colorEdges: false,
      // Distinct colour per node category (its `type`).
      palette: [
        10265519,
        15680580,
        16096779,
        15381256,
        1096065,
        440020,
        3900150,
        9133302,
        15485081,
        1357990,
        10741301
      ]
    },
    "click-select": { enabled: true, multiple: true },
    // Registered but disarmed — the toolbar's select-mode picker arms one at a time.
    "brush-select": { enabled: false },
    "lasso-select": { enabled: false },
    // Also registered disarmed: the staggered load animation. Registering it is
    // what puts it in the settings editor (which introspects the live registries
    // by `kind`); leaving it off is rule 7, and keeps an entrance nobody asked
    // for from becoming a tax on every embedding. Turn it on per canvas — in the
    // settings panel, or with `behaviours: { entrance: { enabled: true } }`.
    entrance: { enabled: false },
    // The sole theme publisher. Reads the host page's theme itself (`document`),
    // so the canvas is correct on first paint and stays correct even without the
    // bridge below; `CanvasThemeSync`
    // immediately pins it to the host theme's resolved mode + family, and the
    // accent role tracks the design-kit `--color-primary`. The published palette
    // recolours background, nodes, edges, labels and group frames — every layer
    // subscribes, so a theme switch repaints the whole canvas, not just the bg.
    theme: { enabled: true, mode: "document", active: "default", accent: "css-var" }
  }
};
function shellThemeAttrs(family, kind) {
  const variantId = `${family}-${kind}`;
  return { dataTheme: variantId, className: `theme-${variantId} ${kind}` };
}
function cx(...parts) {
  return parts.filter(Boolean).join(" ");
}
function BundleLayoutPresets() {
  const canvas = useGraphCanvas();
  useEffect(() => {
    canvas?.setLayoutPresets(LAYOUT_PRESETS);
  }, [canvas]);
  return null;
}
function CanvasReady({ onReady }) {
  const canvas = useGraphCanvas();
  useEffect(() => {
    onReady(canvas);
    return () => onReady(null);
  }, [canvas, onReady]);
  return null;
}
function GraphCanvasAppMain({
  data,
  config,
  bundle,
  theme,
  instanceKey,
  onReady,
  telemetry,
  preference,
  children
}) {
  return (
    // The `<Canvas>` host fills its parent (`100%/100%`); the layout's main cell
    // bounds it. Keyed on instanceKey so a reset remounts the engine. The render
    // backend is auto-resolved unless `preference` pins it.
    /* @__PURE__ */ jsxs(
      GraphCanvas,
      {
        autoResize: true,
        config,
        telemetry,
        ...preference ? { preference } : {},
        children: [
          bundle ? /* @__PURE__ */ jsxs(Fragment$1, { children: [
            /* @__PURE__ */ jsx(BackgroundLayer, { id: "background" }),
            /* @__PURE__ */ jsx(GraphLayer, { id: "graph", data }),
            /* @__PURE__ */ jsx(ColorByBehaviour, { id: "color", targetLayerId: "graph" }),
            /* @__PURE__ */ jsx(D3ForceLayout, { id: ACTIVE_LAYOUT_ID, targetLayerId: "graph", fitPadding: null }),
            /* @__PURE__ */ jsx(BundleLayoutPresets, {}),
            theme && /* @__PURE__ */ jsxs(Fragment$1, { children: [
              /* @__PURE__ */ jsx(ThemeBehaviour, { id: "theme" }),
              /* @__PURE__ */ jsx(CanvasThemeSync, {})
            ] }),
            /* @__PURE__ */ jsx(DragPanBehaviour, { id: "pan" }),
            /* @__PURE__ */ jsx(WheelZoomBehaviour, { id: "wheel" }),
            /* @__PURE__ */ jsx(DragNodeBehaviour, { id: "drag-node", targetLayerId: "graph" }),
            /* @__PURE__ */ jsx(HoverActivateBehaviour, { id: "hover", targetLayerId: "graph" }),
            /* @__PURE__ */ jsx(ClickSelectBehaviour, { id: "click-select", targetLayerId: "graph" }),
            /* @__PURE__ */ jsx(BrushSelectBehaviour, { id: "brush-select", targetLayerId: "graph" }),
            /* @__PURE__ */ jsx(LassoSelectBehaviour, { id: "lasso-select", targetLayerId: "graph" }),
            /* @__PURE__ */ jsx(EntranceBehaviour, { id: "entrance", targetLayerId: "graph", enabled: false })
          ] }) : null,
          !bundle && theme && /* @__PURE__ */ jsxs(Fragment$1, { children: [
            /* @__PURE__ */ jsx(ThemeBehaviour, { id: "theme", mode: "document", accent: "css-var" }),
            /* @__PURE__ */ jsx(CanvasThemeSync, {})
          ] }),
          children,
          /* @__PURE__ */ jsx(Toolbars, {}),
          /* @__PURE__ */ jsx(AppMenusFromSpec, {}),
          /* @__PURE__ */ jsx(CanvasReady, { onReady })
        ]
      },
      instanceKey
    )
  );
}
var SurfaceContext = createContext(null);
var AppSpecContext = createContext({});
function useAppSpec() {
  return useContext(AppSpecContext);
}
var AppContext = createContext(null);
function GraphCanvasAppRoot({
  data,
  config,
  bundle = true,
  theme: themeProp,
  instanceKey,
  onReady,
  telemetry: telemetryProp,
  preference,
  debug,
  app,
  overrides,
  panels,
  commands,
  icons,
  widgets,
  width,
  height,
  style,
  className,
  wrap,
  children
}) {
  const [canvas, setCanvas] = useState(null);
  let theme;
  try {
    theme = useTheme();
  } catch {
    throw new Error(
      "<GraphCanvasApp> / <GraphCanvasAppRoot> must be rendered inside a <ThemeProvider> from @invana/themes \u2014 it reads the active light/dark theme via useTheme(). Wrap it: <ThemeProvider><GraphCanvasApp \u2026 /></ThemeProvider>."
    );
  }
  const { isDark, toggleMode } = theme;
  const themeKind = isDark ? "dark" : "light";
  const handleReady = useCallback(
    (c) => {
      setCanvas(c);
      onReady?.(c);
    },
    [onReady]
  );
  const telemetry = useMemo(
    () => telemetryProp ?? (debug ? { metrics: true } : void 0),
    [telemetryProp, debug]
  );
  const ctx = useMemo(
    () => ({ canvas, themeKind, toggleTheme: toggleMode }),
    [canvas, themeKind, toggleMode]
  );
  const appSpec = useMemo(() => mergeAppSpec(app ?? {}, overrides), [app, overrides]);
  const toolbarsHeld = useRef(null);
  const toolbars = appToolbars(appSpec, resolveToolbarItem);
  const toolbarsKey = JSON.stringify(toolbars);
  if (toolbarsHeld.current?.key !== toolbarsKey) toolbarsHeld.current = { key: toolbarsKey, value: toolbars };
  const appToolbarsConfig = toolbarsHeld.current.value;
  const mergedConfig = useMemo(() => {
    const base = mergeConfig(bundle ? BASE_CONFIG : {}, appToolbarsConfig, resolveToolbarItem);
    return config ? mergeConfig(base, config, resolveToolbarItem) : base;
  }, [bundle, config, appToolbarsConfig]);
  const followTheme = themeProp ?? bundle;
  const surface = useMemo(
    () => ({
      data,
      config: mergedConfig,
      bundle,
      theme: followTheme,
      instanceKey,
      onReady: handleReady,
      telemetry,
      preference
    }),
    [data, mergedConfig, bundle, followTheme, instanceKey, handleReady, telemetry, preference]
  );
  useRegisterCommands(canvas, commands);
  const { dataTheme, className: themeClass } = shellThemeAttrs(theme.theme, themeKind);
  const rootStyle = { width: width ?? "100%", height: height ?? "100%", ...style };
  const tree = /* @__PURE__ */ jsx(
    AppRegistryProvider,
    {
      ...panels ? { panels } : {},
      ...icons ? { icons } : {},
      ...widgets ? { widgets } : {},
      children: /* @__PURE__ */ jsx(AppContext.Provider, { value: ctx, children: /* @__PURE__ */ jsx(AppSpecContext.Provider, { value: appSpec, children: /* @__PURE__ */ jsx(SurfaceContext.Provider, { value: surface, children: /* @__PURE__ */ jsx(CanvasContext.Provider, { value: canvas, children: /* @__PURE__ */ jsx(GraphCanvasContext.Provider, { value: canvas, children: /* @__PURE__ */ jsx(
        "div",
        {
          "data-theme": dataTheme,
          "data-canvas-scope": "",
          className: cx("bg-background text-foreground overflow-hidden", themeClass, className),
          style: rootStyle,
          children
        }
      ) }) }) }) }) })
    }
  );
  return /* @__PURE__ */ jsx(Fragment$1, { children: wrap ? wrap(tree) : tree });
}
function AppMenusFromSpec() {
  const { menus } = useAppSpec();
  return menus ? /* @__PURE__ */ jsx(AppContextMenus, { menus }) : null;
}
function GraphCanvasAppSurface({ children }) {
  const surface = useContext(SurfaceContext);
  if (!surface) {
    throw new Error("<GraphCanvasAppSurface> must be rendered inside a <GraphCanvasAppRoot>.");
  }
  return /* @__PURE__ */ jsx(
    GraphCanvasAppMain,
    {
      data: surface.data,
      config: surface.config,
      bundle: surface.bundle,
      theme: surface.theme,
      instanceKey: surface.instanceKey,
      onReady: surface.onReady,
      telemetry: surface.telemetry,
      preference: surface.preference,
      children
    }
  );
}
function useGraphCanvasApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useGraphCanvasApp() must be called inside a <GraphCanvasAppRoot>.");
  }
  return ctx;
}
function renderSlot(slot2, ctx) {
  return typeof slot2 === "function" ? slot2(ctx) : slot2 ?? null;
}
function cx2(...parts) {
  return parts.filter(Boolean).join(" ");
}
function buildHeaderNav({ title = "Graph", left, center, right, className }, ctx) {
  const live = ctx.canvas != null;
  const saved = (region) => live ? /* @__PURE__ */ jsx(HeaderToolbars, { region, canvas: ctx.canvas }) : null;
  const leftNode = /* @__PURE__ */ jsxs(Fragment$1, { children: [
    left !== void 0 ? renderSlot(left, ctx) : /* @__PURE__ */ jsx("span", { className: "text-[13px] font-semibold whitespace-nowrap", children: title }),
    saved("left")
  ] });
  const centerNode = /* @__PURE__ */ jsxs(Fragment$1, { children: [
    center !== void 0 && live ? renderSlot(center, ctx) : null,
    saved("center")
  ] });
  const rightNode = /* @__PURE__ */ jsxs(Fragment$1, { children: [
    right !== void 0 && live ? renderSlot(right, ctx) : null,
    saved("right")
  ] });
  const bar = /* @__PURE__ */ jsxs("div", { className: "flex w-full items-center", children: [
    /* @__PURE__ */ jsx("div", { className: "flex flex-1 min-w-0 items-center", children: /* @__PURE__ */ jsx("div", { className: "flex shrink-0 items-center gap-1 text-foreground", children: leftNode }) }),
    /* @__PURE__ */ jsx("div", { className: "flex shrink-0 items-center gap-1", children: centerNode }),
    /* @__PURE__ */ jsx("div", { className: "flex flex-1 min-w-0 items-center", children: /* @__PURE__ */ jsx("div", { className: "ml-auto flex shrink-0 items-center gap-1", children: rightNode }) })
  ] });
  return {
    center: bar,
    className: cx2("h-[40px] px-3 border-b border-border bg-background", className)
  };
}
function renderSlot2(slot2, ctx) {
  return typeof slot2 === "function" ? slot2(ctx) : slot2 ?? null;
}
function cx3(...parts) {
  return parts.filter(Boolean).join(" ");
}
function buildFooterNav({ left, center, right, className }, ctx) {
  const live = ctx.canvas != null;
  const region = (slot2, name) => live ? /* @__PURE__ */ jsxs(Fragment$1, { children: [
    slot2 !== void 0 ? renderSlot2(slot2, ctx) : null,
    /* @__PURE__ */ jsx(RegionToolbars, { rail: "footer", region: name, canvas: ctx.canvas })
  ] }) : null;
  const leftNode = region(left, "left");
  const centerNode = region(center, "center");
  const rightNode = region(right, "right");
  return {
    left: leftNode,
    center: centerNode,
    right: rightNode,
    className: cx3("h-[25px] px-3 border-t border-border bg-background", className)
  };
}
function useAppPanel(canvas, panels, defaultPanel) {
  const [open, setOpen] = useState(defaultPanel ?? null);
  const latest = useRef({ open, panels });
  latest.current = { open, panels };
  const hasPanels = panels.length > 0;
  useEffect(() => {
    if (!canvas || !hasPanels) return;
    return canvas.commands.register(APP_PANEL_COMMAND, {
      label: "Panel",
      category: "View",
      value: () => latest.current.open,
      isActive: (_c, args) => args?.value === latest.current.open,
      options: () => latest.current.panels.map((p) => ({ value: p.id, label: p.title, icon: p.icon })),
      run: (_c, args) => {
        const value = args?.value ?? null;
        setOpen(value === latest.current.open ? null : value);
      }
    });
  }, [canvas, hasPanels]);
  useEffect(() => canvas?.commands.invalidate(), [canvas, open]);
  return [open, setOpen];
}
function useCommandValue(canvas, command) {
  const subscribe = useCallback(
    (onChange) => {
      if (!canvas) return () => {
      };
      const offs = [canvas.commands.subscribe(onChange), canvas.store.view.subscribe(onChange)];
      return () => {
        for (const off of offs) off();
      };
    },
    [canvas]
  );
  const read = () => canvas && command && canvas.commands.has(command) ? canvas.commands.value(command) : null;
  return useSyncExternalStore(subscribe, read, read);
}
function useShownPanel(canvas, panels, open) {
  const panel = panels.find((p) => p.id === open) ?? null;
  const mode = useCommandValue(canvas, APP_MODE_COMMAND);
  const when = useCommandValue(canvas, panel?.when);
  if (!panel || !inAppMode(panel.modes, mode)) return null;
  if (panel.when && !when) return null;
  return panel;
}
var BESIDE_RAIL = {
  "top-right": "top-2 right-12",
  right: "top-2 right-12",
  "bottom-right": "bottom-2 right-12",
  "top-left": "top-2 left-12",
  left: "top-2 left-12",
  "bottom-left": "bottom-2 left-12"
};
var AT_EDGE = "top-2 right-2";
function FloatingAppPanel({
  canvas,
  panel,
  rail,
  card,
  edge = false
}) {
  const at = edge ? AT_EDGE : BESIDE_RAIL[rail] ?? BESIDE_RAIL["top-right"];
  if (card != null) {
    return /* @__PURE__ */ jsx("div", { className: cn("pointer-events-auto absolute z-[6] flex max-h-[calc(100%-1rem)]", at), children: card });
  }
  return /* @__PURE__ */ jsx("div", { className: cn("pointer-events-auto absolute z-[6] flex max-h-[calc(100%-1rem)]", at), style: { width: panel.width ?? 300 }, children: /* @__PURE__ */ jsx(AppPanel, { spec: panel, canvas, onClose: () => void canvas.commands.run(APP_PANEL_COMMAND, { value: panel.id }), className: "w-full" }) });
}
function FramedAppPanels({ canvas, panels, open }) {
  const { panels: components } = useAppRegistry();
  const mode = useAppMode(canvas);
  const run = (value) => void canvas.commands.run(APP_PANEL_COMMAND, { value });
  const tabs = panels.filter((p) => inAppMode(p.modes, mode)).map((p) => {
    const Body = components[p.component];
    return {
      value: p.id,
      label: p.title,
      content: Body ? /* @__PURE__ */ jsx(Body, { canvas, options: p.options ?? {}, close: () => run(p.id) }) : /* @__PURE__ */ jsxs("p", { className: "text-muted-foreground p-3 text-sm", children: [
        "No panel is registered as \u201C",
        p.component,
        "\u201D."
      ] })
    };
  });
  return /* @__PURE__ */ jsx(
    TabbedPanel,
    {
      tabs,
      activeTab: open,
      onTabChange: (value) => {
        if (value !== open) run(value);
      },
      headerActions: [{ name: "Close panel", icon: X, onClick: () => run(open) }],
      overflow: true
    }
  );
}
function AppLeftBody({ canvas, left }) {
  const { panels } = useAppRegistry();
  const Body = panels[left.component];
  return Body ? /* @__PURE__ */ jsx(Body, { canvas, options: left.options ?? {}, close: () => {
  } }) : /* @__PURE__ */ jsxs("p", { className: "text-muted-foreground p-3 text-sm", children: [
    "No panel is registered as \u201C",
    left.component,
    "\u201D."
  ] });
}
function FloatingAppLeft({ canvas, left }) {
  return /* @__PURE__ */ jsxs(
    "div",
    {
      className: "pointer-events-auto absolute left-2 top-14 z-[5] flex max-h-[calc(100%-4.5rem)] flex-col overflow-hidden rounded-md border bg-card/95 backdrop-blur",
      style: { width: left.width ?? 240 },
      children: [
        left.title ? /* @__PURE__ */ jsx("div", { className: "border-b px-3 py-2 text-sm font-medium", children: left.title }) : null,
        /* @__PURE__ */ jsx("div", { className: "min-h-0 flex-1 overflow-y-auto", children: /* @__PURE__ */ jsx(AppLeftBody, { canvas, left }) })
      ]
    }
  );
}
function resolveSlot(slot2, ctx) {
  return typeof slot2 === "function" ? slot2(ctx) : slot2 ?? null;
}
function toSection(bag, ctx) {
  if (!bag) return void 0;
  const body = resolveSlot(bag.content, ctx);
  return {
    content: bag.className ? /* @__PURE__ */ jsx("div", { className: cx4("h-full", bag.className), children: body }) : body,
    defaultSize: toLayoutSize(bag.defaultSize),
    // Default the floor to 0 (panel can shrink fully) rather than the layout's
    // built-in per-region minimum; a consumer-set `minSize` overrides it.
    minSize: toLayoutSize(bag.minSize) ?? "0px",
    maxSize: toLayoutSize(bag.maxSize),
    collapsible: bag.collapsible ?? true
  };
}
function toLayoutSize(size) {
  return typeof size === "number" ? `${size}%` : size;
}
function cx4(...parts) {
  return parts.filter(Boolean).join(" ");
}
function useHasFooterPanels(canvas) {
  const subscribe = useCallback(
    (onChange) => canvas ? canvas.store.view.subscribe(onChange) : () => {
    },
    [canvas]
  );
  const read = useCallback(
    () => canvas ? hasRegionToolbars(canvas.store.view.getState().definition.toolbars, "footer") : false,
    [canvas]
  );
  return useSyncExternalStore(subscribe, read, read);
}
function GraphCanvasAppLayout({
  showHeader: showHeaderProp,
  showFooter,
  header,
  footer,
  left,
  right,
  bottom,
  bottomSpan,
  panelCard,
  children
}) {
  const ctx = useGraphCanvasApp();
  const hasFooterPanels = useHasFooterPanels(ctx.canvas);
  const spec = useAppSpec();
  const showHeader = showHeaderProp ?? headerShown(spec);
  const panels = spec.panels ?? [];
  const [open] = useAppPanel(ctx.canvas, panels, spec.defaultPanel);
  const shown = useShownPanel(ctx.canvas, panels, open);
  const rail = railRegion(spec);
  const card = panelCard && shown?.id === panelCard.panel ? panelCard.content : null;
  const floatingPanel = shown && ctx.canvas && (rail || card != null) ? /* @__PURE__ */ jsx(FloatingAppPanel, { canvas: ctx.canvas, panel: shown, rail: rail ?? "top-right", card, edge: !rail }) : null;
  const framedPanels = shown && !rail && card == null && ctx.canvas ? /* @__PURE__ */ jsx(FramedAppPanels, { canvas: ctx.canvas, panels, open: shown.id }) : null;
  const headerNav = showHeader ? buildHeaderNav(header ?? {}, ctx) : { className: "hidden" };
  const footerNav = showFooter ?? (footer !== void 0 || hasFooterPanels) ? buildFooterNav(footer ?? {}, ctx) : { className: "hidden" };
  const appLeft = !left && spec.left && ctx.canvas ? spec.left : null;
  const floatingLeft = appLeft && spec.layout === "floating";
  const leftSection = toSection(
    left ?? (appLeft && !floatingLeft ? {
      content: /* @__PURE__ */ jsxs("div", { className: "flex h-full min-h-0 flex-col", children: [
        appLeft.title ? /* @__PURE__ */ jsx("div", { className: "border-b px-3 py-2 text-sm font-medium", children: appLeft.title }) : null,
        /* @__PURE__ */ jsx("div", { className: "min-h-0 flex-1 overflow-y-auto", children: /* @__PURE__ */ jsx(AppLeftBody, { canvas: ctx.canvas, left: appLeft }) })
      ] }),
      defaultSize: appLeft.defaultSize ?? 18,
      ...appLeft.minSize !== void 0 ? { minSize: appLeft.minSize } : {},
      ...appLeft.maxSize !== void 0 ? { maxSize: appLeft.maxSize } : {}
    } : void 0),
    ctx
  );
  const rightSection = framedPanels ? toSection({ content: framedPanels, defaultSize: 28 }, ctx) : toSection(right, ctx);
  const bottomSection = toSection(bottom, ctx);
  return (
    // `AppLayoutV2` is `h-screen` by default; force `h-full` (tailwind-merge lets
    // the later `h-full` win) so it fills the root's sized box instead.
    /* @__PURE__ */ jsx(
      AppLayoutV2,
      {
        className: "h-full",
        header: headerNav,
        footer: footerNav,
        mainSection: {
          content: /* @__PURE__ */ jsxs("div", { className: "relative h-full w-full overflow-hidden", children: [
            /* @__PURE__ */ jsx(GraphCanvasAppSurface, { children }),
            floatingPanel,
            appLeft && floatingLeft && ctx.canvas ? /* @__PURE__ */ jsx(FloatingAppLeft, { canvas: ctx.canvas, left: appLeft }) : null
          ] })
        },
        leftSection,
        rightSection,
        bottomSection,
        bottomSpan
      }
    )
  );
}
function GraphCanvasApp({
  data,
  config,
  bundle = true,
  theme,
  instanceKey,
  onReady,
  telemetry,
  preference,
  debug,
  app,
  overrides,
  showHeader,
  showFooter,
  width,
  height,
  style,
  className,
  header,
  footer,
  left,
  right,
  bottom,
  bottomSpan = "main-right",
  wrap,
  panels,
  commands,
  icons,
  widgets,
  panelCard,
  children
}) {
  return /* @__PURE__ */ jsx(
    GraphCanvasAppRoot,
    {
      data,
      config,
      bundle,
      theme,
      instanceKey,
      onReady,
      telemetry,
      preference,
      debug,
      app,
      overrides,
      panels,
      commands,
      icons,
      widgets,
      width,
      height,
      style,
      className,
      wrap,
      children: /* @__PURE__ */ jsx(
        GraphCanvasAppLayout,
        {
          showHeader,
          showFooter,
          header,
          footer,
          left,
          right,
          bottom,
          bottomSpan,
          panelCard,
          children
        }
      )
    }
  );
}
var NODE_LABELS = { simple: "Simple", table: "Table" };
var NODE_ICONS = { simple: Circle, table: Table };
var EDGE_LABELS = {
  straight: "Straight",
  orth: "Orthogonal",
  bezier: "Curved"
};
var EDGE_ICONS = {
  straight: Minus,
  orth: CornerDownRight,
  bezier: Spline
};
function assemble(groups) {
  const present = groups.filter((g) => g.length > 0);
  return present.flatMap((g, i) => i === 0 ? g : [{ type: "divider", key: `d${i}` }, ...g]);
}
function SchemaToolbar({
  nodeMode,
  onNodeModeChange,
  layout,
  onLayoutChange,
  layoutOptions,
  layoutIcons,
  edgeRouting,
  onEdgeRoutingChange,
  layerId = "graph",
  sections,
  icons,
  orientation = "horizontal",
  canvas,
  className
}) {
  const s = {
    nodes: true,
    layout: true,
    edges: true,
    fit: true,
    ...sections
  };
  const fitSpecs = useMemo(() => catalogItems([{ key: "fit", args: { layerId } }]), [layerId]);
  const fitItems = useToolbarItems(fitSpecs, { canvas });
  const nodeGroup = s.nodes ? [
    {
      type: "select",
      key: "schema-node-mode",
      label: "Nodes",
      value: nodeMode,
      options: NODE_LABELS,
      icons: NODE_ICONS,
      display: "segmented",
      onChange: (v) => onNodeModeChange(v)
    }
  ] : [];
  const hasLayouts = !!layoutOptions && Object.keys(layoutOptions).length > 0;
  const layoutGroup = s.layout && hasLayouts && layout !== void 0 && onLayoutChange ? [
    {
      type: "select",
      key: "schema-layout",
      label: "Layout",
      value: layout,
      options: layoutOptions,
      ...layoutIcons ? { icons: layoutIcons } : {},
      display: "segmented",
      onChange: onLayoutChange
    }
  ] : [];
  const edgeGroup = s.edges ? [
    {
      type: "select",
      key: "schema-edge-routing",
      label: "Edges",
      value: edgeRouting,
      options: EDGE_LABELS,
      icons: EDGE_ICONS,
      display: "segmented",
      onChange: (v) => onEdgeRoutingChange(v)
    }
  ] : [];
  const fitGroup = s.fit ? applyIconOverrides(fitItems, icons) : [];
  const items = assemble([nodeGroup, layoutGroup, edgeGroup, fitGroup]);
  return /* @__PURE__ */ jsx(ToolbarControls, { items, orientation, className });
}
var SCHEMA_METAGRAPH_LAYER_ID = "schema";
function SchemaLayoutRunner({
  layouts,
  layout,
  fitPadding
}) {
  useLayout(layouts, { layerId: SCHEMA_METAGRAPH_LAYER_ID, initial: layout, applyInitial: true, fitPadding });
  return null;
}
function SchemaViewPanel({
  canvas,
  schema: explicitSchema,
  layerId = "graph",
  nodeTypeOf,
  edgeTypeOf,
  layouts,
  layoutLabels,
  layoutIcons,
  defaultLayout,
  defaultNodeMode = "simple",
  defaultEdgeRouting = "straight",
  showToolbar = true,
  fitPadding = 60,
  children,
  className
}) {
  const bothPassed = canvas !== void 0 && explicitSchema !== void 0;
  useEffect(() => {
    if (bothPassed) {
      console.warn(
        "[SchemaViewPanel] Pass either `canvas` (derive/read the schema from a live canvas) or `schema` (render a provided one) \u2014 not both. `schema` takes precedence."
      );
    }
  }, [bothPassed]);
  const resolved = useDerivedSchema(canvas, { layerId, nodeTypeOf, edgeTypeOf });
  const schema = explicitSchema ?? resolved;
  const layoutKeys = layouts ? Object.keys(layouts) : [];
  const hasLayouts = layoutKeys.length > 0;
  const [nodeMode, setNodeMode] = useState(defaultNodeMode);
  const [edgeRouting, setEdgeRouting] = useState(defaultEdgeRouting);
  const [layout, setLayout] = useState(defaultLayout ?? layoutKeys[0] ?? "");
  const meta = useMemo(
    () => schemaToMetaGraph(schema, { nodeMode, edgeRouting }),
    [schema, nodeMode, edgeRouting]
  );
  const signature = useMemo(() => schemaSignature(schema), [schema]);
  if (schema.nodeTypes.length === 0) {
    return /* @__PURE__ */ jsx("div", { className: `grid h-full w-full place-items-center p-4 ${className ?? ""}`, children: /* @__PURE__ */ jsx("p", { className: "text-muted-foreground text-sm", children: "No schema yet \u2014 load a graph to see its node & edge types." }) });
  }
  const layoutOptions = layoutLabels ?? Object.fromEntries(layoutKeys.map((k) => [k, k]));
  return /* @__PURE__ */ jsx("div", { className: `relative h-full w-full ${className ?? ""}`, children: /* @__PURE__ */ jsxs(GraphCanvas, { autoResize: true, className: "h-full w-full", children: [
    /* @__PURE__ */ jsx(BackgroundLayer, { id: "bg", type: "pattern", patternType: "grid", alpha: 0.5 }),
    /* @__PURE__ */ jsx(ThemeBehaviour, { id: "theme", mode: "document", active: "default", accent: "css-var" }),
    /* @__PURE__ */ jsx(CanvasThemeSync, {}),
    /* @__PURE__ */ jsx(GraphLayer, { id: SCHEMA_METAGRAPH_LAYER_ID, data: meta }),
    /* @__PURE__ */ jsx(WheelZoomBehaviour, { id: "wheel" }),
    /* @__PURE__ */ jsx(DragPanBehaviour, { id: "pan" }),
    /* @__PURE__ */ jsx(DragNodeBehaviour, { id: "drag-node", targetLayerId: SCHEMA_METAGRAPH_LAYER_ID }),
    /* @__PURE__ */ jsx(ParallelEdgeBehaviour, { id: "parallel-edge", targetLayerId: SCHEMA_METAGRAPH_LAYER_ID, spacing: 44 }),
    /* @__PURE__ */ jsx(TextResolutionLODBehaviour, { id: "label-lod", targetLayerId: SCHEMA_METAGRAPH_LAYER_ID }),
    /* @__PURE__ */ jsx(HoverActivateBehaviour, { id: "hover", targetLayerId: SCHEMA_METAGRAPH_LAYER_ID, state: "highlighted", degree: 1 }),
    children,
    hasLayouts && layouts ? /* @__PURE__ */ jsx(
      SchemaLayoutRunner,
      {
        layouts,
        layout,
        fitPadding
      },
      `${layout}:${nodeMode}:${edgeRouting}:${signature}`
    ) : null,
    showToolbar ? /* @__PURE__ */ jsx(Toolbar, { id: "schema-toolbar", region: "top-left", surface: false, children: /* @__PURE__ */ jsx(
      SchemaToolbar,
      {
        nodeMode,
        onNodeModeChange: setNodeMode,
        layout: hasLayouts ? layout : void 0,
        onLayoutChange: hasLayouts ? setLayout : void 0,
        layoutOptions: hasLayouts ? layoutOptions : void 0,
        layoutIcons,
        edgeRouting,
        onEdgeRoutingChange: setEdgeRouting,
        layerId: SCHEMA_METAGRAPH_LAYER_ID
      }
    ) }) : null,
    /* @__PURE__ */ jsx(
      Toolbar,
      {
        id: "schema-zoom",
        region: "bottom-left",
        orientation: "vertical",
        surface: false,
        items: [
          { type: "command", command: "camera.zoomIn", icon: "zoom-in", label: "Zoom in" },
          { type: "command", command: "camera.zoomOut", icon: "zoom-out", label: "Zoom out" }
        ]
      }
    ),
    /* @__PURE__ */ jsx(Toolbars, {})
  ] }) });
}

// src/menus/history.ts
function newestUndoableId(canvas) {
  const entries = canvas.history.entries();
  for (let i = entries.length - 1; i >= 0; i--) {
    const e = entries[i];
    if (e.coalesced) continue;
    if (e.parts.some((p) => p.kind === "data" || p.undoable)) return e.id;
  }
  return void 0;
}

// src/expand/ledger.ts
function newRecords(view, pages) {
  const nodes = /* @__PURE__ */ new Map();
  const edges = /* @__PURE__ */ new Map();
  for (const page of pages) {
    for (const n of page.nodes) if (!view.hasNode(n.id) && !nodes.has(n.id)) nodes.set(n.id, n);
  }
  const present = (id) => view.hasNode(id) || nodes.has(id);
  for (const page of pages) {
    for (const e of page.edges) {
      if (view.hasEdge(e.id) || edges.has(e.id)) continue;
      if (present(e.source) && present(e.target)) edges.set(e.id, e);
    }
  }
  return { nodes: [...nodes.values()], edges: [...edges.values()] };
}
var ExpandLedger = class {
  byOrigin = /* @__PURE__ */ new Map();
  /** Note that expanding `origin` added these nodes and edges. */
  record(origin, nodeIds, edgeIds) {
    let entry = this.byOrigin.get(origin);
    if (!entry) this.byOrigin.set(origin, entry = { nodes: /* @__PURE__ */ new Set(), edges: /* @__PURE__ */ new Set() });
    for (const id of nodeIds) entry.nodes.add(id);
    for (const id of edgeIds) entry.edges.add(id);
  }
  /** These nodes are no longer anyone's additions. */
  forget(nodeIds) {
    const ids = [...nodeIds];
    for (const entry of this.byOrigin.values()) for (const id of ids) entry.nodes.delete(id);
  }
  /** Forget everything. */
  clear() {
    this.byOrigin.clear();
  }
  /** What collapsing `origins` would remove and keep, read against `view` now. */
  plan(view, origins) {
    const collapsing = new Set(origins);
    const candidates = /* @__PURE__ */ new Set();
    const ledgerEdges = /* @__PURE__ */ new Set();
    const queue = [...origins];
    const seen = /* @__PURE__ */ new Set();
    while (queue.length > 0) {
      const origin = queue.shift();
      if (seen.has(origin)) continue;
      seen.add(origin);
      const entry = this.byOrigin.get(origin);
      if (!entry) continue;
      for (const id of entry.edges) if (view.hasEdge(id)) ledgerEdges.add(id);
      for (const id of entry.nodes) {
        if (!view.hasNode(id) || collapsing.has(id) || candidates.has(id)) continue;
        candidates.add(id);
        queue.push(id);
      }
    }
    const kept = /* @__PURE__ */ new Map();
    const stays = (id) => !collapsing.has(id) && (!candidates.has(id) || kept.has(id));
    for (let changed = true; changed; ) {
      changed = false;
      for (const id of candidates) {
        if (kept.has(id)) continue;
        for (const e of view.edgesOf(id)) {
          const other = e.source === id ? e.target : e.source;
          if (other !== id && stays(other)) {
            kept.set(id, other);
            changed = true;
            break;
          }
        }
      }
    }
    const removeNodes = [...candidates].filter((id) => !kept.has(id));
    const removed = new Set(removeNodes);
    const removeEdges = /* @__PURE__ */ new Set();
    for (const id of removeNodes) for (const e of view.edgesOf(id)) removeEdges.add(e.id);
    for (const nodeId of [...origins, ...kept.keys()]) {
      for (const e of view.edgesOf(nodeId)) {
        if (!ledgerEdges.has(e.id)) continue;
        const ends = [e.source, e.target];
        if (ends.some((end) => collapsing.has(end) || removed.has(end))) removeEdges.add(e.id);
      }
    }
    return {
      added: [...candidates],
      removeNodes,
      removeEdges: [...removeEdges],
      kept: [...kept].map(([id, linkedTo]) => ({ id, linkedTo }))
    };
  }
};

// src/expand/types.ts
var EXPAND_PAGE_SIZE = 25;
var plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
var message = (e) => e instanceof Error ? e.message : String(e);
var ExpandController = class {
  constructor(canvas, opts) {
    this.canvas = canvas;
    this.opts = opts;
  }
  ledger = new ExpandLedger();
  options = /* @__PURE__ */ new Map();
  listeners = /* @__PURE__ */ new Set();
  _version = 0;
  _status = null;
  _busy = false;
  nextStatusId = 1;
  timer = null;
  marked = null;
  disposed = false;
  /** The graph store, or `undefined` before the layer mounts. */
  get store() {
    return this.canvas.layers.get(this.opts.layerId ?? "graph")?.store;
  }
  /** Whether an expand is fetching. */
  get busy() {
    return this._busy;
  }
  get status() {
    return this._status;
  }
  /** Bumps on every change — a `useSyncExternalStore` snapshot. */
  get version() {
    return this._version;
  }
  /** Hear every change. Returns the unsubscribe. */
  subscribe = (listener) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };
  /** An edge type's name for people: the source's, else `via` itself. */
  nameOf(via) {
    return this.opts.source()?.name?.(via) ?? via;
  }
  /** A node's name for people: its readable label, else its id. */
  label(id) {
    const node = this.store?.getNode(id);
    return node ? readableLabel(node) : id;
  }
  // ─── Expand along ───────────────────────────────────────────────────────
  /** Fetch the node's *Expand along* rows afresh. */
  loadOptions(nodeId) {
    const source = this.opts.source();
    if (!source) return;
    const loading = { status: "loading" };
    this.options.set(nodeId, loading);
    this.changed();
    source.options(this.opts.canvasId(), nodeId).then(
      (options) => this.settleOptions(nodeId, loading, { status: "ready", options }),
      (e) => this.settleOptions(nodeId, loading, { status: "error", message: message(e) })
    );
  }
  /** The node's rows as last fetched, or `undefined` when never asked. */
  optionsOf(nodeId) {
    return this.options.get(nodeId);
  }
  settleOptions(nodeId, asked, next) {
    if (this.disposed || this.options.get(nodeId) !== asked) return;
    this.options.set(nodeId, next);
    this.changed();
  }
  // ─── Expand ─────────────────────────────────────────────────────────────
  /**
   * Fetch a page of each node's neighbours (`after` per node, default the first
   * page) and append what is new as one undoable step.
   */
  async expand(ask, after) {
    const source = this.opts.source();
    const store = this.store;
    if (!source || !store || this._busy) return;
    const nodeIds = ask.nodeIds.filter((id) => store.hasNode(id));
    if (nodeIds.length === 0) return;
    const subject = this.subject(nodeIds);
    this._busy = true;
    this.setStatus({ tone: "busy", text: `Expanding ${subject}\u2026` });
    const results = await Promise.allSettled(
      nodeIds.map(
        (nodeId) => source.neighbours({
          canvasId: this.opts.canvasId(),
          nodeId,
          direction: ask.direction,
          ...ask.via !== void 0 ? { via: ask.via } : {},
          after: after?.get(nodeId) ?? 0,
          limit: EXPAND_PAGE_SIZE
        })
      )
    );
    this._busy = false;
    const live = this.store;
    if (this.disposed || !live) return;
    const pages = [];
    let failure;
    results.forEach((r, i) => {
      if (r.status === "fulfilled") pages.push({ nodeId: nodeIds[i], page: r.value });
      else failure ??= r.reason;
    });
    if (pages.length === 0) {
      this.setStatus({ tone: "error", text: `Could not expand ${subject} \u2014 ${message(failure)}` });
      return;
    }
    const nodes = [];
    const edges = [];
    const taken = /* @__PURE__ */ new Set();
    for (const { nodeId, page } of pages) {
      const fresh = newRecords(live, [page.data]);
      const own = {
        nodes: fresh.nodes.filter((n) => !taken.has(n.id)),
        edges: fresh.edges.filter((e) => !taken.has(`e:${e.id}`))
      };
      for (const n of own.nodes) taken.add(n.id);
      for (const e of own.edges) taken.add(`e:${e.id}`);
      this.ledger.record(nodeId, own.nodes.map((n) => n.id), own.edges.map((e) => e.id));
      nodes.push(...this.placeNear(live, nodeId, own.nodes));
      edges.push(...own.edges);
    }
    let entryId;
    if (nodes.length + edges.length > 0) {
      live.applyDelta({ added: { nodes, edges } }, { actor: "engine", title: `Expanded ${subject} (+${nodes.length})` });
      entryId = newestUndoableId(this.canvas);
      this.mark(nodes.map((n) => n.id), edges.map((e) => e.id));
    }
    const cursors = /* @__PURE__ */ new Map();
    for (const { nodeId, page } of pages) if (page.next !== null) cursors.set(nodeId, page.next);
    const step = { kind: "expand", entryId, nodeIds: nodes.map((n) => n.id), edgeIds: edges.map((e) => e.id) };
    const remaining = nodeIds.length === 1 && cursors.size === 1 ? this.remaining(nodeIds[0], ask, cursors.get(nodeIds[0])) : void 0;
    const more = cursors.size === 0 ? "" : remaining !== void 0 ? ` \xB7 ${remaining} more` : " \xB7 more";
    const lead = nodes.length > 0 ? `Added ${nodes.length} ${this.noun(nodes.length, ask)}` : "Nothing new";
    this.setStatus({
      tone: failure === void 0 ? "info" : "error",
      text: `${lead} ${this.relation(ask, subject)}${more}${failure === void 0 ? "" : ` \u2014 some failed: ${message(failure)}`}`,
      ...cursors.size > 0 ? { more: () => void this.expand({ ...ask, nodeIds: [...cursors.keys()] }, cursors) } : {},
      ...nodes.length + edges.length > 0 ? { undo: () => this.undo(step) } : {}
    });
  }
  /** "along ROUTE → out of DUB", "around 3 nodes". */
  relation(ask, subject) {
    const arrow = ask.direction === "out" ? "\u2192 " : ask.direction === "in" ? "\u2190 " : "";
    const along = ask.via !== void 0 ? `along ${ask.name ?? this.nameOf(ask.via)} ${arrow}` : "";
    const way = ask.direction === "out" ? "out of" : ask.direction === "in" ? "into" : "around";
    return `${along}${way} ${subject}`;
  }
  /** What was added, named: the far type when one was asked for, else nodes. */
  noun(n, ask) {
    return ask.to !== void 0 ? ask.to : n === 1 ? "node" : "nodes";
  }
  /** How many neighbours are still to fetch, from the node's counted options — when they were fetched. */
  remaining(nodeId, ask, next) {
    const state = this.options.get(nodeId);
    if (state?.status !== "ready") return void 0;
    const counted = state.options.filter(
      (o) => !o.stitch && (ask.via === void 0 || o.via === ask.via) && (ask.direction === "both" || o.direction === ask.direction)
    );
    if (counted.length === 0) return void 0;
    return Math.max(0, counted.reduce((sum, o) => sum + o.count, 0) - next);
  }
  /** New nodes without a position start beside the node they came from, so the layout grows them out of it. */
  placeNear(store, nodeId, nodes) {
    const at = store.getPosition(nodeId);
    if (!at) return nodes;
    return nodes.map((n, i) => {
      if (n.position) return n;
      const angle = i / Math.max(1, nodes.length) * Math.PI * 2;
      return { ...n, position: { x: at.x + Math.cos(angle) * 60, y: at.y + Math.sin(angle) * 60 } };
    });
  }
  // ─── Collapse ───────────────────────────────────────────────────────────
  /** What collapsing these nodes would do now. */
  collapsePlan(nodeIds) {
    const store = this.store;
    return store ? this.ledger.plan(store, nodeIds) : { added: [], removeNodes: [], removeEdges: [], kept: [] };
  }
  /** Take back what these nodes' expands added — see {@link ExpandLedger}. One undoable step. */
  collapse(nodeIds) {
    const store = this.store;
    if (!store) return;
    const plan = this.ledger.plan(store, nodeIds);
    if (plan.removeNodes.length === 0 && plan.removeEdges.length === 0) return;
    const subject = this.subject(nodeIds);
    const nodes = plan.removeNodes.flatMap((id) => {
      const n = store.getNode(id);
      if (!n) return [];
      const position = store.getPosition(id);
      return [position ? { ...n, position: { x: position.x, y: position.y } } : n];
    });
    const edges = plan.removeEdges.flatMap((id) => store.getEdge(id) ?? []);
    this.unmark();
    store.applyDelta(
      { removed: { nodeIds: plan.removeNodes, edgeIds: plan.removeEdges } },
      { actor: "engine", title: `Collapsed ${subject}` }
    );
    this.ledger.forget(plan.kept.map((k) => k.id));
    const step = { kind: "collapse", entryId: newestUndoableId(this.canvas), nodes, edges };
    const first = plan.kept[0];
    const kept = !first ? "" : ` \xB7 ${this.label(first.id)}${plan.kept.length > 1 ? ` and ${plan.kept.length - 1} more stay` : " stays"}, linked to ${this.label(first.linkedTo)}`;
    this.setStatus({
      tone: "info",
      text: `Collapsed ${plural(plan.removeNodes.length, "node", "nodes")} from ${subject}${kept}`,
      undo: () => this.undo(step)
    });
  }
  // ─── Undo ───────────────────────────────────────────────────────────────
  /** Take a step back: by `history.undo` while it is the newest undoable entry, else by writing its inverse. */
  undo(step) {
    const store = this.store;
    if (!store) return;
    this.unmark();
    if (step.entryId !== void 0 && newestUndoableId(this.canvas) === step.entryId) {
      this.canvas.history.undo();
    } else if (step.kind === "expand") {
      store.applyDelta(
        {
          removed: {
            nodeIds: step.nodeIds.filter((id) => store.hasNode(id)),
            edgeIds: step.edgeIds.filter((id) => store.hasEdge(id))
          }
        },
        { actor: "engine", title: "Undid the expansion" }
      );
    } else {
      store.applyDelta(
        { added: { nodes: step.nodes.filter((n) => !store.hasNode(n.id)), edges: step.edges.filter((e) => !store.hasEdge(e.id)) } },
        { actor: "engine", title: "Undid the collapse" }
      );
    }
    this.setStatus(null);
  }
  // ─── Status and marks ───────────────────────────────────────────────────
  /** Put the status down (and the marks on what was added). */
  dismiss() {
    this.setStatus(null);
  }
  setStatus(next) {
    if (this.timer !== null) clearTimeout(this.timer);
    this.timer = null;
    if (next === null) this.unmark();
    this._status = next === null ? null : { ...next, id: this.nextStatusId++ };
    if (next !== null && next.tone !== "busy") {
      this.timer = setTimeout(() => this.dismiss(), this.opts.statusMs ?? 8e3);
    }
    this.changed();
  }
  /** Ring what arrived with the layer's `added` state, or select it when the layer draws none. */
  mark(nodeIds, edgeIds) {
    this.unmark();
    const layer = this.canvas.layers.get(this.opts.layerId ?? "graph");
    if (!layer) return;
    const options = layer.options;
    if (options.useDefaultStates !== false || options.node?.state?.added !== void 0) {
      for (const id of nodeIds) layer.store.internal.setNodeState(id, "added", true);
      for (const id of edgeIds) layer.store.internal.setEdgeState(id, "added", true);
      this.marked = { nodes: nodeIds, edges: edgeIds };
      return;
    }
    const select2 = this.canvas.behaviours.get(this.opts.selectId ?? "click-select");
    if (!select2 || nodeIds.length === 0) return;
    select2.clearSelection();
    for (const id of nodeIds) select2.select(id, "shape");
  }
  unmark() {
    const marked = this.marked;
    this.marked = null;
    const store = this.store;
    if (!marked || !store) return;
    for (const id of marked.nodes) if (store.hasNode(id)) store.internal.setNodeState(id, "added", false);
    for (const id of marked.edges) if (store.hasEdge(id)) store.internal.setEdgeState(id, "added", false);
  }
  /** "DUB", "DUB and LHR", "3 nodes". */
  subject(nodeIds) {
    if (nodeIds.length === 1) return this.label(nodeIds[0]);
    if (nodeIds.length === 2) return `${this.label(nodeIds[0])} and ${this.label(nodeIds[1])}`;
    return `${nodeIds.length} nodes`;
  }
  changed() {
    if (this.disposed) return;
    this._version++;
    for (const l of [...this.listeners]) l();
    this.canvas.commands.invalidate();
  }
  /** Stop listening, drop the marks and any timer. */
  dispose() {
    if (this.timer !== null) clearTimeout(this.timer);
    this.timer = null;
    this.unmark();
    this.disposed = true;
    this.listeners.clear();
  }
};
var noop = () => () => {
};
var argsOf = (args) => args && typeof args === "object" ? args : {};
function useExpand(canvas, source, opts = {}) {
  const { canvasId = "canvas", layerId = "graph", selectId = "click-select" } = opts;
  const sourceRef = useRef(source);
  sourceRef.current = source;
  const idRef = useRef(canvasId);
  idRef.current = canvasId;
  const enabled = source !== void 0;
  const [controller, setController] = useState(void 0);
  useEffect(() => {
    if (!enabled) {
      setController(void 0);
      return;
    }
    const made = new ExpandController(canvas, { source: () => sourceRef.current, canvasId: () => idRef.current, layerId, selectId });
    setController(made);
    return () => made.dispose();
  }, [canvas, enabled, layerId, selectId]);
  useEffect(() => {
    if (!controller) return;
    const records = (ids) => {
      const store = canvas.layers.get(layerId)?.store;
      return ids.filter((id) => store?.hasNode(id) && !isAnnotationElement(store.getNode(id)));
    };
    const askOf = (args) => {
      const a = argsOf(args);
      const t = a.target;
      const base = { direction: a.direction ?? "both", ...a.to !== void 0 ? { to: a.to } : {} };
      if (t?.kind === "edge" && t.id) {
        const edge = canvas.layers.get(layerId)?.store.getEdge(t.id);
        const ends = !edge ? [] : a.end === "source" ? [edge.source] : a.end === "target" ? [edge.target] : [edge.source, edge.target];
        return { ...base, nodeIds: records(ends), via: a.via ?? String(edge?.type ?? "") };
      }
      const ids = t?.kind === "node" && t.id ? [t.id] : t?.kind === "selection" ? t.nodeIds ?? [] : selectedElementIds(canvas, selectId).nodeIds;
      return { ...base, nodeIds: records(ids), ...a.via !== void 0 ? { via: a.via } : {} };
    };
    const offs = [
      canvas.commands.register(GRAPH_EXPAND_COMMAND, {
        label: "Expand neighbours",
        isEnabled: (_c, args) => !controller.busy && askOf(args).nodeIds.length > 0,
        run: (_c, args) => void controller.expand(askOf(args))
      }),
      canvas.commands.register(GRAPH_COLLAPSE_COMMAND, {
        label: "Collapse",
        isEnabled: (_c, args) => controller.collapsePlan(askOf(args).nodeIds).removeNodes.length > 0,
        run: (_c, args) => controller.collapse(askOf(args).nodeIds)
      })
    ];
    return () => {
      for (const off of offs) off();
    };
  }, [canvas, controller, layerId, selectId]);
  const version = useSyncExternalStore(controller?.subscribe ?? noop, () => controller?.version ?? 0);
  const slots = useMemo(() => controller ? expandMenuSlots(controller) : void 0, [controller]);
  return { controller, slots, version };
}
var note = (id, label) => ({ id, label, disabled: true });
function expandMenuSlots(controller) {
  const run = (ask) => () => void controller.expand(ask);
  return {
    "expand-along": (target, { opening }) => {
      if (target.kind !== "node" || !target.id) return [];
      const nodeId = target.id;
      if (opening) controller.loadOptions(nodeId);
      const state = controller.optionsOf(nodeId);
      const children = !state || state.status === "loading" ? [note("expand-along:loading", "Loading\u2026")] : state.status === "error" ? [note("expand-along:error", `Could not load the options \u2014 ${state.message}`)] : state.options.length === 0 ? [note("expand-along:none", "Nothing to expand")] : state.options.map((o, i) => ({
        id: `expand-along:${i}`,
        label: `${o.name ?? o.via} ${o.direction === "out" ? "\u2192" : "\u2190"} ${o.to}${o.stitch ? " \xB7 stitch" : ""}`,
        shortcut: String(o.count),
        ...controller.busy ? { disabled: true } : { onClick: run({ nodeIds: [nodeId], direction: o.direction, via: o.via, to: o.to, ...o.name !== void 0 ? { name: o.name } : {} }) }
      }));
      return [{ id: "expand-along", label: "Expand along", children }];
    },
    collapse: (target) => {
      const many = target.kind === "selection";
      const ids = many ? [...target.nodeIds ?? []] : target.kind === "node" && target.id ? [target.id] : [];
      if (ids.length === 0) return [];
      const label = many ? "Collapse all" : "Collapse";
      const plan = controller.collapsePlan(ids);
      if (plan.removeNodes.length === 0) {
        const why = many ? "nothing expanded from these yet" : `nothing expanded from ${controller.label(ids[0])} yet`;
        return [note("collapse", plan.added.length === 0 ? `${label} \u2014 ${why}` : `${label} \u2014 what was added is linked elsewhere`)];
      }
      return [
        {
          id: "collapse",
          label,
          shortcut: `${plan.removeNodes.length} of ${plan.added.length}`,
          onClick: () => controller.collapse(ids)
        }
      ];
    },
    "expand-edge": (target) => {
      if (target.kind !== "edge" || !target.id) return [];
      const edge = controller.store?.getEdge(target.id);
      if (!edge) return [];
      const via = String(edge.type ?? "");
      const name = controller.nameOf(via);
      const row = (id, label, nodeIds) => ({
        id,
        label,
        ...controller.busy ? { disabled: true } : { onClick: run({ nodeIds, direction: "both", via }) }
      });
      return [
        row("expand-edge", `Expand along ${name}`, [edge.source, edge.target]),
        row("expand-edge:source", `Expand along ${name} from ${controller.label(edge.source)} only`, [edge.source]),
        row("expand-edge:target", `Expand along ${name} from ${controller.label(edge.target)} only`, [edge.target])
      ];
    }
  };
}
function ExpandStatus({ controller, className }) {
  useSyncExternalStore(controller.subscribe, () => controller.version);
  const status = controller.status;
  if (!status) return null;
  return /* @__PURE__ */ jsxs(
    "div",
    {
      role: "status",
      "aria-live": "polite",
      className: cn(
        "bg-popover text-popover-foreground pointer-events-auto absolute bottom-3 left-1/2 z-[2] flex max-w-[calc(100%-24px)] -translate-x-1/2 items-center gap-1 rounded-md border py-1 pr-1 pl-3 text-sm shadow-md",
        className
      ),
      children: [
        status.tone === "busy" && /* @__PURE__ */ jsx(Spinner, { className: "text-muted-foreground size-3.5 shrink-0" }),
        /* @__PURE__ */ jsx("span", { className: cn("min-w-0 truncate", status.tone === "error" && "text-destructive"), children: status.text }),
        status.more && /* @__PURE__ */ jsxs(Button, { variant: "ghost", size: "xs", onClick: status.more, children: [
          "More ",
          EXPAND_PAGE_SIZE
        ] }),
        status.undo && /* @__PURE__ */ jsx(Button, { variant: "ghost", size: "xs", onClick: status.undo, children: "Undo" }),
        status.tone !== "busy" && /* @__PURE__ */ jsx(Button, { variant: "ghost", size: "icon-xs", "aria-label": "Dismiss", onClick: () => controller.dismiss(), children: /* @__PURE__ */ jsx(X, {}) })
      ]
    }
  );
}
function HiddenStatus({ canvas, className }) {
  const { states: states2, run } = useCommandStates([{ command: "graph.hiddenCount" }], canvas);
  const count2 = Number(states2[0]?.value ?? 0);
  const [, rerender] = useReducer((n) => n + 1, 0);
  useEffect(() => canvas.history.onEntry(() => rerender()), [canvas]);
  const hide = useRef({ count: count2, entry: void 0 });
  useEffect(() => {
    const was = hide.current.count;
    hide.current = { count: count2, entry: count2 > was ? newestUndoableId(canvas) : count2 === 0 ? void 0 : hide.current.entry };
    rerender();
  }, [canvas, count2]);
  if (count2 === 0) return null;
  const entry = hide.current.entry;
  const canUndo = entry !== void 0 && newestUndoableId(canvas) === entry;
  return /* @__PURE__ */ jsxs(
    "div",
    {
      role: "status",
      "aria-live": "polite",
      className: cn(
        "bg-popover text-popover-foreground pointer-events-auto absolute bottom-3 left-3 z-[2] flex items-center gap-1 rounded-md border py-1 pr-1 pl-3 text-sm shadow-md",
        className
      ),
      children: [
        /* @__PURE__ */ jsx(EyeOff, { className: "text-muted-foreground size-3.5 shrink-0", "aria-hidden": true }),
        /* @__PURE__ */ jsxs("span", { className: "whitespace-nowrap", children: [
          count2,
          " hidden"
        ] }),
        /* @__PURE__ */ jsx(Button, { variant: "ghost", size: "xs", onClick: () => void run("graph.showAll"), children: "Show all" }),
        canUndo && /* @__PURE__ */ jsx(Button, { variant: "ghost", size: "xs", onClick: () => canvas.history.undo(), children: "Undo" })
      ]
    }
  );
}
var ANNOTATIONS_COUNT_COMMAND = "annotations.count";
function AnnotationsCountCommand() {
  const canvas = useCanvas();
  const ctx = useAnnotations();
  const text2 = useRef(null);
  const n = ctx.annotations.filter((a) => ctx.onCanvas(a)).length;
  text2.current = n ? `${n} here` : null;
  useEffect(
    () => canvas.commands.register(ANNOTATIONS_COUNT_COMMAND, {
      label: "Annotations on this canvas",
      category: "View",
      value: () => text2.current,
      run: () => {
      }
    }),
    [canvas]
  );
  useEffect(() => canvas.commands.invalidate(), [canvas, n]);
  return null;
}

// src/apps/explorer/defaultExplorerPanels.tsx
function defaultExplorerPanels(options) {
  const { styling, onStylingChange, legend, filter, element, changes, width = 320 } = options;
  return [
    { id: "legend", component: "legend", title: "Legend", icon: "legend", width, options: { ...legend } },
    { id: "filter", component: "filter", title: "Filter", icon: "filter", width, count: "graph.filterCount", options: { ...filter } },
    {
      id: "styling",
      component: "styling",
      title: "Styling",
      icon: "palette",
      width,
      actions: [
        {
          type: "toggle",
          command: "behaviour.toggle",
          args: { id: EXPLORER_IDS.sizeByConnections },
          icon: "size-by-connections",
          label: "Size by connections"
        }
      ],
      // The board paints the styling; the panel only edits it.
      options: { value: styling, onChange: onStylingChange, apply: false }
    },
    {
      id: "element",
      component: "element",
      title: "Element",
      icon: "properties",
      width,
      modes: ["explore", "edit"],
      options: { ...element }
    },
    { id: "pinned", component: "pinned", title: "Pinned", icon: "pin", width, count: "graph.pinnedCount" },
    {
      id: "annotations",
      component: "annotations",
      title: "Annotations",
      icon: "annotations",
      width,
      count: ANNOTATIONS_COUNT_COMMAND
    },
    // Changes, per mode. Exploring, it is what was done on the board — expands,
    // hides, pins, filters — each taken back on its own. Editing, it is the
    // unsaved content and its Save. One rail icon either way.
    {
      id: "board-changes",
      component: "board-changes",
      title: "Changes",
      icon: "changes",
      width,
      modes: ["explore", "annotate"],
      actions: [...HISTORY_TOOLBAR_ITEMS]
    },
    {
      id: "changes",
      component: "changes",
      title: "Changes",
      icon: "changes",
      width,
      modes: ["edit"],
      badge: UNSAVED_COUNT_COMMAND,
      count: UNSAVED_COUNT_COMMAND,
      // Session undo: step back through what this session changed, before it is saved.
      actions: [...HISTORY_TOOLBAR_ITEMS],
      options: { ...changes }
    },
    // Off the rail: the *Find* tool in the row and `/` open it.
    { id: EXPLORER_FIND_PANEL, component: "find", title: "Find", icon: "search", width, rail: false },
    { id: "export", component: "export", title: "Export", icon: "download", width, separatorBefore: true, options: { ...options.export } }
  ];
}
var NOT_HAND = [`!${HAND_TOOL}`];
var SPACE_HAND = { key: " ", tool: HAND_TOOL };
var TOOL_REFS = [{ command: "tool.active" }];
function HandCursor() {
  const canvas = useGraphCanvas();
  const { states: states2 } = useCommandStates(TOOL_REFS, canvas);
  const panning = states2[0]?.value === HAND_TOOL;
  useEffect(() => {
    const el = canvas.renderer?.canvasElement;
    if (!el || !panning) return;
    const before = el.style.cursor;
    el.style.cursor = "grab";
    return () => {
      el.style.cursor = before;
    };
  }, [canvas, panning]);
  return null;
}
function notForTheBoard(e) {
  const el = e.target;
  if (!el) return false;
  if (el.isContentEditable || el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT") return true;
  return !!el.closest?.('[role="menu"], [role="listbox"], [role="dialog"], [role="alertdialog"], [data-radix-popper-content-wrapper]');
}
function EscapeToSelect() {
  const canvas = useGraphCanvas();
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "Escape" || e.defaultPrevented || notForTheBoard(e)) return;
      const tool = canvas.commands.value("tool.active");
      if (tool && tool !== "select") void canvas.commands.run("tool.active", { value: "select" });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [canvas]);
  return null;
}
var EDGE_STATES = {
  hovered: { ...DEFAULT_EDGE_STATES.hovered, strokeAlpha: 1 },
  selected: { ...DEFAULT_EDGE_STATES.selected, strokeAlpha: 1 },
  highlighted: { ...DEFAULT_EDGE_STATES.highlighted, strokeAlpha: 1 },
  proposed: { ...DEFAULT_EDGE_STATES.proposed, strokeAlpha: 1 },
  staged: { ...DEFAULT_EDGE_STATES.staged, strokeAlpha: 1 },
  added: { ...DEFAULT_EDGE_STATES.added, strokeAlpha: 1 },
  drift: { ...DEFAULT_EDGE_STATES.drift, strokeAlpha: 1 }
};
var defaultColor = (type) => typeColor(type);
var THEME_CONFIG = {
  behaviours: { theme: { enabled: true, mode: "document", active: "default", accent: "css-var" } }
};
function ExplorerApp({
  data,
  app,
  overrides,
  config,
  preference,
  className,
  colorForType,
  styling: stylingProp,
  onStylingChange,
  theme = true,
  sizeByConnections = false,
  hoverDegree = 1,
  modes = EXPLORER_MODES,
  menus,
  panelOptions,
  panels,
  panelComponents,
  defaultPanel = "legend",
  panelWidth = 320,
  expand,
  canvasId,
  typeName,
  playbook,
  annotations,
  onAnnotationCreate,
  onAnnotationUpdate,
  onAnnotationDelete,
  onLoadRecords,
  annotationView,
  onAnnotationViewChange,
  annotationActor,
  narrationIcon,
  policies,
  onReady,
  onViewTargetChange,
  onLayoutStart,
  onLayoutEnd,
  onSlowLayout,
  slowLayoutMs = 400,
  children
}) {
  const [canvas, setCanvas] = useState(null);
  const density = useCanvasDensity();
  const [bridged, setBridged] = useState(null);
  const ready = useCallback(
    (c) => {
      setCanvas(c);
      c?.setLayoutPresets(EXPLORER_LAYOUT_PRESETS);
      onReady?.(c);
    },
    [onReady]
  );
  const colorRef = useRef(colorForType ?? defaultColor);
  colorRef.current = colorForType ?? defaultColor;
  const merged = useMemo(
    () => mergeConfig(
      deepMerge(explorerConfig((type, kind) => colorRef.current(type, kind)), theme ? THEME_CONFIG : {}),
      config ?? {},
      resolveToolbarItem
    ),
    [config, theme]
  );
  const [ownStyling, setOwnStyling] = useState({});
  const styling = stylingProp ?? ownStyling;
  const setStyling = onStylingChange ?? setOwnStyling;
  useApplyTypeStyling(canvas, EXPLORER_IDS.graph, styling, true);
  const edgeCount = data.edges.length;
  useEffect(() => {
    canvas?.layers.get(EXPLORER_IDS.graph)?.setEdgeDefaults({ strokeAlpha: edgeAlphaForCount(edgeCount) });
  }, [canvas, edgeCount]);
  const explorerMenus = useMemo(
    () => menus ? {
      canvas: mergeItems(EXPLORER_MENUS.canvas, menus.canvas ?? []),
      node: mergeItems(EXPLORER_MENUS.node, menus.node ?? []),
      edge: mergeItems(EXPLORER_MENUS.edge, menus.edge ?? []),
      selection: mergeItems(EXPLORER_MENUS.selection, menus.selection ?? [])
    } : EXPLORER_MENUS,
    [menus]
  );
  const canAnnotate = annotationActor?.canWrite !== false;
  const whyNot = annotationActor?.whyNot;
  const explorerModes = useMemo(
    () => modes.map(
      (m) => m.id === "annotate" && !canAnnotate ? { ...m, disabled: true, description: whyNot ?? "You can view annotations \u2014 ask an admin to annotate" } : m
    ),
    [modes, canAnnotate, whyNot]
  );
  const rail = useMemo(() => {
    const defaults = defaultExplorerPanels({ width: panelWidth, ...panelOptions, styling, onStylingChange: setStyling });
    return panels ? panels(defaults) : defaults;
  }, [panelOptions, panelWidth, styling, setStyling, panels]);
  const widgets = useMemo(
    () => ({
      presenter: ({ canvas: c }) => /* @__PURE__ */ jsx(
        PlaybookPresenter,
        {
          canvas: c,
          variant: "compact",
          className: "w-[540px] shadow-lg",
          ...narrationIcon ? { narrationIcon } : {}
        }
      )
    }),
    [narrationIcon]
  );
  const framed = (overrides?.layout ?? app?.layout ?? EXPLORER_APP.layout) === "framed";
  const appSpec = useMemo(
    () => ({ ...app ?? EXPLORER_APP, panels: rail, ...defaultPanel ? { defaultPanel } : {} }),
    [app, rail, defaultPanel]
  );
  return /* @__PURE__ */ jsx(AnnotationsBridgeContext.Provider, { value: bridged, children: /* @__PURE__ */ jsx(
    GraphCanvasApp,
    {
      data,
      app: appSpec,
      ...overrides ? { overrides } : {},
      config: merged,
      bundle: false,
      theme: false,
      widgets,
      ...panelComponents ? { panels: panelComponents } : {},
      ...preference ? { preference, instanceKey: preference } : {},
      ...className ? { className } : {},
      ...framed ? { header: { left: null }, footer: { left: /* @__PURE__ */ jsx(GraphStatusBar, {}), right: /* @__PURE__ */ jsx(CanvasMessageBar, {}) } } : { showHeader: false },
      children: /* @__PURE__ */ jsxs(
        AnnotationsProvider,
        {
          ...annotations ? { annotations } : {},
          ...onAnnotationCreate ? { onCreate: onAnnotationCreate } : {},
          ...onAnnotationUpdate ? { onUpdate: onAnnotationUpdate } : {},
          ...onAnnotationDelete ? { onDelete: onAnnotationDelete } : {},
          ...onLoadRecords ? { onLoadRecords } : {},
          ...annotationView ? { view: annotationView } : {},
          ...onAnnotationViewChange ? { onViewChange: onAnnotationViewChange } : {},
          ...annotationActor ? { actor: annotationActor } : {},
          children: [
            theme && /* @__PURE__ */ jsxs(Fragment$1, { children: [
              /* @__PURE__ */ jsx(ThemeBehaviour, { id: "theme" }),
              /* @__PURE__ */ jsx(CanvasThemeSync, { source: theme === "tokens" ? "tokens" : "library" })
            ] }),
            /* @__PURE__ */ jsx(BackgroundLayer, { id: EXPLORER_IDS.background }),
            /* @__PURE__ */ jsx(GraphLayer, { id: EXPLORER_IDS.graph, data, edge: { state: EDGE_STATES } }),
            /* @__PURE__ */ jsx(D3ForceLayout, { id: EXPLORER_IDS.layout, targetLayerId: EXPLORER_IDS.graph }),
            /* @__PURE__ */ jsx(ElkLayout, { id: EXPLORER_IDS.elk, targetLayerId: EXPLORER_IDS.graph }),
            /* @__PURE__ */ jsx(
              NodeCentralityBehaviour,
              {
                id: EXPLORER_IDS.sizeByConnections,
                targetLayerId: EXPLORER_IDS.graph,
                enabled: sizeByConnections,
                minSize: EXPLORER_CENTRALITY.minSize,
                maxSize: EXPLORER_CENTRALITY.maxSize
              }
            ),
            /* @__PURE__ */ jsx(
              EdgeLODBehaviour,
              {
                id: EXPLORER_IDS.edgeThin,
                targetLayerId: EXPLORER_IDS.graph,
                enabled: thinsEdges(edgeCount),
                minZoom: EDGE_DENSITY.thinBelowZoom,
                keepFraction: EDGE_DENSITY.thinKeep,
                keepBy: "sample"
              }
            ),
            /* @__PURE__ */ jsx(DragPanBehaviour, { id: "pan" }),
            /* @__PURE__ */ jsx(DragNodeBehaviour, { id: "drag-node", targetLayerId: EXPLORER_IDS.graph, modes: NOT_HAND }),
            /* @__PURE__ */ jsx(WheelZoomBehaviour, { id: "wheel" }),
            /* @__PURE__ */ jsx(PinchZoomBehaviour, { id: "pinch" }),
            /* @__PURE__ */ jsx(FocusBehaviour, { id: "focus", targetLayerId: EXPLORER_IDS.graph }),
            /* @__PURE__ */ jsx(HoverActivateBehaviour, { id: "hover", targetLayerId: EXPLORER_IDS.graph, degree: hoverDegree, state: "highlighted" }),
            /* @__PURE__ */ jsx(ClickSelectBehaviour, { id: EXPLORER_IDS.clickSelect, targetLayerId: EXPLORER_IDS.graph, multiple: true }),
            /* @__PURE__ */ jsx(BrushSelectBehaviour, { id: "brush-select", targetLayerId: EXPLORER_IDS.graph, modes: NOT_HAND }),
            /* @__PURE__ */ jsx(LassoSelectBehaviour, { id: "lasso-select", targetLayerId: EXPLORER_IDS.graph, modes: NOT_HAND }),
            /* @__PURE__ */ jsx(ClickViewBehaviour, { id: "click-view", targetLayerId: EXPLORER_IDS.graph }),
            /* @__PURE__ */ jsx(KeyboardShortcutsBehaviour, { id: EXPLORER_IDS.keys, bindings: EXPLORER_SHORTCUTS }),
            /* @__PURE__ */ jsx(ExplorerHoverCard, { inspect: policies?.inspect ?? "popover" }),
            /* @__PURE__ */ jsx(TextResolutionLODBehaviour, { id: "label-lod", targetLayerId: EXPLORER_IDS.graph }),
            /* @__PURE__ */ jsx(AppModes, { modes: explorerModes, escapeTo: "explore" }),
            /* @__PURE__ */ jsx(AppToolKeys, {}),
            /* @__PURE__ */ jsx(ClickInspectBehaviour, { id: EXPLORER_IDS.clickInspect, targetLayerId: EXPLORER_IDS.graph }),
            /* @__PURE__ */ jsx(EditTools, {}),
            /* @__PURE__ */ jsx(UnsavedChangesBehaviour, {}),
            /* @__PURE__ */ jsx(UnsavedGhostLayer, {}),
            /* @__PURE__ */ jsx(AppToolKeys, { mode: "annotate", keys: ANNOTATE_TOOL_KEYS, hold: null }),
            /* @__PURE__ */ jsx(AppToolKeys, { mode: WORK_MODES, keys: NO_KEYS, hold: SPACE_HAND }),
            /* @__PURE__ */ jsx(HandCursor, {}),
            /* @__PURE__ */ jsx(AnnotationsProjection, {}),
            /* @__PURE__ */ jsx(AnnotationsCountCommand, {}),
            /* @__PURE__ */ jsx(AnnotationsBridgeSource, { onValue: setBridged }),
            /* @__PURE__ */ jsx(AnnotationsOverlay, { panelWidth }),
            /* @__PURE__ */ jsx(
              MiniMapLayer,
              {
                id: EXPLORER_IDS.minimap,
                backgroundLayerId: EXPLORER_IDS.background,
                position: "bottom-left",
                width: APP_DOCK.width,
                height: APP_DOCK.minimapHeight,
                margin: { x: APP_EDGE, y: APP_EDGE + (framed ? 0 : APP_DOCK.barHeight) }
              }
            ),
            /* @__PURE__ */ jsx(
              Toolbar,
              {
                id: "row",
                region: framed ? "header-left" : "top-left",
                offset: APP_EDGE,
                surface: "hairline",
                modes: [...WORK_MODES],
                items: [...EXPLORER_ROW_ITEMS]
              }
            ),
            /* @__PURE__ */ jsx(
              Toolbar,
              {
                id: "row-view",
                region: framed ? "header-left" : "top-left",
                offset: APP_EDGE,
                surface: "hairline",
                modes: [...VIEW_MODES],
                fade: "idle",
                items: [...EXPLORER_VIEW_ROW_ITEMS]
              }
            ),
            /* @__PURE__ */ jsx(
              Toolbar,
              {
                id: "dock",
                region: framed ? "footer-center" : "bottom-left",
                offset: APP_EDGE,
                ...framed ? {} : { width: APP_DOCK.width },
                surface: "hairline",
                modes: [...WORK_MODES],
                items: [...EXPLORER_DOCK_ITEMS]
              }
            ),
            /* @__PURE__ */ jsx(
              Toolbar,
              {
                id: "presenter",
                region: "bottom",
                offset: APP_EDGE,
                surface: false,
                modes: ["present"],
                items: [{ type: "widget", widget: "presenter", density: "full" }]
              }
            ),
            density !== null && // Quiet's one control: the legend, opened from a chip, on a board only.
            /* @__PURE__ */ jsx(
              Toolbar,
              {
                id: "legend-chip",
                region: "bottom-right",
                offset: APP_EDGE,
                surface: "hairline",
                modes: [...WORK_MODES],
                items: [{ type: "panel", key: "legend-chip", panel: "legend", icon: "legend", label: "Legend", text: "Legend", density: "quiet" }]
              }
            ),
            /* @__PURE__ */ jsx(ExplorerMenus, { menus: explorerMenus, expand, canvasId, typeName }),
            /* @__PURE__ */ jsx(AppLayoutPopover, {}),
            /* @__PURE__ */ jsx(ApplyExplorerPolicies, { ...policies ?? {}, playbook }),
            /* @__PURE__ */ jsx(ExplorerElementInspect, { inspect: policies?.inspect ?? "popover" }),
            /* @__PURE__ */ jsx(
              LayoutProgress,
              {
                onLayoutStart,
                onLayoutEnd,
                onSlowLayout,
                slowLayoutMs
              }
            ),
            onViewTargetChange && /* @__PURE__ */ jsx(ViewTarget, { onChange: onViewTargetChange }),
            children,
            /* @__PURE__ */ jsx(ExplorerReady, { onReady: ready })
          ]
        }
      )
    }
  ) });
}
function ExplorerMenus({
  menus,
  expand,
  canvasId,
  typeName
}) {
  const canvas = useGraphCanvas();
  const { controller, slots, version } = useExpand(canvas, expand, {
    ...canvasId !== void 0 ? { canvasId } : {},
    layerId: EXPLORER_IDS.graph,
    selectId: EXPLORER_IDS.clickSelect
  });
  return /* @__PURE__ */ jsxs(Fragment$1, { children: [
    /* @__PURE__ */ jsx(AppContextMenus, { menus, ...slots ? { slots, version } : {}, ...typeName ? { typeName } : {} }),
    controller && /* @__PURE__ */ jsx(ExpandStatus, { controller }),
    /* @__PURE__ */ jsx(HiddenStatus, { canvas })
  ] });
}
function ExplorerReady({ onReady }) {
  const canvas = useGraphCanvas();
  useEffect(() => {
    onReady(canvas);
    return () => onReady(null);
  }, [canvas, onReady]);
  return null;
}
function EditTools() {
  const canvas = useGraphCanvas();
  return /* @__PURE__ */ jsxs(Fragment$1, { children: [
    /* @__PURE__ */ jsx(
      CreateNodeBehaviour,
      {
        id: "create-node",
        targetLayerId: EXPLORER_IDS.graph,
        modes: ["add"],
        createNode: (at) => ({
          id: newElementId(),
          type: UNKNOWN_TYPE,
          position: { x: at.x, y: at.y },
          locked: true
        }),
        onNodeCreate: (n) => openElementEditor(canvas, "node", n.id, true)
      }
    ),
    /* @__PURE__ */ jsx(
      DrawEdgeBehaviour,
      {
        id: "draw-edge",
        targetLayerId: EXPLORER_IDS.graph,
        modes: ["connect"],
        createEdge: (source, target) => ({
          id: newElementId(),
          type: UNKNOWN_TYPE,
          source,
          target
        }),
        onEdgeCreate: (e) => openElementEditor(canvas, "edge", e.id, true)
      }
    )
  ] });
}
function ApplyExplorerPolicies({
  unsavedGuard = true,
  modeTidy = true,
  playbook
}) {
  const canvas = useGraphCanvas();
  const mode = useAppMode(canvas);
  useUnsavedGuard({ enabled: unsavedGuard }, canvas);
  useEffect(() => {
    canvas.behaviours.get("drag-node")?.setModes?.(["select", "add", "delete"]);
  }, [canvas]);
  useEffect(() => {
    if (playbook) void canvas.playbook.load(playbook);
  }, [canvas, playbook]);
  useEffect(() => {
    if (!modeTidy || !mode) return;
    tidyForMode(canvas, mode);
  }, [canvas, mode, modeTidy]);
  const density = useCanvasDensity();
  useEffect(() => {
    if (density === null) return;
    canvas.layers.get(EXPLORER_IDS.minimap)?.setVisible(density === "full" && (!mode || WORK_MODES.includes(mode)));
  }, [canvas, mode, density]);
  return null;
}
function ExplorerHoverCard({ inspect }) {
  const canvas = useGraphCanvas();
  const mode = useAppMode(canvas);
  return /* @__PURE__ */ jsx(
    HoverElementPreviewBehaviour,
    {
      id: EXPLORER_IDS.hoverPreview,
      targetLayerId: EXPLORER_IDS.graph,
      enabled: mode !== null && WORK_MODES.includes(mode),
      renderCard: (snapshot) => (
        // The node whose card is open at it shows no hover card on top of that card.
        inspect === "popover" && mode === "explore" && canvas.behaviours.get(EXPLORER_IDS.clickInspect)?.getTarget()?.id === snapshot.id ? null : /* @__PURE__ */ jsx("div", { className: "bg-popover text-popover-foreground border-border pointer-events-none w-56 rounded-md border shadow-md", children: /* @__PURE__ */ jsx(ElementCard, { canvas, elementId: snapshot.id, size: "hover" }) })
      )
    }
  );
}
function ExplorerElementInspect({ inspect }) {
  const canvas = useGraphCanvas();
  const mode = useAppMode(canvas);
  const [nodeId, setNodeId] = useState(null);
  const inspector = useCallback(() => canvas.behaviours.get(EXPLORER_IDS.clickInspect), [canvas]);
  useEffect(() => {
    if (inspect === "none") return;
    return inspector()?.events.on("inspect:change", (t) => {
      if (t === null) {
        setNodeId(null);
        return;
      }
      const layer = canvas.layers.get(EXPLORER_IDS.graph);
      const el = t.kind === "edge" ? layer?.store.getEdge(t.id) : layer?.store.getNode(t.id);
      if (isAnnotationElement(el)) return;
      const now = canvas.commands.value(APP_MODE_COMMAND) ?? "explore";
      if (inspect === "popover" && now === "explore" && t.kind === "node") {
        setNodeId(t.id);
        return;
      }
      setNodeId(null);
      openAppPanel(canvas, "element");
    });
  }, [canvas, inspect, inspector]);
  const close = useCallback(() => {
    setNodeId(null);
    inspector()?.clear();
  }, [inspector]);
  const openRef = useRef(false);
  openRef.current = nodeId !== null;
  useEffect(() => {
    if (mode !== "explore" && openRef.current) close();
  }, [mode, close]);
  useEffect(() => {
    if (nodeId === null) return;
    const store = canvas.layers.get(EXPLORER_IDS.graph)?.store;
    if (!store) return;
    const offs = [
      store.events.on("node:remove", (e) => {
        if (e.nodeId === nodeId) close();
      }),
      store.events.on("node:visibility", (e) => {
        if (e.nodeId === nodeId && e.hidden) close();
      })
    ];
    return () => {
      for (const off of offs) off();
    };
  }, [canvas, nodeId, close]);
  const openPanel = useCallback(() => {
    setNodeId(null);
    openAppPanel(canvas, "element");
  }, [canvas]);
  if (inspect !== "popover") return null;
  return /* @__PURE__ */ jsx(ElementPopover, { canvas, nodeId, layerId: EXPLORER_IDS.graph, onClose: close, onOpenPanel: openPanel });
}
var NO_KEYS = {};
function tidyForMode(canvas, mode) {
  if (mode !== "edit") void canvas.commands.run("tool.active", { value: "select" });
  canvas.layers.get(EXPLORER_IDS.minimap)?.setVisible(WORK_MODES.includes(mode));
  if (mode === "present" && canvas.playbook.index < 0 && canvas.playbook.steps.length > 0) void canvas.playbook.next();
}
function LayoutProgress({
  onLayoutStart,
  onLayoutEnd,
  onSlowLayout,
  slowLayoutMs
}) {
  const canvas = useGraphCanvas();
  const nodeCount = useRef(0);
  const timer = useRef(null);
  const dismiss = useRef(null);
  const userStopped = useRef(false);
  const clearSlow = useCallback(() => {
    if (timer.current !== null) clearTimeout(timer.current);
    timer.current = null;
    dismiss.current?.();
    dismiss.current = null;
  }, []);
  useEffect(() => clearSlow, [clearSlow]);
  useCanvasEvent("layout:run:start", (e) => {
    if (e.id !== EXPLORER_IDS.layout) return;
    const n = e.nodeCount ?? 0;
    nodeCount.current = n;
    userStopped.current = false;
    canvas.showMessage(`Laying out ${n} nodes\u2026`);
    onLayoutStart?.({ nodeCount: n });
    clearSlow();
    if (!onSlowLayout) return;
    timer.current = setTimeout(() => {
      timer.current = null;
      dismiss.current = onSlowLayout({
        nodeCount: n,
        cancel: () => {
          userStopped.current = true;
          canvas.stopLayout();
        }
      }) ?? null;
    }, slowLayoutMs);
  });
  useCanvasEvent("layout:run:progress", (e) => {
    if (e.id !== EXPLORER_IDS.layout) return;
    canvas.showMessage(`Laying out ${nodeCount.current} nodes \xB7 ${e.done} / ${e.total}`);
  });
  useCanvasEvent("layout:run:end", (e) => {
    if (e.id !== EXPLORER_IDS.layout) return;
    clearSlow();
    onLayoutEnd?.({ nodeCount: nodeCount.current, reason: e.reason ?? "stopped" });
    if (e.reason === "settled") canvas.showMessage("Graph ready", 3e3);
    else if (userStopped.current) canvas.showMessage("Layout cancelled \u2014 nodes drawn where they were", 4e3);
  });
  return null;
}
function ViewTarget({ onChange }) {
  const ctx = useViewContext();
  const id = ctx?.id ?? null;
  useEffect(() => onChange(id), [id, onChange]);
  return null;
}
function useSidePanels(panels, options = {}) {
  const { defaultOpenId = null, section } = options;
  const [openId, setOpen] = useState(defaultOpenId);
  const toggle = (id) => setOpen((cur) => cur === id ? null : id);
  const items = panels.map((p) => ({
    type: "toggle",
    key: p.id,
    icon: p.icon,
    ...p.activeIcon ? { activeIcon: p.activeIcon } : {},
    label: `${p.label}: hidden`,
    activeLabel: p.activeLabel ?? `${p.label}: shown`,
    active: openId === p.id,
    onToggle: () => toggle(p.id)
  }));
  const active = panels.find((p) => p.id === openId);
  const region = active ? {
    content: (ctx) => active.render(ctx.canvas),
    defaultSize: active.defaultSize ?? section?.defaultSize ?? "360px",
    minSize: active.minSize ?? section?.minSize,
    maxSize: active.maxSize ?? section?.maxSize,
    collapsible: active.collapsible ?? section?.collapsible ?? true
  } : void 0;
  return { openId, open: setOpen, toggle, items, region };
}
function CanvasControlsToolbar({
  icons,
  orientation = "vertical",
  fitLayerId = "graph",
  showZoom = true,
  showFit = true,
  locked,
  onToggleLock,
  canvas,
  children,
  className
}) {
  const specs = catalogItems([...showZoom ? ["zoom-in", "zoom-out"] : [], ...showFit ? [{ key: "fit", args: { layerId: fitLayerId } }] : []]);
  const items = [...useToolbarItems(specs, { canvas })];
  if (locked !== void 0 && onToggleLock) {
    items.push({
      type: "toggle",
      key: "lock",
      icon: LockOpen,
      activeIcon: Lock,
      label: "Lock view",
      activeLabel: "Unlock view",
      active: locked,
      onToggle: onToggleLock
    });
  }
  if (children) {
    items.push({ type: "custom", key: "children", render: () => children });
  }
  return /* @__PURE__ */ jsx(ToolbarControls, { items: applyIconOverrides(items, icons), orientation, className });
}
function GraphToolbar({
  layout,
  layoutOptions,
  onLayoutChange,
  selectMode,
  selectModeOptions,
  onSelectModeChange,
  edgeTypeLayerId = "graph",
  edgeTypes,
  edgeTypeLabels,
  edgeTypeIcons,
  clearLayerId = "graph",
  clearIcon,
  canvas,
  className
}) {
  const edgeItems = useStyleEditorSection({
    ...edgeTypeLayerId != null ? { layerId: edgeTypeLayerId } : {},
    ...edgeTypes ? { types: edgeTypes } : {},
    ...edgeTypeLabels ? { labels: edgeTypeLabels } : {},
    ...edgeTypeIcons ? { icons: edgeTypeIcons } : {},
    canvas
  });
  const { remove, hasSelection } = useClipboard({}, canvas);
  const { clear } = useClearGraph(clearLayerId, canvas);
  const items = [
    { type: "select", key: "layout", label: "Layout", value: layout, options: layoutOptions, onChange: onLayoutChange },
    { type: "select", key: "select-mode", label: "Select", value: selectMode, options: selectModeOptions, onChange: onSelectModeChange },
    ...edgeTypeLayerId != null ? edgeItems : [],
    {
      type: "button",
      key: "erase",
      icon: clearIcon,
      label: hasSelection ? "Erase selection" : "Clear canvas",
      ...hasSelection ? { text: "Selection" } : {},
      onClick: hasSelection ? remove : () => clear()
    }
  ];
  return /* @__PURE__ */ jsx(ToolbarControls, { items, orientation: "horizontal", className });
}

// src/toolbars/joinGroups.ts
function joinGroups(groups) {
  const present = groups.filter((g) => g.length > 0);
  return present.flatMap((g, i) => i === 0 ? [...g] : [{ type: "divider", key: `d${i}` }, ...g]);
}
var DEFAULT_LAYOUTS = {
  "d3-force": () => new D3ForceLayout$1({
    charge: { strength: -160 },
    link: { distance: 56 },
    collide: { radius: 14 },
    animate: false
  })
};
var DEFAULT_LAYOUT_LABEL = { "d3-force": "Force (d3)" };
var NoIcon2 = () => null;
function useLayoutItems(props, segmented) {
  const layerId = props.layerId ?? "graph";
  const layouts = props.layouts ?? DEFAULT_LAYOUTS;
  const layoutLabel = props.layoutLabel ?? DEFAULT_LAYOUT_LABEL;
  const lay = useLayout(layouts, {
    layerId,
    labels: layoutLabel,
    initial: Object.keys(layouts)[0],
    applyInitial: props.applyInitialLayout ?? false
  });
  const items = [];
  if (Object.keys(lay.layoutOptions).length > 0) {
    items.push({
      type: "select",
      key: "layout",
      label: "Layout",
      value: lay.layout,
      options: lay.layoutOptions,
      ...segmented ? { display: "segmented" } : {},
      disabled: false,
      onChange: (value) => {
        if (value) lay.applyLayout(value);
      }
    });
  }
  const running = lay.isRunning;
  const runLabel = running ? "Stop layout" : "Run layout";
  const runIcon = DEFAULT_TOOLBAR_ICONS[running ? "stop" : "play"];
  items.push({
    type: "button",
    key: "run-layout",
    icon: runIcon ?? NoIcon2,
    label: runLabel,
    ...runIcon ? {} : { text: runLabel },
    disabled: false,
    onClick: () => running ? lay.stopLayout() : lay.applyLayout(lay.layout)
  });
  return items;
}
function selectSpecs(segmented) {
  return [{ type: "choice", key: "select-mode", command: "select.mode", label: "Select", ...segmented ? { display: "segmented" } : {} }];
}
function styleSpecs(layerId) {
  return [{ type: "choice", key: "edge-type", command: "graph.edgeType", args: { layerId }, label: "Edge" }];
}
function useBar(specs, layout, props) {
  const canvas = useGraphCanvas();
  const items = useToolbarItems(specs, { canvas });
  const withLayout = layout.length > 0 ? [...items, ...items.length > 0 ? [{ type: "divider", key: "d-layout" }] : [], ...layout] : items;
  const extra = typeof props.extraItems === "function" ? props.extraItems(canvas) : props.extraItems ?? [];
  const all = extra.length > 0 ? [...withLayout, ...withLayout.length > 0 ? [{ type: "divider", key: "d-extra" }] : [], ...extra] : withLayout;
  return /* @__PURE__ */ jsx(ToolbarControls, { items: applyIconOverrides(all, props.icons), orientation: props.orientation ?? "horizontal", className: props.className });
}
function GraphControlsToolbarLite(props) {
  const layerId = props.layerId ?? "graph";
  const s = {
    layout: true,
    selectMode: true,
    view: true,
    grid: true,
    ...props.sections
  };
  const layout = useLayoutItems(props, false);
  const specs = joinGroups([
    s.selectMode ? selectSpecs(false) : [],
    s.view ? catalogItems([{ key: "fit", args: { layerId } }, "lock"]) : [],
    s.grid ? catalogItems(["grid"]) : []
  ]);
  return useBar(specs, s.layout ? layout : [], props);
}
function GraphControlsToolbarFullBody(props) {
  const layerId = props.layerId ?? "graph";
  const s = {
    history: true,
    layout: true,
    selectMode: true,
    style: true,
    edit: true,
    view: true,
    grid: true,
    ...props.sections
  };
  const layout = useLayoutItems(props, true);
  const specs = joinGroups([
    s.history ? catalogItems(["undo", "redo"]) : [],
    s.selectMode ? selectSpecs(true) : [],
    s.style ? styleSpecs(layerId) : [],
    s.edit ? catalogItems([{ key: "erase", args: { layerId } }]) : [],
    s.view ? catalogItems([{ key: "fit", args: { layerId } }, "lock"]) : [],
    s.grid ? catalogItems(["grid"]) : []
  ]);
  return useBar(specs, s.layout ? layout : [], props);
}
function GraphControlsToolbar(props) {
  const layerId = props.layerId ?? "graph";
  return /* @__PURE__ */ jsx(GraphClipboardProvider, { layerId, children: /* @__PURE__ */ jsx(GraphControlsToolbarFullBody, { ...props }) });
}
function EditToolbar({
  icons,
  orientation = "horizontal",
  showClear = true,
  clickSelectId,
  layerId,
  canvas,
  className
}) {
  const selection = clickSelectId ? { clickSelectId } : void 0;
  const specs = [
    { type: "command", key: "cut", command: "clipboard.cut", ...selection ? { args: selection } : {}, icon: "scissors", label: "Cut" },
    { type: "command", key: "copy", command: "clipboard.copy", ...selection ? { args: selection } : {}, icon: "copy", label: "Copy" },
    { type: "command", key: "paste", command: "clipboard.paste", ...selection ? { args: selection } : {}, icon: "clipboard-paste", label: "Paste" },
    ...showClear ? catalogItems([
      {
        key: "erase",
        ...layerId || clickSelectId ? { args: { ...layerId ? { layerId } : {}, ...clickSelectId ? { clickSelectId } : {} } } : {}
      }
    ]) : []
  ];
  const items = useToolbarItems(specs, { canvas });
  return /* @__PURE__ */ jsx(ToolbarControls, { items: applyIconOverrides(items, icons), orientation, className });
}
function ViewToolbar({
  icons,
  orientation = "vertical",
  showLock = true,
  layerId = "graph",
  lockBehaviourIds,
  canvas,
  className
}) {
  const specs = catalogItems([
    "zoom-in",
    "zoom-out",
    { key: "fit", args: { layerId } },
    ...showLock ? [lockBehaviourIds ? { key: "lock", args: { behaviourIds: [...lockBehaviourIds] } } : "lock"] : []
  ]);
  const items = useToolbarItems(specs, { canvas });
  return /* @__PURE__ */ jsx(ToolbarControls, { items: applyIconOverrides(items, icons), orientation, className });
}
function GridToolbar({
  icons,
  orientation = "horizontal",
  backgroundLayerId,
  patternType,
  canvas,
  className
}) {
  const specs = catalogItems([
    {
      key: "grid",
      ...backgroundLayerId || patternType ? { args: { ...backgroundLayerId ? { layerId: backgroundLayerId } : {}, ...patternType ? { patternType } : {} } } : {}
    }
  ]);
  const items = useToolbarItems(specs, { canvas });
  return /* @__PURE__ */ jsx(ToolbarControls, { items: applyIconOverrides(items, icons), orientation, className });
}
function GraphLayoutToolbar({
  layouts,
  selectModeBehaviourIds,
  layoutLabels,
  selectModeLabels,
  selectModeIcons,
  initialLayout,
  initialSelectMode,
  onSelectModeChange,
  layerId,
  canvas,
  className
}) {
  const layoutItems = useLayoutsSection({
    layouts,
    ...layoutLabels ? { labels: layoutLabels } : {},
    ...initialLayout ? { initial: initialLayout } : {},
    ...layerId ? { layerId } : {},
    canvas
  });
  const { mode, modeOptions, setMode } = useSelectMode(
    selectModeBehaviourIds,
    { ...initialSelectMode ? { initial: initialSelectMode } : {}, ...selectModeLabels ? { labels: selectModeLabels } : {} },
    canvas
  );
  useEffect(() => {
    onSelectModeChange?.(mode);
  }, [mode, onSelectModeChange]);
  const items = [
    ...layoutItems,
    { type: "divider", key: "layout-sep" },
    { type: "select", key: "select-mode", label: "Select", value: mode, options: modeOptions, icons: selectModeIcons, onChange: setMode }
  ];
  return /* @__PURE__ */ jsx(ToolbarControls, { items, orientation: "horizontal", className });
}
var DEFAULT_TOOLS = ["select", "add", "connect", "delete"];
var DEFAULT_LABELS = {
  select: "Select",
  add: "Add node",
  connect: "Connect",
  delete: "Delete"
};
var TOOL_ICONS = {
  select: "pointer",
  add: "plus",
  connect: "spline",
  delete: "eraser"
};
function ModellerToolbar({
  icons,
  tools = DEFAULT_TOOLS,
  labels,
  nodeKinds,
  nodeKindIcons,
  showHistory = true,
  showClear = true,
  layerId = "graph",
  orientation = "horizontal",
  canvas,
  className
}) {
  const { tool } = useTool();
  const kindIcons = useMemo(
    () => nodeKindIcons ? Object.fromEntries(Object.entries(nodeKindIcons).map(([k, Icon]) => [`kind:${k}`, Icon])) : void 0,
    [nodeKindIcons]
  );
  const toolSpecs = tools.map((t) => ({
    type: "toggle",
    key: t,
    command: "tool.active",
    args: { value: t },
    icon: TOOL_ICONS[t],
    label: labels?.[t] ?? DEFAULT_LABELS[t]
  }));
  if (tool === "add" && nodeKinds && Object.keys(nodeKinds).length > 0) {
    toolSpecs.push({
      type: "choice",
      key: "node-kind",
      command: "tool.nodeKind",
      label: "Shape",
      options: Object.entries(nodeKinds).map(([value, label]) => ({
        value,
        label,
        ...nodeKindIcons?.[value] ? { icon: `kind:${value}` } : {}
      }))
    });
  }
  const specs = joinGroups([
    toolSpecs,
    showHistory ? catalogItems(["undo", "redo"]) : [],
    showClear ? catalogItems([{ key: "erase", icon: "trash", args: { layerId } }]) : []
  ]);
  const items = useToolbarItems(specs, { canvas, ...kindIcons ? { icons: kindIcons } : {} }).map((it) => it.key === "node-kind" && it.type === "select" ? { ...it, triggerLabelOnly: false } : it);
  return /* @__PURE__ */ jsx(ToolbarControls, { items: applyIconOverrides(items, icons), orientation, className });
}
function ClearCanvasToolbar({
  targetLayerId = "graph",
  label = "Clear canvas",
  triggerText,
  triggerIcon: TriggerIcon = Trash2,
  tooltipSide = "bottom",
  canvas,
  className
}) {
  const { clear } = useClearGraph(targetLayerId, canvas);
  return /* @__PURE__ */ jsx(Tooltipped, { label, side: tooltipSide, children: /* @__PURE__ */ jsxs(
    Button,
    {
      variant: "ghost",
      size: triggerText ? "sm" : "icon",
      "aria-label": label,
      onClick: clear,
      className,
      children: [
        /* @__PURE__ */ jsx(TriggerIcon, { size: 16 }),
        triggerText
      ]
    }
  ) });
}
function GeoToolsToolbar({
  drawId = "draw",
  measureId = "measure",
  featuresLayerId = "geo",
  exportName = "features",
  showExport = true,
  orientation = "horizontal",
  canvas,
  className
}) {
  const resolved = useResolvedCanvas(canvas);
  const [, refresh] = useReducer((n) => n + 1, 0);
  const behaviour = (id) => resolved.behaviours.get(id);
  useEffect(() => {
    const offs = [drawId, measureId].map((id) => behaviour(id)?.subscribe(refresh));
    return () => offs.forEach((off) => off?.());
  }, [resolved, drawId, measureId]);
  const current = (id) => behaviour(id)?.getOptions().tool ?? null;
  const pick = (id, tool) => {
    const turningOff = current(id) === tool;
    const other = id === drawId ? measureId : drawId;
    resolved.update({
      behaviours: {
        [id]: { enabled: true, tool: turningOff ? null : tool },
        [other]: { tool: null }
      }
    });
  };
  const toggle = (id, tool, label, icon2) => ({
    type: "toggle",
    key: `${id}-${tool}`,
    icon: icon2,
    label,
    activeLabel: `${label} (Esc to leave)`,
    active: current(id) === tool,
    onToggle: () => pick(id, tool)
  });
  const items = [
    toggle(drawId, "polygon", "Draw polygon", Hexagon),
    toggle(drawId, "line", "Draw line", Spline),
    toggle(drawId, "circle", "Draw circle (centre, then radius)", MapPin),
    toggle(measureId, "distance", "Measure distance", Ruler),
    toggle(measureId, "area", "Measure area", SquareDashed)
  ];
  if (showExport) {
    items.push({
      type: "button",
      key: "export-geojson",
      icon: Download,
      label: "Export drawn features as GeoJSON",
      onClick: () => {
        const layer = resolved.layers.get(featuresLayerId);
        if (!layer) return;
        const blob = new Blob([layer.toGeoJSONString({ pretty: true })], { type: "application/geo+json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = /\.(geo)?json$/i.test(exportName) ? exportName : `${exportName}.geojson`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 0);
      }
    });
  }
  return /* @__PURE__ */ jsx(ToolbarControls, { items, orientation, className });
}
function ThemeToggle({ ctx }) {
  return /* @__PURE__ */ jsx(
    ToolbarControls,
    {
      orientation: "horizontal",
      items: [
        {
          type: "toggle",
          key: "theme",
          icon: Sun,
          activeIcon: Moon,
          label: "Switch to dark theme",
          activeLabel: "Switch to light theme",
          active: ctx.themeKind === "dark",
          onToggle: ctx.toggleTheme
        }
      ]
    }
  );
}
var layerOf = (c, id) => c?.layers?.[id] ?? {};
function detailConfig(base, template, data, { layerId = "graph", wildcard = "*", structures: builders = {} } = {}) {
  const own = { ...layerOf(base, layerId).nodeTypes, ...layerOf(template, layerId).nodeTypes };
  const binding = own[wildcard];
  if (!binding) return template;
  const prefix = binding.structure.endsWith(":*") ? binding.structure.slice(0, -2) : null;
  const build = prefix !== null ? builders[prefix] : void 0;
  const nodeTypes = {};
  const structures = {};
  for (const node of data.nodes) {
    const type = node.type;
    if (!type || type === wildcard || nodeTypes[type] || own[type]) continue;
    if (prefix === null) {
      nodeTypes[type] = binding;
      continue;
    }
    const name = `${prefix}:${type}`;
    if (build) structures[name] = build(name, node);
    nodeTypes[type] = { ...binding, structure: name };
  }
  return deepMerge(template, {
    layers: { [layerId]: { nodeStructureTemplates: structures, nodeTypes } }
  });
}
function useDetailTemplates({
  canvas,
  config,
  detail,
  data,
  layout,
  fitPadding = 60,
  fitMaxZoom,
  fitMinZoom,
  fitInsets,
  initial,
  ...opts
}) {
  const [level2, setLevel] = useState(initial ?? detail.initial);
  const optsRef = useRef(opts);
  optsRef.current = opts;
  const [initialConfig] = useState(
    () => deepMerge(config, detailConfig(config, detail.templates[level2], data, opts))
  );
  useEffect(() => {
    if (!canvas || data.nodes.length === 0) return;
    canvas.stopLayout();
    canvas.update({ ...detailConfig(config, detail.templates[level2], data, optsRef.current), activeLayout: layout });
    void canvas.runLayout(layout, {
      fitCamera: {
        padding: fitPadding,
        ...fitMaxZoom !== void 0 ? { maxZoom: fitMaxZoom } : {},
        ...fitMinZoom !== void 0 ? { minZoom: fitMinZoom, align: "start" } : {},
        ...fitInsets ? { insets: fitInsets } : {}
      }
    });
  }, [canvas, config, detail, level2, data, layout, fitPadding, fitMaxZoom, fitMinZoom, fitInsets]);
  return { level: level2, setLevel, initialConfig };
}

// src/apps/modeller/typeIcons.data.ts
var TYPE_ICONS = [
  { name: "plane", path: "M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" },
  { name: "route", path: "M3 19a3 3 0 1 0 6 0a3 3 0 1 0 -6 0M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15M15 5a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" },
  { name: "map-pin", path: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0M9 10a3 3 0 1 0 6 0a3 3 0 1 0 -6 0" },
  { name: "globe", path: "M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20" },
  { name: "flag", path: "M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528" },
  { name: "building", path: "M12 10h.01M12 14h.01M12 6h.01M16 10h.01M16 14h.01M16 6h.01M8 10h.01M8 14h.01M8 6h.01M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-16a2 2 0 0 1 2 -2z" },
  { name: "building-2", path: "M10 12h4M10 8h4M14 21v-3a2 2 0 0 0-4 0v3M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" },
  { name: "landmark", path: "M10 18v-7M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949zM14 18v-7M18 18v-7M3 22h18M6 18v-7" },
  { name: "house", path: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" },
  { name: "store", path: "M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05" },
  { name: "factory", path: "M12 16h.01M16 16h.01M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2zM8 16h.01" },
  { name: "warehouse", path: "M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8zM6 13h12M6 17h12" },
  { name: "user", path: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2M8 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" },
  { name: "users", path: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3.128a4 4 0 0 1 0 7.744M22 21v-2a4 4 0 0 0-3-3.87M5 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" },
  { name: "briefcase", path: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16M4 6h16a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-16a2 2 0 0 1 -2 -2v-10a2 2 0 0 1 2 -2z" },
  { name: "newspaper", path: "M15 18h-5M18 14h-8M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2M11 6h6a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-6a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1z" },
  { name: "megaphone", path: "M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zM6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14M8 6v8" },
  { name: "message-square", path: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" },
  { name: "mail", path: "M22 7l-8.991 5.727a2 2 0 0 1-2.009 0L2 7M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-16a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2z" },
  { name: "phone", path: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" },
  { name: "hash", path: "M4 9L20 9M4 15L20 15M10 3L8 21M16 3L14 21" },
  { name: "tag", path: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42zM7 7.5a.5 .5 0 1 0 1 0a.5 .5 0 1 0 -1 0" },
  { name: "file-text", path: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2zM14 2v5a1 1 0 0 0 1 1h5M10 9H8M16 13H8M16 17H8" },
  { name: "book", path: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" },
  { name: "calendar", path: "M8 2v4M16 2v4M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2zM3 10h18" },
  { name: "handshake", path: "M11 17l2 2a1 1 0 1 0 3-3M14 14l2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4M21 3l1 11h-2M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3M3 4h8" },
  { name: "badge-dollar-sign", path: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76ZM16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8M12 18V6" },
  { name: "wallet", path: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" },
  { name: "credit-card", path: "M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-16a2 2 0 0 1 -2 -2v-10a2 2 0 0 1 2 -2zM2 10L22 10" },
  { name: "shopping-cart", path: "M7 21a1 1 0 1 0 2 0a1 1 0 1 0 -2 0M18 21a1 1 0 1 0 2 0a1 1 0 1 0 -2 0M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" },
  { name: "package", path: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73zM12 22V12M3.29 7L12 12L20.71 7M7.5 4.27l9 5.15" },
  { name: "truck", path: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2M15 18H9M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14M15 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0M5 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" },
  { name: "ship", path: "M12 10.189V14M12 2v3M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6M19.38 20A11.6 11.6 0 0 0 21 14l-8.188-3.639a2 2 0 0 0-1.624 0L3 14a11.6 11.6 0 0 0 2.81 7.76M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" },
  { name: "database", path: "M3 5a9 3 0 1 0 18 0a9 3 0 1 0 -18 0M3 5V19A9 3 0 0 0 21 19V5M3 12A9 3 0 0 0 21 12" },
  { name: "server", path: "M4 2h16a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2h-16a2 2 0 0 1 -2 -2v-4a2 2 0 0 1 2 -2zM4 14h16a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2h-16a2 2 0 0 1 -2 -2v-4a2 2 0 0 1 2 -2zM6 6L6.01 6M6 18L6.01 18" },
  { name: "network", path: "M17 16h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1zM3 16h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1zM10 2h4a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1zM5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3M12 12V8" },
  { name: "shield", path: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" },
  { name: "heart-pulse", path: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" },
  { name: "graduation-cap", path: "M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0zM22 10v6M6 12.5V16a6 3 0 0 0 12 0v-3.5" },
  { name: "cpu", path: "M12 20v2M12 2v2M17 20v2M17 2v2M2 12h2M2 17h2M2 7h2M20 12h2M20 17h2M20 7h2M7 20v2M7 2v2M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2zM9 8h6a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-6a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1z" },
  { name: "key", path: "M15.5 7.5l2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4M21 2l-9.6 9.6M2 15.5a5.5 5.5 0 1 0 11 0a5.5 5.5 0 1 0 -11 0" }
];
var TYPE_ICON_FALLBACK = { name: "hexagon", path: "M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" };

// src/apps/modeller/typeIcons.ts
var typeIconId = (name) => `lucide/${name}`;
var markup = (path) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`;
var TYPE_ICON_SET = Object.fromEntries(
  [...TYPE_ICONS, TYPE_ICON_FALLBACK].map((icon2) => [typeIconId(icon2.name), markup(icon2.path)])
);

// src/apps/modeller/presets.ts
var SCHEMA_FRAME_TYPE = "schema.frame";
var SCHEMA_FRAME_EMPTY_TYPE = "schema.frame.empty";
var SCHEMA_WILDCARD = "*";
var SCHEMA_LAYER = "graph";
var HUE = { bind: "data.hue", categorical: true };
var CHANGE = { bind: "data.change", map: { added: 2278750, changed: 16096779 } };
var CHANGE_DASH = { bind: "data.change", map: { added: [5, 4] } };
var MODELLER_CONNECT_END_STATE = "connect-end";
var accentRing = (id) => ({ kind: "ring", id, colorRole: "accent", color: 5431430, width: 2, gap: 2, alpha: 1 });
var frameLabel = { fontSize: 12, fontWeight: 700, colorRole: "heading", placement: "inside-center" };
var SCHEMA_DEFAULT_ICON = "lucide/hexagon";
var frameStyling = (name) => ({
  name,
  fillRole: "muted",
  fillLookup: HUE,
  fillAlpha: 0.1,
  strokeRole: "stroke",
  strokeLookup: HUE,
  strokeAlpha: 0.6,
  strokeWidth: 1.5,
  label: frameLabel
});
var frameGroup = (padding) => ({
  autoFit: true,
  padding,
  headerHeight: 28,
  tabSkew: 0,
  tabNote: "{data.version}",
  showToggle: false
});
var BOARD_EDGE_STYLE = {
  strokeWidth: 1.5,
  strokeAlpha: 0.85,
  arrowTargetShape: "triangle",
  arrowTargetSize: 6,
  // An edge type reads by its name — the host's `data.label` (a stitch's `≡ tag = code`), else its type.
  labelText: (e) => String(e.data?.label ?? e.type ?? ""),
  // Bold, horizontal and on a chip of the board's colour that cuts the line, as every board draws them.
  labelFontSize: 12,
  labelFontWeight: 700,
  labelAlpha: 1,
  labelAutoRotate: false,
  labelBackgroundFill: 724242,
  labelBackgroundAlpha: 1,
  labelBackgroundPadding: 3,
  colorRoles: { labelBackgroundFill: "surface" },
  // Circles pack edges tight; the names come in once the board is readable.
  labelMinZoom: 0.5
};
var MODELLER_CONFIG = {
  activeLayout: "elk",
  fitOnLoad: false,
  layers: {
    background: { type: "pattern", patternType: "dots", size: 1.5, spacing: 24, alpha: 0.7 },
    [SCHEMA_LAYER]: {
      // The type icon set, so `data.icon` draws with no network.
      iconSet: TYPE_ICON_SET,
      nodeStructureTemplates: {
        frame: {
          name: "frame",
          kind: "simple",
          // No `tabWidth`: the tab fits its title and `data.version` note, open or collapsed.
          shape: { kind: "tabbed-rect", width: 220, height: 80, tabHeight: 28, cornerRadius: 10, tabCornerRadius: 6 },
          slots: { label: true }
        },
        labelDot: {
          name: "labelDot",
          kind: "freeform",
          // The box is the name's width, so the layout keeps names apart; the silhouette (border,
          // selection, hit area) is a 36 px circle at its centre — a polygon is drawn about its own
          // centre — with the name under it.
          width: 84,
          height: 72,
          frame: { kind: "polygon", points: [{ x: 0.7143, y: 0.5 }, { x: 0.7102, y: 0.5488 }, { x: 0.698, y: 0.5957 }, { x: 0.6782, y: 0.6389 }, { x: 0.6515, y: 0.6768 }, { x: 0.6191, y: 0.7079 }, { x: 0.582, y: 0.731 }, { x: 0.5418, y: 0.7452 }, { x: 0.5, y: 0.75 }, { x: 0.4582, y: 0.7452 }, { x: 0.418, y: 0.731 }, { x: 0.3809, y: 0.7079 }, { x: 0.3485, y: 0.6768 }, { x: 0.3218, y: 0.6389 }, { x: 0.302, y: 0.5957 }, { x: 0.2898, y: 0.5488 }, { x: 0.2857, y: 0.5 }, { x: 0.2898, y: 0.4512 }, { x: 0.302, y: 0.4043 }, { x: 0.3218, y: 0.3611 }, { x: 0.3485, y: 0.3232 }, { x: 0.3809, y: 0.2921 }, { x: 0.418, y: 0.269 }, { x: 0.4582, y: 0.2548 }, { x: 0.5, y: 0.25 }, { x: 0.5418, y: 0.2548 }, { x: 0.582, y: 0.269 }, { x: 0.6191, y: 0.2921 }, { x: 0.6515, y: 0.3232 }, { x: 0.6782, y: 0.3611 }, { x: 0.698, y: 0.4043 }, { x: 0.7102, y: 0.4512 }] },
          bgRole: "cardBg",
          strokeLookup: HUE,
          strokeWidth: 2.5,
          strokeMark: { lookup: CHANGE, dash: CHANGE_DASH },
          elements: [
            { id: "icon", type: "icon", x: 32, y: 26, size: 20, bind: "data.icon", icon: SCHEMA_DEFAULT_ICON, colorLookup: HUE, strokeWidth: 2 },
            {
              id: "name",
              type: "text",
              x: 42,
              y: 48,
              bind: "data.label",
              anchor: "center",
              fontSize: 13,
              fontWeight: 700,
              colorRole: "heading",
              maxWidth: 140
            }
          ]
        },
        labelCard: {
          name: "labelCard",
          kind: "freeform",
          width: 264,
          height: 116,
          cornerRadius: 10,
          bgRole: "cardBg",
          strokeRole: "stroke",
          strokeWidth: 1,
          // A staged type: green dashed when `added`, amber when `changed`.
          strokeMark: { lookup: CHANGE, width: 1.5, dash: CHANGE_DASH },
          elements: [
            { id: "tile", type: "rect", x: 14, y: 14, width: 36, height: 36, cornerRadius: 8, fillLookup: HUE, fillAlpha: 0.16 },
            { id: "icon", type: "icon", x: 22, y: 22, size: 20, bind: "data.icon", icon: SCHEMA_DEFAULT_ICON, colorLookup: HUE, strokeWidth: 2 },
            // The name runs the card's width, or stops short of the change chip.
            { id: "name", type: "text", x: 60, y: 0, bind: "data.label", unless: "data.change", fontSize: 15, fontWeight: 700, colorRole: "heading", maxWidth: 190 },
            {
              id: "name-changed",
              type: "text",
              x: 60,
              y: 0,
              bind: "data.label",
              requires: "data.change",
              fontSize: 15,
              fontWeight: 700,
              colorRole: "heading",
              maxWidth: 124
            },
            // `added` / `changed`: a tinted chip outlined in the change's colour, top right.
            {
              id: "change-chip",
              type: "rect",
              x: 196,
              y: 12,
              width: 54,
              height: 18,
              cornerRadius: 5,
              fillLookup: CHANGE,
              fillAlpha: 0.14,
              strokeLookup: CHANGE,
              strokeWidth: 1,
              requires: "data.change"
            },
            {
              id: "change-text",
              type: "text",
              x: 223,
              y: 7,
              bind: "data.change",
              requires: "data.change",
              anchor: "center",
              fontSize: 10,
              fontWeight: 600,
              colorLookup: CHANGE
            },
            {
              id: "frame",
              type: "text",
              x: 60,
              y: 26,
              bind: "data.frame",
              requires: "data.frame",
              fontSize: 10,
              fontWeight: 600,
              uppercase: true,
              colorLookup: HUE,
              maxWidth: 190
            },
            {
              id: "description",
              type: "text",
              x: 14,
              y: 51,
              bind: "data.description",
              fontSize: 11,
              colorRole: "foreground",
              maxWidth: 236,
              maxLines: 2,
              lineHeight: 15
            },
            {
              id: "footer",
              type: "text",
              x: 14,
              y: 87,
              text: "{data.propertyCount} properties \xB7 key {data.identity}",
              requires: "data.identity",
              fontSize: 10,
              colorRole: "muted",
              maxWidth: 176
            },
            {
              id: "badge-chip",
              type: "rect",
              x: 186,
              y: 93,
              width: 64,
              height: 17,
              cornerRadius: 8,
              fill: 14753096,
              fillAlpha: 0.14,
              requires: "data.badge"
            },
            {
              id: "badge-text",
              type: "text",
              x: 218,
              y: 88,
              bind: "data.badge",
              requires: "data.badge",
              anchor: "center",
              fontSize: 9,
              fontWeight: 700,
              color: 14753096
            }
          ]
        }
      },
      nodeStylingTemplates: {
        frame: { ...frameStyling("frame"), group: frameGroup(30) },
        frameEmpty: frameStyling("frameEmpty"),
        label: { name: "label" }
      },
      nodeTypes: {
        [SCHEMA_FRAME_TYPE]: { structure: "frame", styling: "frame", bindings: { label: "data.name" } },
        [SCHEMA_FRAME_EMPTY_TYPE]: { structure: "frame", styling: "frameEmpty", bindings: { label: "data.name" } },
        [SCHEMA_WILDCARD]: { structure: "labelCard", styling: "label", bindings: {} }
      },
      node: {
        state: {
          // The selection is an accent outline — not the canonical yellow ring and halo, and unlike a staged type's mark.
          selected: { decorations: [accentRing("canonical-select-ring")] },
          [MODELLER_CONNECT_END_STATE]: { decorations: [accentRing("modeller-connect-end")] },
          // A type a connect drag cannot land on (the host's `connect.canDrop`).
          dimmed: { bgAlpha: 0.35 }
        }
      },
      edge: {
        style: BOARD_EDGE_STYLE
      }
    }
  },
  layouts: {
    elk: {
      algorithm: "layered",
      direction: "RIGHT",
      padding: 40,
      defaultNodeSize: { width: 264, height: 116 },
      nodeSpacing: 90,
      layerSpacing: 80,
      // Each model's types flow right inside its frame; the frames pack in a block.
      packGroups: true,
      packAspectRatio: 1.6,
      // The block takes the board's own shape (F37: 1.4 in Studio packs the airways fixture 1760 wide, not 2104).
      packToViewport: true,
      packSpacing: 80
    }
  },
  behaviours: {
    // Off until the board menu's Highlight neighbours turns it on: the boards ring the selected card alone.
    hover: { enabled: false, state: "highlighted", degree: 1, direction: "both" },
    // Select ▾'s Lasso and Box kinds switch these on through `select.mode`.
    "brush-select": { enabled: false },
    "lasso-select": { enabled: false },
    pan: { enabled: true },
    wheel: { enabled: true },
    "drag-node": { enabled: true },
    "click-select": { enabled: true, multiple: true },
    "collapse-expand": { enabled: true, relayoutOnToggle: true, countBadge: true },
    "label-resolution": { enabled: true },
    "text-lod": { enabled: true, minZoom: 0.3 },
    theme: { enabled: true, mode: "system", active: "default", accent: "css-var" }
  }
};
var level = (structure, padding, size, nodeSpacing, layerSpacing) => ({
  layers: {
    [SCHEMA_LAYER]: {
      // A styling template is replaced whole on update, so a level carries all of it.
      nodeStylingTemplates: { frame: { ...frameStyling("frame"), group: frameGroup(padding) } },
      nodeTypes: { [SCHEMA_WILDCARD]: { structure, styling: "label", bindings: {} } }
    }
  },
  layouts: { elk: { defaultNodeSize: size, nodeSpacing, layerSpacing } }
});
var SCHEMA_DETAIL = {
  templates: {
    high: level("labelDot", 28, { width: 84, height: 72 }, 80, 100),
    medium: level("labelCard", 30, { width: 264, height: 116 }, 90, 80),
    low: level("schema:*", 32, { width: 300, height: 240 }, 110, 100)
  },
  options: { high: "Circles", medium: "Cards", low: "Schema" },
  descriptions: {
    high: "A model folds to one node",
    medium: "A card per type (the default)",
    low: "Every property with its type and key"
  },
  initial: "medium"
};
var MODELLER_PANELS = [
  { id: "element", component: "element", title: "Type", icon: "info" },
  { id: "find", component: "find", title: "Find", icon: "list" },
  { id: "export", component: "export", title: "Export", icon: "download", separatorBefore: true }
];
var MODELLER_MODES2 = [
  { id: "model", label: "Model", icon: "pencil", description: "Arrange, connect and add types" },
  {
    id: "present",
    label: "Present",
    icon: "presentation",
    description: "Just the model \u2014 no tools",
    group: "view",
    shortcut: { key: "\\", mod: true }
  }
];
var MODELLER_WORK_MODES = ["model"];
var MODELLER_LAYOUT_PRESETS = [
  { id: "flow", label: "Flow \u2192", layoutId: "elk", layout: { algorithm: "layered", direction: "RIGHT", packGroups: true }, defaults: {}, options: {} },
  { id: "tree", label: "Tree \u2193", layoutId: "elk", layout: { algorithm: "layered", direction: "DOWN", packGroups: true }, defaults: {}, options: {} },
  { id: "packed", label: "Packed", layoutId: "elk", layout: { algorithm: "rectpacking" }, defaults: {}, options: {} }
];
var MODELLER_DETAIL_COMMAND = "modeller.detail";
var MODELLER_STAGED_COMMAND = "modeller.staged";
var MODELLER_ADD_TYPE_COMMAND = "modeller.addType";
var MODELLER_MENUS = {
  canvas: [
    { type: "command", key: "add-here", command: MODELLER_ADD_TYPE_COMMAND, label: "Node type here", shortcut: "N" },
    "layout-menu",
    { type: "choice", key: "detail", command: MODELLER_DETAIL_COMMAND, label: "Detail" },
    { key: "edge-type", args: { types: ["straight", "orth", "bezier", "rounded"] } },
    { key: "fit", label: "Fit to screen", shortcut: "\u21E71" },
    { type: "divider", key: "d-models" },
    { key: "collapse-all", label: "Collapse every model" },
    { key: "expand-all", label: "Expand every model" },
    { type: "divider", key: "d-history" },
    { key: "undo", shortcut: "\u2318Z" },
    { key: "redo", shortcut: "\u21E7\u2318Z" },
    { type: "divider", key: "d-view" },
    "present",
    "show-minimap",
    "show-background",
    "highlight-neighbours",
    { key: "lock", label: "Lock the view" },
    { type: "divider", key: "d-export" },
    "export"
  ],
  node: [
    { type: "panel", key: "inspect", panel: "element", label: "Inspect", shortcut: "\u21B5" },
    "focus",
    { type: "divider", key: "d-keep" },
    "pin",
    { key: "hide", shortcut: "H" },
    { type: "divider", key: "d-copy" },
    "copy-id"
  ],
  edge: [{ type: "panel", key: "inspect", panel: "element", label: "Inspect" }, "select-ends", { type: "divider", key: "d-hide" }, "hide"],
  selection: [{ key: "pin", label: "Pin all" }, "hide", { type: "divider", key: "d-clear" }, "clear-selection"]
};
var MODELLER_APP = { layout: "framed", panels: MODELLER_PANELS, menus: MODELLER_MENUS };
var MODELLER_FLOATING = {
  layout: "floating",
  panels: MODELLER_PANELS,
  menus: MODELLER_MENUS,
  regions: {
    "top-left": {
      surface: "hairline",
      offset: APP_EDGE,
      modes: MODELLER_WORK_MODES,
      items: [
        "pointer-tools",
        { type: "divider", key: "d-tools" },
        { type: "divider", key: "d-history" },
        "undo",
        "redo",
        "redraw",
        { type: "divider", key: "d-present" },
        "present"
      ]
    },
    "top-right": { rail: true, orientation: "vertical", surface: "hairline", modes: MODELLER_WORK_MODES },
    "bottom-left": {
      surface: "hairline",
      offset: APP_EDGE,
      width: APP_DOCK.width,
      modes: MODELLER_WORK_MODES,
      // The field and its ▾ only: the boards draw no − and +.
      items: [{ type: "widget", key: "zoom-field", widget: "zoom-field", options: { steppers: false } }, "fit", "lock"]
    }
  }
};
var MODELLER_NODE_TOOL_ITEM = { key: "node-tool", icon: "hexagon", label: "Node type (N)", after: "d-tools" };
var MODELLER_CONNECT_TOOL_ITEM = { key: "connect-tool", icon: "share", label: "Connect (C)", before: "d-history" };
var MODELLER_LENS_NODE = "lens.type";
var MODELLER_LENS_HIDDEN_EDGE = "lens.hidden";
var MODELLER_LENS_LOOP_EDGE = "lens.loop";
var LENS_DOT = "lensDot";
var MODELLER_LENS_LAYOUT = "lens-force";
var MODELLER_LENS = {
  app: { layout: "floating" },
  config: {
    activeLayout: MODELLER_LENS_LAYOUT,
    fitOnLoad: false,
    layers: {
      background: { type: "pattern", patternType: "dots", size: 1.5, spacing: 24, alpha: 0.7 },
      [SCHEMA_LAYER]: {
        iconSet: TYPE_ICON_SET,
        nodeStructureTemplates: {
          [LENS_DOT]: { name: LENS_DOT, kind: "simple", shape: { kind: "circle", radius: 10 }, slots: { label: true, icon: true } }
        },
        nodeStylingTemplates: {
          [LENS_DOT]: {
            name: LENS_DOT,
            // Detail › Circles' look: the hue as a tint, a ring in the hue, the type's icon in the hue.
            fillLookup: { ...HUE, fallback: "surface" },
            fillAlpha: 0.16,
            strokeLookup: { ...HUE, fallback: "muted" },
            strokeWidth: 2.5,
            // The type's own icon (`data.icon`, from the type icon set), else the hexagon.
            icon: { kind: "named", name: SCHEMA_DEFAULT_ICON, nameBind: "data.icon", strokeWidth: 2, sizeRatio: 0.6 },
            iconColorLookup: { ...HUE, fallback: "muted" },
            strokeDashLookup: { bind: "data.hidden", map: { true: [4, 4] } },
            label: { placement: "bottom", offsetY: 6, fontSize: 13, fontWeight: 700, colorRole: "heading" }
          }
        },
        nodeTypes: { [MODELLER_LENS_NODE]: { structure: LENS_DOT, styling: LENS_DOT, bindings: { label: "data.label" } } },
        edge: { style: { ...BOARD_EDGE_STYLE, labelMinZoom: 0 } },
        edgeTypes: {
          // Its label always shows, even where the lens's label pass hides an edge label: it says why a type is hidden.
          [MODELLER_LENS_HIDDEN_EDGE]: { strokeDashArray: [4, 4], strokeAlpha: 0.45, arrowTargetShape: "none", labelForceShow: true },
          [MODELLER_LENS_LOOP_EDGE]: {
            arrowTargetShape: "none",
            shape: {
              pathType: "loop-curve",
              sourceAnchor: "center",
              targetAnchor: "center",
              pathStyleOpts: { side: "top", baseOffset: 2, radius: 62, width: 14, bulge: 30 }
            }
          }
        }
      }
    },
    behaviours: {
      pan: { enabled: true },
      wheel: { enabled: true },
      theme: { enabled: true, mode: "system", active: "default", accent: "css-var" }
    }
  }
};
var isSchemaType = (d) => !!d && typeof d === "object" && Array.isArray(d.properties);
function renderSchemaNode(node) {
  const d = node.data;
  if (!isSchemaType(d)) return null;
  const rows = d.properties.map((p) => ({
    label: p.name,
    value: [p.type, p.identity ? "key" : "", ...p.tags ?? []].filter(Boolean).join(" \xB7 "),
    mono: true
  }));
  return /* @__PURE__ */ jsx(
    NodePreviewCard,
    {
      title: d.label,
      subtitle: d.description || void 0,
      tags: d.frame ? [d.frame] : void 0,
      rows
    }
  );
}
function renderSchemaEdge(edge) {
  const d = edge.data ?? {};
  return /* @__PURE__ */ jsx(
    EdgePreviewCard,
    {
      badge: edge.type,
      title: d.title ?? `${edge.source} \u2192 ${edge.target}`,
      subtitle: d.description || void 0,
      rows: d.rows ?? []
    }
  );
}
var FIT_MAX_ZOOM = 1.8;
var FIT_MIN_ZOOM = 0.8;
var LABEL_PRIORITY = (kind) => kind === "node" ? 1 : 0;
var ONE_GROUP = { nodes: "lens", edges: "lens" };
var FIT_PADDING = 40;
var FORCE = {
  animate: false,
  link: { distance: 170 },
  charge: { strength: -1600 },
  collide: { radius: 90, iterations: 3 },
  x: { strength: 0.01 },
  y: { strength: 0.05 }
};
var MIN_RADIUS = 10;
var MAX_RADIUS = 16;
function ModellerLens({ data: given, renderNode, theme = true, preference, height, fitInsets, onReady }) {
  const data = useMemo(
    () => ({
      ...given,
      nodes: seeded(given).map((n) => n.type === MODELLER_LENS_NODE ? n : { ...n, type: MODELLER_LENS_NODE }),
      edges: given.edges.map((e) => e.source === e.target && e.type !== MODELLER_LENS_LOOP_EDGE ? { ...e, type: MODELLER_LENS_LOOP_EDGE } : e)
    }),
    [given]
  );
  return /* @__PURE__ */ jsxs(
    GraphCanvasApp,
    {
      data,
      config: MODELLER_LENS.config,
      bundle: false,
      showHeader: false,
      app: MODELLER_LENS.app,
      ...onReady ? { onReady } : {},
      ...preference !== void 0 ? { preference, instanceKey: preference } : {},
      ...height !== void 0 ? { height } : {},
      children: [
        /* @__PURE__ */ jsx(BackgroundLayer, { id: "background" }),
        /* @__PURE__ */ jsx(GraphLayer, { id: SCHEMA_LAYER, data }),
        theme !== false ? /* @__PURE__ */ jsx(ThemeBehaviour, { id: "theme" }) : null,
        theme === "tokens" ? /* @__PURE__ */ jsx(CanvasThemeSync, { source: "tokens" }) : theme ? /* @__PURE__ */ jsx(CanvasThemeSync, { source: "library" }) : null,
        /* @__PURE__ */ jsx(DragPanBehaviour, { id: "pan" }),
        /* @__PURE__ */ jsx(WheelZoomBehaviour, { id: "wheel" }),
        /* @__PURE__ */ jsx(NodeCentralityBehaviour, { id: "degree-size", targetLayerId: SCHEMA_LAYER, minSize: MIN_RADIUS, maxSize: MAX_RADIUS, enabled: true }),
        /* @__PURE__ */ jsx(D3ForceLayout, { id: MODELLER_LENS_LAYOUT, targetLayerId: SCHEMA_LAYER, fitPadding: null, options: FORCE }),
        /* @__PURE__ */ jsx(LensFit, { data, insets: fitInsets }),
        /* @__PURE__ */ jsx(LabelCollisionBehaviour, { id: "lens-labels", targetLayerId: SCHEMA_LAYER, prioritise: LABEL_PRIORITY, groups: ONE_GROUP, enabled: true }),
        renderNode ? /* @__PURE__ */ jsx(HoverElementPreviewBehaviour, { id: "lens-preview", targetLayerId: SCHEMA_LAYER, renderNode }) : null
      ]
    }
  );
}
function LensFit({ data, insets }) {
  const canvas = useGraphCanvas();
  useEffect(() => {
    const layout = canvas.layouts.list().find((l) => l.id === MODELLER_LENS_LAYOUT);
    return layout?.events.on("end", ({ reason }) => {
      if (reason === "stopped") return;
      canvas.fitView(FIT_PADDING, { maxZoom: FIT_MAX_ZOOM, minZoom: FIT_MIN_ZOOM, ...insets ? { insets } : {} });
      if (canvas.camera.scale > FIT_MIN_ZOOM + 1e-3) return;
      const hub = busiest(data);
      const b = hub ? canvas.layers.get(SCHEMA_LAYER)?.getRenderer()?.getShapeWorldBounds(hub) : void 0;
      if (b) canvas.camera.centerOn(b.x + b.width / 2, b.y + b.height / 2);
    });
  }, [canvas, data, insets]);
  return null;
}
function busiest(data) {
  const degree = /* @__PURE__ */ new Map();
  for (const e of data.edges)
    for (const end of [e.source, e.target]) degree.set(String(end), (degree.get(String(end)) ?? 0) + 1);
  let best = null;
  for (const [id, n] of degree) if (best === null || n > (degree.get(best) ?? 0)) best = id;
  return best;
}
var SEED_COLUMN = 420;
var SEED_ROW = 150;
function seeded(data) {
  const hueOf = new Map(data.nodes.map((n) => [String(n.id), n.data?.hue]));
  const near = (id) => {
    for (const e of data.edges) {
      const other = e.source === id ? e.target : e.target === id ? e.source : null;
      if (other != null && hueOf.get(String(other)) !== void 0) return hueOf.get(String(other));
    }
    return void 0;
  };
  const columns = /* @__PURE__ */ new Map();
  const rows = /* @__PURE__ */ new Map();
  return data.nodes.map((n) => {
    if (n.position) return n;
    const key = String(hueOf.get(String(n.id)) ?? near(String(n.id)) ?? "");
    if (!columns.has(key)) columns.set(key, columns.size);
    const column = columns.get(key);
    const row = rows.get(column) ?? 0;
    rows.set(column, row + 1);
    const y = (row % 2 === 0 ? 1 : -1) * Math.ceil(row / 2) * SEED_ROW;
    return { ...n, position: { x: column * SEED_COLUMN, y } };
  });
}
var WIDTH = { sm: "w-[320px]", md: "w-[384px]" };
var FIELD = 'input:not([type="hidden"]):not([disabled]), textarea:not([disabled]), select:not([disabled]), [role="combobox"]:not([disabled])';
function ModellerCardPanel({ card }) {
  const { title, icon: icon2, aside, body, footer, size = "sm", label, onClose } = card;
  const ref = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "Escape" || e.defaultPrevented) return;
      const el = ref.current;
      const target = e.target;
      if (!el || !target) return;
      const inCard = el.contains(target);
      const board = el.parentElement?.parentElement;
      const onBoard = target === document.body || !!board?.contains(target);
      if (inCard ? !!target.closest('[role="dialog"], [role="alertdialog"]') : !onBoard || notForTheBoard(e)) return;
      closeRef.current();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => {
    const field = ref.current?.querySelector("form")?.querySelector(FIELD);
    field?.focus({ preventScroll: true });
  }, [label]);
  return /* @__PURE__ */ jsx(
    FloatingPanel,
    {
      ref,
      role: "region",
      "aria-label": label,
      title: /* @__PURE__ */ jsxs("span", { className: "flex min-w-0 items-center gap-2 text-foreground normal-case tracking-normal", children: [
        icon2,
        /* @__PURE__ */ jsx("span", { className: "min-w-0 truncate", children: title })
      ] }),
      aside,
      onClose,
      footer,
      className: cn("max-h-full", WIDTH[size]),
      bodyClassName: "p-3 text-sm",
      children: body
    }
  );
}
var LAYOUT2 = "elk";
var CARD_PANEL = "element";
var MINIMAP = "minimap";
var FIT_MIN_ZOOM2 = 0.7;
var FIT_MAX_ZOOM2 = 1;
var REFUSAL = "modeller#refusal";
var REFUSAL_MS = 4e3;
var HINT_TOP = APP_EDGE + 34 + 8;
var CHROME_INSETS = {
  top: APP_EDGE + 34,
  right: APP_EDGE + 34,
  bottom: APP_EDGE + APP_DOCK.minimapHeight + APP_DOCK.barHeight,
  left: 0
};
var CONNECT_HINT = "Drag from one type onto another";
var ADD_TYPE_HINT = "Click to place a type";
var NOT_CONNECT = ["!connect"];
var PREVIEW = "element-preview";
var SCHEMA_MAX_ROWS = 5;
var CONNECT_DRAFT_STYLE = { colorRole: "accent", color: 5431430, width: 2, dash: [6, 4] };
var NAME_HINT = "Name it, Enter to keep \xB7 Esc to drop";
var defaultSchemaCard = (d) => d.frame ? { subtitle: "{data.frame}" } : {};
var sameSelection = (a, b) => a?.kind === b?.kind && a?.id === b?.id;
function withCardFacts(data) {
  let changed = false;
  const nodes = data.nodes.map((n) => {
    const d = n.data;
    if (!d || !Array.isArray(d.properties)) return n;
    const props = d.properties;
    const key = props.find((p) => p?.identity === true)?.name;
    const count2 = d.propertyCount === void 0;
    const identity = d.identity === void 0 && typeof key === "string";
    if (!count2 && !identity) return n;
    changed = true;
    return { ...n, data: { ...d, ...count2 ? { propertyCount: props.length } : {}, ...identity ? { identity: key } : {} } };
  });
  return changed ? { ...data, nodes } : data;
}
function useStableValue(value) {
  const signature = JSON.stringify(value);
  const ref = useRef({ signature, value });
  if (ref.current.signature !== signature) ref.current = { signature, value };
  return ref.current.value;
}
var LENS = "modeller.lens";
var CHANGES = "modeller.changes";
function useActiveTool(canvas) {
  const subscribe = useCallback((on) => canvas?.store.view.subscribe(on) ?? (() => {
  }), [canvas]);
  return useSyncExternalStore(subscribe, () => canvas ? String(canvas.commands.value("tool.active") ?? "select") : null);
}
var FRAME_NODE_TYPES = [SCHEMA_FRAME_EMPTY_TYPE];
var FRAME_TYPES = /* @__PURE__ */ new Set([SCHEMA_FRAME_TYPE, SCHEMA_FRAME_EMPTY_TYPE]);
function ModellerEmpty({ children }) {
  return /* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute inset-0 z-[3] flex items-center justify-center p-16", children: /* @__PURE__ */ jsx("div", { className: "pointer-events-auto max-h-full max-w-full overflow-auto", children }) });
}
function frameAt(canvas, world) {
  const layer = canvas.layers.get(SCHEMA_LAYER);
  const renderer = layer?.getRenderer();
  if (!layer || !renderer) return null;
  let best = null;
  for (const n of layer.store.nodes()) {
    if (n.type !== SCHEMA_FRAME_TYPE && n.type !== SCHEMA_FRAME_EMPTY_TYPE) continue;
    const b = renderer.getShapeWorldBounds(n.id);
    if (!b || world.x < b.x || world.y < b.y || world.x > b.x + b.width || world.y > b.y + b.height) continue;
    const area = b.width * b.height;
    if (!best || area < best.area) best = { id: n.id, area };
  }
  return best?.id ?? null;
}
function ModellerApp(props) {
  return props.variant === "lens" ? /* @__PURE__ */ jsx(
    ModellerLens,
    {
      data: props.data,
      ...props.renderNode ? { renderNode: props.renderNode } : {},
      ...props.theme !== void 0 ? { theme: props.theme } : {},
      ...props.preference !== void 0 ? { preference: props.preference } : {},
      ...props.height !== void 0 ? { height: props.height } : {},
      ...props.fitInsets ? { fitInsets: props.fitInsets } : {},
      ...props.onReady ? { onReady: props.onReady } : {}
    }
  ) : /* @__PURE__ */ jsx(ModellerBoard, { ...props });
}
function ModellerBoard({
  data: dataProp,
  app,
  overrides,
  panels,
  config = MODELLER_CONFIG,
  detail = SCHEMA_DETAIL,
  initialDetail,
  schemaCard = defaultSchemaCard,
  title,
  summary,
  fitMinZoom = FIT_MIN_ZOOM2,
  fitMaxZoom = FIT_MAX_ZOOM2,
  fitInsets: hostInsets,
  message: message2,
  selected = null,
  onSelect,
  connect,
  card = null,
  addType,
  empty,
  lens,
  changes,
  commands,
  renderNode = renderSchemaNode,
  renderEdge = renderSchemaEdge,
  theme = true,
  preference,
  dockSection,
  headerClassName,
  height,
  onReady: onReadyProp,
  children
}) {
  const stable = useStableValue(dataProp);
  const data = useMemo(() => withCardFacts(stable), [stable]);
  const typeless = useMemo(() => !data.nodes.some((n) => !FRAME_TYPES.has(n.type ?? "")), [data]);
  const [canvas, setCanvas] = useState(null);
  const tool = useActiveTool(canvas);
  const connectRef = useRef(connect);
  connectRef.current = connect;
  const addTypeRef = useRef(addType);
  addTypeRef.current = addType;
  const schemaCardRef = useRef(schemaCard);
  schemaCardRef.current = schemaCard;
  const structures = useMemo(
    () => ({
      schema: (name, node) => (
        // The Schema level caps a card at `SCHEMA_MAX_ROWS` rows (`+ n more properties`) unless the host says otherwise.
        schemaCardStructure(name, node.data, {
          maxRows: SCHEMA_MAX_ROWS,
          ...schemaCardRef.current(node.data)
        })
      )
    }),
    []
  );
  const floatingChrome = (overrides?.layout ?? app?.layout ?? MODELLER_FLOATING.layout) === "floating";
  const fitInsets = useMemo(() => {
    if (!floatingChrome) return hostInsets;
    const h = hostInsets ?? {};
    return {
      top: CHROME_INSETS.top + (h.top ?? 0),
      right: CHROME_INSETS.right + (h.right ?? 0),
      bottom: Math.max(CHROME_INSETS.bottom, h.bottom ?? 0),
      left: CHROME_INSETS.left + (h.left ?? 0)
    };
  }, [floatingChrome, hostInsets?.top, hostInsets?.right, hostInsets?.bottom, hostInsets?.left]);
  const { level: level2, setLevel, initialConfig } = useDetailTemplates({
    canvas,
    config,
    detail,
    data,
    layout: LAYOUT2,
    layerId: SCHEMA_LAYER,
    wildcard: SCHEMA_WILDCARD,
    structures,
    fitPadding: 60,
    ...fitMinZoom > 0 ? { fitMinZoom } : {},
    fitMaxZoom,
    ...fitInsets ? { fitInsets } : {},
    ...initialDetail !== void 0 ? { initial: initialDetail } : {}
  });
  const levelRef = useRef({ level: level2, setLevel, detail });
  levelRef.current = { level: level2, setLevel, detail };
  useEffect(() => {
    if (!canvas) return;
    return canvas.commands.register(MODELLER_DETAIL_COMMAND, {
      label: "Detail",
      category: "View",
      value: () => levelRef.current.level,
      options: () => {
        const { options, descriptions } = levelRef.current.detail;
        return Object.entries(options).map(([value, label]) => ({
          value,
          label,
          ...descriptions?.[value] ? { description: descriptions[value] } : {}
        }));
      },
      run: (_c, args) => {
        const value = args?.value;
        if (value && value in levelRef.current.detail.templates) levelRef.current.setLevel(value);
      }
    });
  }, [canvas]);
  useEffect(() => canvas?.commands.invalidate(), [canvas, level2]);
  const hasAddType = !!addType;
  useEffect(() => {
    if (!canvas || !hasAddType) return;
    return canvas.commands.register(MODELLER_ADD_TYPE_COMMAND, {
      label: addTypeRef.current?.label ?? "Node type here",
      category: "Edit",
      isEnabled: (_c, args) => !!args?.target?.world,
      run: (c, args) => {
        const world = args?.target?.world;
        if (world) place(c, world);
      }
    });
  }, [canvas, hasAddType]);
  const staged = changes?.staged ?? 0;
  const stagedRef = useRef(staged);
  stagedRef.current = staged;
  const hasChanges = !!changes;
  useEffect(() => {
    if (!canvas || !hasChanges) return;
    return canvas.commands.register(MODELLER_STAGED_COMMAND, {
      label: "Staged",
      category: "View",
      value: () => stagedRef.current > 0 ? String(stagedRef.current) : null,
      // Run, it opens the Changes panel the badge sits on.
      run: (c) => void c.commands.run(APP_PANEL_COMMAND, { value: CHANGES })
    });
  }, [canvas, hasChanges]);
  useEffect(() => canvas?.commands.invalidate(), [canvas, staged]);
  const dock = useSidePanels(
    [
      {
        id: "settings",
        icon: Settings,
        label: "Settings",
        render: (c) => /* @__PURE__ */ jsx(CanvasSettingsEditorPanel, { canvas: c, className: "border-0 bg-transparent shadow-none" })
      }
    ],
    dockSection ? { section: dockSection } : void 0
  );
  const panelCard = useMemo(() => card ? { panel: CARD_PANEL, content: /* @__PURE__ */ jsx(ModellerCardPanel, { card }) } : null, [card]);
  const canvasRef = useRef(canvas);
  canvasRef.current = canvas;
  const refusalRef = useRef(null);
  const refusalTimer = useRef(null);
  useEffect(() => {
    if (!canvas) return;
    const off = canvas.commands.register(REFUSAL, { label: "Refusal", value: () => refusalRef.current, run: () => {
    } });
    return () => {
      off();
      if (refusalTimer.current !== null) clearTimeout(refusalTimer.current);
      refusalTimer.current = null;
      refusalRef.current = null;
    };
  }, [canvas]);
  const refuse = useCallback((c, refusal) => {
    c.showMessage(refusal);
    refusalRef.current = refusal;
    if (refusalTimer.current !== null) clearTimeout(refusalTimer.current);
    refusalTimer.current = setTimeout(() => {
      refusalTimer.current = null;
      refusalRef.current = null;
      c.commands.invalidate();
    }, REFUSAL_MS);
    c.commands.invalidate();
  }, []);
  const refuseRef = useRef(refuse);
  refuseRef.current = refuse;
  const createEdge = useCallback((source, target) => {
    const refusal = connectRef.current?.onConnect(source, target) ?? null;
    const c = canvasRef.current;
    if (refusal && c) refuseRef.current(c, refusal);
    return null;
  }, []);
  const isFrame = useCallback((id) => {
    const type = canvasRef.current?.layers.get(SCHEMA_LAYER)?.store.getNode(id)?.type;
    return type === SCHEMA_FRAME_TYPE || type === SCHEMA_FRAME_EMPTY_TYPE;
  }, []);
  const canDrop = useCallback(
    (source, target) => !isFrame(target) && (connectRef.current?.canDrop?.(source, target) ?? true),
    [isFrame]
  );
  const describeDrop = useCallback((source, target) => connectRef.current?.describe?.(source, target) ?? null, []);
  const draftLabel = useCallback((source, target) => connectRef.current?.draftLabel?.(source, target) ?? null, []);
  const dimsTargets = !!connect?.canDrop;
  const pending = useStableValue(connect?.pending ?? null);
  useEffect(() => {
    if (!canvas || !pending) return;
    let draw;
    let frame2 = 0;
    const attach = (tries) => {
      draw = canvas.behaviours.get("draw-edge");
      if (draw) draw.setPending({ source: pending.sourceId, target: pending.targetId, ...pending.label !== void 0 ? { label: pending.label } : {} });
      else if (tries > 0) frame2 = requestAnimationFrame(() => attach(tries - 1));
    };
    attach(10);
    return () => {
      cancelAnimationFrame(frame2);
      draw?.setPending(null);
    };
  }, [canvas, pending, dimsTargets]);
  const createNode = useCallback((world) => {
    const c = canvasRef.current;
    if (c) place(c, world);
    return null;
  }, []);
  function place(c, world) {
    const placed = addTypeRef.current?.onPlace({ x: world.x, y: world.y }, frameAt(c, world)) ?? null;
    if (typeof placed === "string") refuseRef.current(c, placed);
    else if (placed && addTypeRef.current?.onName) setNaming(placed.id);
  }
  const [naming, setNaming] = useState(null);
  const keepName = useCallback(async (id, name, icon2) => {
    const refusal = await addTypeRef.current?.onName?.(id, name, icon2) ?? null;
    const c = canvasRef.current;
    if (refusal) {
      if (c) refuseRef.current(c, refusal);
      return refusal;
    }
    setNaming((now) => now === id ? null : now);
    return null;
  }, []);
  const dropName = useCallback((id) => {
    addTypeRef.current?.onDrop?.(id);
    setNaming((now) => now === id ? null : now);
  }, []);
  const previewEnable = useCallback((element) => element.id !== naming, [naming]);
  useEffect(() => {
    if (naming === null) return;
    canvasRef.current?.behaviours.get(PREVIEW)?.hide();
  }, [naming]);
  const onReady = useCallback(
    (c) => {
      setCanvas(c);
      c?.setLayoutPresets(MODELLER_LAYOUT_PRESETS);
      if (message2) c?.showMessage(message2);
      onReadyProp?.(c);
    },
    [message2, onReadyProp]
  );
  const selectRef = useRef(onSelect);
  selectRef.current = onSelect;
  const selectedRef = useRef(selected);
  selectedRef.current = selected;
  useEffect(() => {
    const select2 = canvas?.behaviours.get("click-select");
    if (!select2) return;
    return select2.events.on("selection:change", (snapshot) => {
      const [node] = snapshot.shapeIds;
      const [edge] = snapshot.connectorIds;
      const next = snapshot.shapeIds.length + snapshot.connectorIds.length !== 1 ? null : node ? { kind: "node", id: node } : { kind: "edge", id: edge };
      if (!sameSelection(next, selectedRef.current)) selectRef.current?.(next);
    });
  }, [canvas]);
  useEffect(() => {
    const select2 = canvas?.behaviours.get("click-select");
    if (!select2) return;
    if (!selected) select2.clearSelection();
    else select2.select(selected.id, selected.kind === "node" ? "shape" : "connector");
  }, [canvas, selected]);
  const levels = Object.keys(detail.options);
  const floating = (overrides?.layout ?? app?.layout ?? MODELLER_FLOATING.layout) === "floating";
  const connectLabel = connect?.label;
  const addTypeLabel = addType ? addType.label ?? MODELLER_NODE_TOOL_ITEM.label : void 0;
  const lensSlot = floating ? lens : void 0;
  const changesSlot = floating ? changes : void 0;
  const appSpec = useMemo(() => {
    const base = app ?? (floating ? MODELLER_FLOATING : MODELLER_APP);
    if (!floating) {
      return mergeAppSpec(base, { menus: { canvas: [{ key: "present", hidden: true }] } });
    }
    const tools = [
      ...addTypeLabel !== void 0 ? [{ ...MODELLER_NODE_TOOL_ITEM, label: addTypeLabel }] : [],
      ...connectLabel !== void 0 ? [{ ...MODELLER_CONNECT_TOOL_ITEM, label: connectLabel }] : []
    ];
    const rail = [
      ...lensSlot ? [{ id: LENS, component: LENS, title: lensSlot.title ?? "Lens", icon: "globe", before: "export", ...lensSlot.width ? { width: lensSlot.width } : {} }] : [],
      ...changesSlot ? [
        {
          id: CHANGES,
          component: CHANGES,
          title: changesSlot.title ?? "Changes",
          icon: "changes",
          badge: MODELLER_STAGED_COMMAND,
          before: "export",
          ...changesSlot.width ? { width: changesSlot.width } : {}
        }
      ] : []
    ];
    return mergeAppSpec(base, { regions: { "top-left": { items: tools } }, panels: rail });
  }, [app, floating, connectLabel, addTypeLabel, lensSlot?.component, lensSlot?.title, lensSlot?.width, changesSlot?.component, changesSlot?.title, changesSlot?.width]);
  const panelRegistry = useMemo(
    () => lensSlot || changesSlot || panels ? {
      ...panels,
      ...lensSlot ? { [LENS]: lensSlot.component } : {},
      ...changesSlot ? { [CHANGES]: changesSlot.component } : {}
    } : void 0,
    [panels, lensSlot?.component, changesSlot?.component]
  );
  const summaryItems = useMemo(
    () => catalogItems(
      mergeItems(
        [
          ...summary ? [{ type: "text", key: "title", text: summary.title }] : [],
          ...summary?.facts ? [{ type: "text", key: "facts", text: summary.facts, muted: true }] : [],
          ...levels.length > 1 ? [{ type: "choice", key: "detail", command: MODELLER_DETAIL_COMMAND, label: "Detail" }] : []
        ],
        summary?.items ?? []
      )
    ),
    // `levels` is derived from `detail`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [summary?.title, summary?.facts, summary?.items, detail]
  );
  const connectHint = connect ? connect.hint ?? CONNECT_HINT : void 0;
  const addTypeHint = addType ? addType.hint ?? ADD_TYPE_HINT : void 0;
  const hintItems = useMemo(
    () => [
      {
        type: "widget",
        key: "tool-hint",
        widget: "tool-hint",
        options: {
          hints: {
            ...addTypeHint !== void 0 ? { add: { title: "Node type", text: naming !== null ? NAME_HINT : addTypeHint, icon: MODELLER_NODE_TOOL_ITEM.icon } } : {},
            ...connectHint !== void 0 ? { connect: { title: "Connect", text: connectHint } } : {}
          },
          // While naming, the line ends with the field's own keys, not `Esc to stop`.
          ...naming !== null ? { stop: "" } : {},
          refusalCommand: REFUSAL
        }
      }
    ],
    [addTypeHint, connectHint, naming]
  );
  const connecting = tool === "connect";
  const connectItem = connect ? [
    {
      key: "connect",
      type: "toggle",
      icon: Link2,
      label: connect.label,
      active: connecting,
      onToggle: () => void canvas?.commands.run("tool.active", { value: connecting ? "select" : "connect" })
    }
  ] : [];
  const detailItem = levels.length > 1 ? [
    {
      type: "select",
      key: "detail",
      label: "Detail",
      value: level2,
      options: detail.options,
      ...detail.descriptions ? { descriptions: detail.descriptions } : {},
      onChange: (v) => setLevel(v)
    }
  ] : [];
  return /* @__PURE__ */ jsxs(
    GraphCanvasApp,
    {
      data,
      config: initialConfig,
      onReady,
      bundle: false,
      ...preference !== void 0 ? { preference, instanceKey: preference } : {},
      ...height !== void 0 ? { height } : {},
      app: appSpec,
      ...overrides ? { overrides } : {},
      ...panelRegistry ? { panels: panelRegistry } : {},
      ...commands ? { commands } : {},
      ...floating ? { showHeader: false } : {
        header: {
          ...headerClassName ? { className: headerClassName } : {},
          ...title ? { title } : { left: null },
          center: /* @__PURE__ */ jsx(GraphControlsToolbar, { sections: { layout: false }, ...connect ? { extraItems: connectItem } : {} }),
          right: () => /* @__PURE__ */ jsx(
            ToolbarControls,
            {
              orientation: "horizontal",
              items: [...detailItem, ...dock.items]
            }
          )
        },
        footer: { left: /* @__PURE__ */ jsx(GraphStatusBar, {}), right: /* @__PURE__ */ jsx(CanvasMessageBar, {}) }
      },
      right: dock.region,
      panelCard,
      children: [
        /* @__PURE__ */ jsx(BackgroundLayer, { id: "background" }),
        /* @__PURE__ */ jsx(GraphLayer, { id: SCHEMA_LAYER, data }),
        theme !== false ? /* @__PURE__ */ jsx(ThemeBehaviour, { id: "theme" }) : null,
        theme === "tokens" ? /* @__PURE__ */ jsx(CanvasThemeSync, { source: "tokens" }) : theme ? /* @__PURE__ */ jsx(CanvasThemeSync, { source: "library" }) : null,
        /* @__PURE__ */ jsx(DragPanBehaviour, { id: "pan" }),
        /* @__PURE__ */ jsx(WheelZoomBehaviour, { id: "wheel" }),
        /* @__PURE__ */ jsx(DragNodeBehaviour, { id: "drag-node", targetLayerId: SCHEMA_LAYER, modes: ["select"] }),
        /* @__PURE__ */ jsx(BrushSelectBehaviour, { id: "brush-select", targetLayerId: SCHEMA_LAYER, modes: NOT_HAND }),
        /* @__PURE__ */ jsx(LassoSelectBehaviour, { id: "lasso-select", targetLayerId: SCHEMA_LAYER, modes: NOT_HAND }),
        connect ? /* @__PURE__ */ jsx(
          DrawEdgeBehaviour,
          {
            id: "draw-edge",
            targetLayerId: SCHEMA_LAYER,
            modes: ["connect"],
            createEdge,
            canDrop,
            dimState: dimsTargets ? "dimmed" : null,
            describeDrop,
            draftLabel,
            sourceState: MODELLER_CONNECT_END_STATE,
            targetState: MODELLER_CONNECT_END_STATE,
            draftStyle: CONNECT_DRAFT_STYLE
          },
          dimsTargets ? "dims" : "plain"
        ) : null,
        addType ? /* @__PURE__ */ jsx(
          CreateNodeBehaviour,
          {
            id: "create-node",
            targetLayerId: SCHEMA_LAYER,
            modes: ["add"],
            throughGroups: true,
            throughTypes: FRAME_NODE_TYPES,
            createNode
          }
        ) : null,
        /* @__PURE__ */ jsx(HoverActivateBehaviour, { id: "hover", targetLayerId: SCHEMA_LAYER, modes: NOT_CONNECT }),
        /* @__PURE__ */ jsx(ClickSelectBehaviour, { id: "click-select", targetLayerId: SCHEMA_LAYER, modes: NOT_HAND }),
        floating ? /* @__PURE__ */ jsx(ClickInspectBehaviour, { id: "click-inspect", targetLayerId: SCHEMA_LAYER }) : null,
        /* @__PURE__ */ jsx(
          ElkLayout,
          {
            id: LAYOUT2,
            targetLayerId: SCHEMA_LAYER,
            fitPadding: 60,
            fitOptions: {
              maxZoom: fitMaxZoom,
              ...fitMinZoom > 0 ? { minZoom: fitMinZoom, align: "start" } : {},
              ...fitInsets ? { insets: fitInsets } : {}
            }
          }
        ),
        /* @__PURE__ */ jsx(CollapseExpandBehaviour, { id: "collapse-expand", targetLayerId: SCHEMA_LAYER, enabled: true }),
        /* @__PURE__ */ jsx(ParallelEdgeBehaviour, { id: "parallel-edges", targetLayerId: SCHEMA_LAYER, byVisibleEnds: true, spacing: 32, enabled: true }),
        /* @__PURE__ */ jsx(TextResolutionLODBehaviour, { id: "label-resolution", targetLayerId: SCHEMA_LAYER }),
        /* @__PURE__ */ jsx(NodeLabelLODBehaviour, { id: "text-lod", targetLayerId: SCHEMA_LAYER }),
        /* @__PURE__ */ jsx(
          HoverElementPreviewBehaviour,
          {
            id: PREVIEW,
            targetLayerId: SCHEMA_LAYER,
            renderNode,
            renderEdge,
            enable: previewEnable,
            zIndex: 5
          }
        ),
        /* @__PURE__ */ jsx(ModellerTools, { connect: !!connect, addType: !!addType }),
        /* @__PURE__ */ jsx(ModellerCardSync, { card }),
        naming !== null ? /* @__PURE__ */ jsx(
          ModellerNameField,
          {
            id: naming,
            onKeep: keepName,
            onDrop: dropName,
            iconPicker: addType?.iconPicker,
            onIcon: addType?.onIcon
          },
          naming
        ) : null,
        /* @__PURE__ */ jsx(AppLayoutPopover, {}),
        empty && typeless ? /* @__PURE__ */ jsx(ModellerEmpty, { children: empty }) : null,
        floating ? /* @__PURE__ */ jsxs(Fragment$1, { children: [
          /* @__PURE__ */ jsx(
            MiniMapLayer,
            {
              id: MINIMAP,
              backgroundLayerId: "background",
              position: "bottom-left",
              width: APP_DOCK.width,
              height: APP_DOCK.minimapHeight,
              margin: { x: APP_EDGE, y: APP_EDGE + APP_DOCK.barHeight }
            }
          ),
          summaryItems.length > 0 ? (
            // Beside the pill: both sit top-left, so `<Toolbars>` flows them side by side.
            /* @__PURE__ */ jsx(Toolbar, { id: "summary", region: "top-left", offset: APP_EDGE, surface: "hairline", modes: MODELLER_WORK_MODES, items: summaryItems })
          ) : null,
          /* @__PURE__ */ jsx(Toolbar, { id: "tool-hint", region: "top-left", offset: { x: APP_EDGE, y: HINT_TOP }, surface: false, modes: MODELLER_WORK_MODES, items: hintItems }),
          /* @__PURE__ */ jsx(Toolbar, { id: "present-exit", region: "top-left", offset: APP_EDGE, surface: "hairline", modes: ["present"], items: PRESENT_EXIT }),
          /* @__PURE__ */ jsx(PresentTidy, {})
        ] }) : null,
        children
      ]
    }
  );
}
var PRESENT_EXIT = catalogItems([
  { type: "command", key: "leave-present", command: "app.mode", args: { value: "model" }, icon: "x", label: "Leave Present (Esc)", text: "Leave Present" }
]);
var NO_KEYS2 = {};
var SHIFT_CONNECT = { key: "Shift", tool: "connect" };
function ModellerTools({ connect, addType }) {
  const canvas = useGraphCanvas();
  const mode = useAppMode(canvas);
  const keys = useMemo(
    () => ({ ...addType ? { n: "add" } : {}, ...connect ? { c: "connect" } : {} }),
    [addType, connect]
  );
  useEffect(() => {
    if (mode && mode !== "model") void canvas.commands.run("tool.active", { value: "select" });
  }, [canvas, mode]);
  return /* @__PURE__ */ jsxs(Fragment$1, { children: [
    /* @__PURE__ */ jsx(AppModes, { modes: MODELLER_MODES2, escapeTo: "model" }),
    /* @__PURE__ */ jsx(AppToolKeys, { mode: MODELLER_WORK_MODES, keys, hold: connect ? SHIFT_CONNECT : null }),
    /* @__PURE__ */ jsx(AppToolKeys, { mode: MODELLER_WORK_MODES, keys: NO_KEYS2, hold: SPACE_HAND }),
    /* @__PURE__ */ jsx(EscapeToSelect, {}),
    /* @__PURE__ */ jsx(HandCursor, {})
  ] });
}
var CARD_MIN_WORLD_WIDTH = 200;
function ModellerNameField({
  id,
  onKeep,
  onDrop,
  iconPicker,
  onIcon
}) {
  const canvas = useGraphCanvas();
  const rect = useElementScreenRect(id, { layerId: SCHEMA_LAYER }, canvas);
  const draft = useRef("");
  const [icon2, setIcon] = useState(void 0);
  const layer = useRef(null);
  const intoPicker = useCallback(
    (next) => !!next && (!!layer.current?.contains(next) || !!next.closest("[data-radix-popper-content-wrapper]")),
    []
  );
  const nameInput = () => layer.current?.querySelector('input[aria-label="Name the new type"]');
  useEffect(() => {
    let frame2 = 0;
    const reveal = () => {
      cancelAnimationFrame(frame2);
      frame2 = requestAnimationFrame(() => {
        frame2 = requestAnimationFrame(() => {
          const b = canvas.layers.get(SCHEMA_LAYER)?.getRenderer()?.getShapeWorldBounds(id);
          if (!b) return;
          const v = canvas.camera.getVisibleBounds();
          const inView = b.x >= v.x && b.y >= v.y && b.x + b.width <= v.x + v.width && b.y + b.height <= v.y + v.height;
          if (!inView) canvas.camera.centerOn(b.x + b.width / 2, b.y + b.height / 2, { durationMs: 300 });
        });
      });
    };
    reveal();
    const layout = canvas.layouts.list().find((l) => l.id === LAYOUT2);
    const off = layout?.events.on("end", ({ reason }) => {
      if (reason !== "stopped") reveal();
    });
    return () => {
      cancelAnimationFrame(frame2);
      off?.();
    };
  }, [canvas, id]);
  if (!rect) return null;
  const s = canvas.camera.scale;
  const slot2 = rect.width / s >= CARD_MIN_WORLD_WIDTH ? { x: rect.x + 44 * s, y: rect.y + 24 * s - 13, width: rect.width - 56 * s } : { x: rect.x + rect.width / 2 - 80, y: rect.y + rect.height + 6, width: 160 };
  const pick = slot2.width === 160 ? { x: slot2.x - 40, y: slot2.y } : { x: rect.x + 12 * s, y: slot2.y };
  return /* @__PURE__ */ jsxs("div", { ref: layer, className: "pointer-events-none absolute inset-0 z-[4] overflow-hidden", children: [
    iconPicker ? /* @__PURE__ */ jsx("div", { className: "pointer-events-auto absolute", style: { left: pick.x, top: pick.y }, children: iconPicker({
      value: icon2,
      onChange: (next) => {
        setIcon(next ?? void 0);
        onIcon?.(id, next);
      },
      onOpenChange: (open) => {
        if (!open) requestAnimationFrame(() => nameInput()?.focus());
      }
    }) }) : null,
    /* @__PURE__ */ jsx(
      InlineNameField,
      {
        rect: slot2,
        label: "Name the new type",
        placeholder: "Type name",
        defaultValue: draft.current,
        onChange: (v) => {
          draft.current = v;
        },
        onKeep: (name) => onKeep(id, name, icon2),
        onDrop: () => onDrop(id),
        keepOpenOnBlurTo: iconPicker ? intoPicker : void 0
      }
    )
  ] });
}
function useOpenPanel(canvas) {
  const subscribe = useCallback(
    (on) => {
      const offs = [canvas.commands.subscribe(on), canvas.store.view.subscribe(on)];
      return () => {
        for (const off of offs) off();
      };
    },
    [canvas]
  );
  const read = () => canvas.commands.has(APP_PANEL_COMMAND) ? canvas.commands.value(APP_PANEL_COMMAND) ?? null : void 0;
  return useSyncExternalStore(subscribe, read, read);
}
function ModellerCardSync({ card }) {
  const canvas = useGraphCanvas();
  const mode = useAppMode(canvas);
  const open = useOpenPanel(canvas);
  const closeRef = useRef(card?.onClose);
  closeRef.current = card?.onClose;
  const hasCard = card !== null;
  const was = useRef({ open: void 0, mode: null, hasCard: false });
  const ours = useRef(false);
  useEffect(() => {
    const prev = was.current;
    was.current = { open, mode, hasCard };
    const moved = prev.open !== open;
    const byUs = ours.current && moved;
    if (moved) ours.current = false;
    if (open === void 0) return;
    const working = (m) => !m || m === "model";
    if (hasCard && working(mode)) {
      if (open === CARD_PANEL) return;
      if (!byUs && prev.hasCard && prev.open === CARD_PANEL && working(prev.mode)) {
        closeRef.current?.();
      } else {
        ours.current = true;
        void canvas.commands.run(APP_PANEL_COMMAND, { value: CARD_PANEL });
      }
    } else if (!hasCard && prev.hasCard && open === CARD_PANEL) {
      ours.current = true;
      void canvas.commands.run(APP_PANEL_COMMAND, { value: CARD_PANEL });
    }
  }, [canvas, open, mode, hasCard]);
  return null;
}
function PresentTidy() {
  const canvas = useGraphCanvas();
  const mode = useAppMode(canvas);
  const minimapWas = useRef(null);
  useEffect(() => {
    const minimap = canvas.layers.get(MINIMAP);
    if (mode === "present") {
      if (canvas.commands.value(APP_PANEL_COMMAND)) void canvas.commands.run(APP_PANEL_COMMAND, { value: null });
      if (minimap && minimapWas.current === null) {
        minimapWas.current = minimap.visible;
        minimap.setVisible(false);
      }
    } else if (minimap && minimapWas.current !== null) {
      minimap.setVisible(minimapWas.current);
      minimapWas.current = null;
    }
  }, [canvas, mode]);
  return null;
}

// src/apps/visualiser/presets.ts
var DAG_LAYER = "graph";
var DAG_LAYOUT = "elk";
var DAG_TONES = {
  muted: 6581107,
  queued: 6581107,
  info: 2861914,
  running: 2861914,
  success: 1096065,
  warning: 16096779,
  error: 15680580
};
var NODE_RADIUS2 = 13;
var LABEL_COLOUR = 9542049;
var EDGE_COLOUR = 6581107;
var STROKE = 1579547;
var nodeData = (n) => n.data ?? {};
var edgeData = (e) => e.data ?? {};
function dagNodeStyle(tones) {
  const fill2 = (n) => tones[nodeData(n).tone ?? "muted"] ?? tones.muted ?? EDGE_COLOUR;
  return {
    shape: { kind: "circle", radius: NODE_RADIUS2 },
    bgFill: fill2,
    bgAlpha: (n) => nodeData(n).disabled ? 0.25 : 1,
    bgStrokeWidth: 2,
    bgStrokeColor: (n) => nodeData(n).disabled ? fill2(n) : STROKE,
    bgStrokeDashArray: (n) => nodeData(n).disabled ? [3, 3] : [0, 0],
    labelText: (n) => String(nodeData(n).text ?? n.id),
    labelColor: LABEL_COLOUR,
    labelFontSize: 12,
    labelPlacement: "bottom",
    labelOffsetY: 5,
    labelLineHeight: 14
  };
}
function dagEdgeStyle(tones) {
  const colour2 = (e) => edgeData(e).highlight ? tones.info ?? EDGE_COLOUR : EDGE_COLOUR;
  return {
    strokeColor: colour2,
    strokeWidth: (e) => edgeData(e).highlight ? 2.5 : 1.5,
    strokeDashArray: (e) => edgeData(e).dashed ? [4, 3] : [0, 0],
    arrowTargetShape: "triangle",
    arrowTargetSize: 7,
    arrowTargetColor: colour2,
    labelText: (e) => String(edgeData(e).label ?? ""),
    labelColor: LABEL_COLOUR,
    labelFontSize: 10,
    // A dashed edge often runs past the node between its ends; its label sits on the other side.
    labelOffsetY: (e) => edgeData(e).dashed ? 9 : -9
  };
}
var VISUALISER_CONFIG = {
  activeLayout: DAG_LAYOUT,
  fitOnLoad: false,
  layers: {
    background: { type: "pattern", patternType: "dots", alpha: 0.4 }
  },
  layouts: {
    [DAG_LAYOUT]: { algorithm: "layered", direction: "RIGHT", nodeSpacing: 76, layerSpacing: 150 }
  },
  behaviours: {
    pan: { enabled: true },
    wheel: { enabled: true },
    "drag-node": { enabled: true },
    "click-select": { enabled: true },
    "label-resolution": { enabled: true }
  }
};
var VISUALISER_PANELS = [
  { id: "styling", component: "styling", title: "Styling", icon: "palette" },
  { id: "legend", component: "legend", title: "Legend", icon: "legend" },
  { id: "layers", component: "layers", title: "Layers", icon: "layers" }
];
var VISUALISER_APP = { layout: "framed", panels: VISUALISER_PANELS };
var VISUALISER_FLOATING = {
  layout: "floating",
  panels: VISUALISER_PANELS,
  regions: {
    "top-left": { surface: "hairline", items: ["pointer-tools"] },
    "bottom-left": { surface: "hairline", items: ["zoom-field", "fit", "lock"] }
  }
};
var hex = (n) => `#${n.toString(16).padStart(6, "0")}`;
function swatchKind({ swatch, dashed }) {
  if (swatch === "node") return dashed ? "ring" : "dot";
  return dashed ? "dashed" : "line";
}
function DagLegend({ legend, tones = DAG_TONES, error, note: note2, className }) {
  const copy = note2 ?? legend?.note;
  return /* @__PURE__ */ jsx(
    "div",
    {
      className: cn(
        "pointer-events-none max-w-2xl rounded-sm border bg-card/90 px-2 py-1.5 backdrop-blur",
        error ? "border-destructive/50" : "border-border",
        className
      ),
      children: error ? /* @__PURE__ */ jsx("span", { className: "text-destructive", children: error }) : /* @__PURE__ */ jsxs(Fragment$1, { children: [
        legend?.keys.length ? /* @__PURE__ */ jsx(Legend, { className: "mb-1 text-muted-foreground", children: legend.keys.map((key) => /* @__PURE__ */ jsx(
          LegendItem,
          {
            kind: swatchKind(key),
            color: key.swatch === "node" ? hex(tones[key.tone ?? "muted"] ?? tones.muted ?? 6581107) : "var(--muted-foreground)",
            label: key.label
          },
          key.label
        )) }) : null,
        copy ? /* @__PURE__ */ jsx("span", { className: "text-muted-foreground", children: copy }) : null
      ] })
    }
  );
}
var COLUMN_GAP = 190;
var ROW_GAP = 90;
var FIT = { padding: 70, maxZoom: 1 };
var NO_DETAIL = {
  templates: { only: {} },
  options: { only: "" },
  initial: "only"
};
var sameSelection2 = (a, b) => a?.kind === b?.kind && a?.id === b?.id;
function useStableValue2(value) {
  const signature = JSON.stringify(value);
  const ref = useRef({ signature, value });
  if (ref.current.signature !== signature) ref.current = { signature, value };
  return ref.current.value;
}
function seedColumns(data) {
  const rows = /* @__PURE__ */ new Map();
  return {
    ...data,
    nodes: data.nodes.map((node) => {
      const column = node.data?.column;
      if (node.position || typeof column !== "number") return node;
      const row = rows.get(column) ?? 0;
      rows.set(column, row + 1);
      return {
        ...node,
        position: { x: column * COLUMN_GAP, y: row * ROW_GAP }
      };
    })
  };
}
function VisualiserApp({
  data: dataProp,
  config,
  detail,
  initialDetail,
  tones = DAG_TONES,
  legend,
  error,
  emptyHint = "Nothing to draw yet.",
  chrome = "app",
  app,
  overrides,
  layout = "layered",
  title,
  message: message2,
  selected = null,
  onSelect,
  connect,
  renderNode,
  renderEdge,
  theme = true,
  dockSection,
  headerClassName,
  height,
  onReady: onReadyProp,
  children
}) {
  const stable = useStableValue2(dataProp);
  const data = useMemo(() => seedColumns(stable), [stable]);
  const [canvas, setCanvas] = useState(null);
  const floating = overrides?.layout === "floating" || app?.layout === "floating" && overrides?.layout === void 0;
  const appSpec = app ?? (floating ? VISUALISER_FLOATING : VISUALISER_APP);
  const panel = chrome === "panel" || floating;
  const ownConfig = config === void 0;
  const explorerConfig2 = config ?? VISUALISER_CONFIG;
  const levels = detail ?? NO_DETAIL;
  const tonesKey = JSON.stringify(tones);
  const nodeStyle = useMemo(() => ownConfig ? dagNodeStyle(tones) : void 0, [ownConfig, tonesKey]);
  const edgeStyle = useMemo(() => ownConfig ? dagEdgeStyle(tones) : void 0, [ownConfig, tonesKey]);
  const [connectTool, setConnectTool] = useState(false);
  const connecting = !!connect && connectTool;
  const connectRef = useRef(connect);
  connectRef.current = connect;
  const [refusal, setRefusal] = useState(null);
  const { level: level2, setLevel, initialConfig } = useDetailTemplates({
    canvas: layout === "layered" ? canvas : null,
    config: explorerConfig2,
    detail: levels,
    data,
    layout: DAG_LAYOUT,
    layerId: DAG_LAYER,
    fitPadding: FIT.padding,
    fitMaxZoom: FIT.maxZoom,
    ...initialDetail !== void 0 ? { initial: initialDetail } : {}
  });
  useEffect(() => {
    if (!canvas || layout !== "fixed" || data.nodes.length === 0) return;
    const id = requestAnimationFrame(() => canvas.fitView(FIT.padding, { maxZoom: FIT.maxZoom }));
    return () => cancelAnimationFrame(id);
  }, [canvas, layout, data]);
  const frame2 = useRef(null);
  const handedOver = useRef(false);
  useEffect(() => {
    const el = canvas?.renderer?.canvasElement ?? frame2.current;
    if (!canvas || !el || typeof ResizeObserver === "undefined") return;
    let size = null;
    let raf = null;
    const observer = new ResizeObserver(([entry]) => {
      const box = entry?.contentRect;
      if (!box) return;
      const next = { w: Math.round(box.width), h: Math.round(box.height) };
      const changed = size !== null && (size.w !== next.w || size.h !== next.h);
      size = next;
      if (!changed || handedOver.current || raf !== null) return;
      if (canvas.store.view.getState().runtime.layout.running) return;
      raf = requestAnimationFrame(() => {
        raf = null;
        canvas.fitView(FIT.padding, { maxZoom: FIT.maxZoom });
      });
    });
    observer.observe(el);
    const offStart = canvas.events.on("layout:run:start", () => {
      handedOver.current = false;
    });
    const offEnd = canvas.events.on("layout:run:end", ({ reason }) => {
      if (reason !== "settled" || handedOver.current) return;
      requestAnimationFrame(() => canvas.fitView(FIT.padding, { maxZoom: FIT.maxZoom }));
    });
    return () => {
      observer.disconnect();
      offStart();
      offEnd();
      if (raf !== null) cancelAnimationFrame(raf);
    };
  }, [canvas]);
  const handOver = useCallback(() => {
    handedOver.current = true;
  }, []);
  const dock = useSidePanels(
    [
      {
        id: "settings",
        icon: Settings,
        label: "Settings",
        render: (c) => /* @__PURE__ */ jsx(CanvasSettingsEditorPanel, { canvas: c, className: "border-0 bg-transparent shadow-none" })
      }
    ],
    dockSection ? { section: dockSection } : void 0
  );
  const canvasRef = useRef(canvas);
  canvasRef.current = canvas;
  const createEdge = useCallback(
    (source, target) => {
      const said = connectRef.current?.onConnect(source, target) ?? null;
      if (!panel) {
        if (said) canvasRef.current?.showMessage(said);
      } else setRefusal(said);
      return null;
    },
    [panel]
  );
  const onReady = useCallback(
    (c) => {
      setCanvas(c);
      if (message2) c?.showMessage(message2);
      onReadyProp?.(c);
    },
    [message2, onReadyProp]
  );
  useEffect(() => {
    const drag = canvas?.behaviours.get("drag-node");
    if (!drag) return;
    if (connecting) drag.disable();
    else drag.enable();
  }, [canvas, connecting]);
  const selectRef = useRef(onSelect);
  selectRef.current = onSelect;
  const selectedRef = useRef(selected);
  selectedRef.current = selected;
  useEffect(() => {
    const select2 = canvas?.behaviours.get("click-select");
    if (!select2) return;
    return select2.events.on("selection:change", (snapshot) => {
      const [node] = snapshot.shapeIds;
      const [edge] = snapshot.connectorIds;
      const next = snapshot.shapeIds.length + snapshot.connectorIds.length !== 1 ? null : node ? { kind: "node", id: node } : { kind: "edge", id: edge };
      if (!sameSelection2(next, selectedRef.current)) selectRef.current?.(next);
    });
  }, [canvas]);
  useEffect(() => {
    const select2 = canvas?.behaviours.get("click-select");
    if (!select2) return;
    if (!selected) select2.clearSelection();
    else select2.select(selected.id, selected.kind === "node" ? "shape" : "connector");
  }, [canvas, selected]);
  if (data.nodes.length === 0) {
    return /* @__PURE__ */ jsx("div", { className: "flex h-full w-full items-center justify-center p-6 text-center text-muted-foreground", children: emptyHint });
  }
  const mountConfig = layout === "fixed" ? {
    ...initialConfig,
    activeLayout: void 0
  } : initialConfig;
  const levelKeys = Object.keys(levels.options);
  const connectItem = connect ? [
    {
      key: "connect",
      type: "toggle",
      icon: Spline,
      label: connect.label,
      active: connecting,
      onToggle: () => setConnectTool((on) => !on)
    }
  ] : [];
  return /* @__PURE__ */ jsx(
    "div",
    {
      ref: frame2,
      className: height === void 0 ? "h-full w-full" : "w-full",
      onPointerDownCapture: handOver,
      onWheelCapture: handOver,
      children: /* @__PURE__ */ jsxs(
        GraphCanvasApp,
        {
          data,
          config: mountConfig,
          onReady,
          bundle: false,
          showHeader: !panel,
          app: appSpec,
          ...overrides ? { overrides } : {},
          ...height !== void 0 ? { height } : {},
          ...panel ? {} : {
            header: {
              ...headerClassName ? { className: headerClassName } : {},
              ...title ? { title } : { left: null },
              center: /* @__PURE__ */ jsx(
                GraphControlsToolbar,
                {
                  sections: {
                    layout: false,
                    history: false,
                    style: false,
                    edit: false,
                    grid: false
                  },
                  extraItems: connectItem
                }
              ),
              right: () => /* @__PURE__ */ jsx(
                ToolbarControls,
                {
                  orientation: "horizontal",
                  items: [
                    ...levelKeys.length > 1 ? [
                      {
                        type: "select",
                        key: "detail",
                        label: "Detail",
                        value: level2,
                        options: levels.options,
                        onChange: (v) => setLevel(v)
                      }
                    ] : [],
                    ...dock.items
                  ]
                }
              )
            },
            footer: { left: /* @__PURE__ */ jsx(GraphStatusBar, {}), right: /* @__PURE__ */ jsx(CanvasMessageBar, {}) },
            right: dock.region
          },
          children: [
            /* @__PURE__ */ jsx(BackgroundLayer, { id: "background" }),
            /* @__PURE__ */ jsx(
              GraphLayer,
              {
                id: DAG_LAYER,
                data,
                ...nodeStyle ? { node: { style: nodeStyle } } : {},
                ...edgeStyle ? { edge: { style: edgeStyle } } : {}
              }
            ),
            theme !== false ? /* @__PURE__ */ jsx(ThemeBehaviour, { id: "theme" }) : null,
            theme === "tokens" ? /* @__PURE__ */ jsx(CanvasThemeSync, { source: "tokens" }) : theme ? /* @__PURE__ */ jsx(CanvasThemeSync, { source: "library" }) : null,
            /* @__PURE__ */ jsx(DragPanBehaviour, { id: "pan" }),
            /* @__PURE__ */ jsx(WheelZoomBehaviour, { id: "wheel" }),
            /* @__PURE__ */ jsx(DragNodeBehaviour, { id: "drag-node", targetLayerId: DAG_LAYER, enabled: !connecting }),
            connect ? /* @__PURE__ */ jsx(DrawEdgeBehaviour, { id: "draw-edge", targetLayerId: DAG_LAYER, enabled: connecting, createEdge }) : null,
            /* @__PURE__ */ jsx(HoverActivateBehaviour, { id: "hover", targetLayerId: DAG_LAYER }),
            /* @__PURE__ */ jsx(ClickSelectBehaviour, { id: "click-select", targetLayerId: DAG_LAYER }),
            /* @__PURE__ */ jsx(ElkLayout, { id: DAG_LAYOUT, targetLayerId: DAG_LAYER, fitPadding: null }),
            /* @__PURE__ */ jsx(TextResolutionLODBehaviour, { id: "label-resolution", targetLayerId: DAG_LAYER }),
            /* @__PURE__ */ jsx(NodeLabelLODBehaviour, { id: "text-lod", targetLayerId: DAG_LAYER }),
            renderNode || renderEdge ? /* @__PURE__ */ jsx(
              HoverElementPreviewBehaviour,
              {
                targetLayerId: DAG_LAYER,
                ...renderNode ? { renderNode } : {},
                ...renderEdge ? { renderEdge } : {}
              }
            ) : null,
            panel && connect ? /* @__PURE__ */ jsx("div", { className: "absolute left-2 top-2 rounded-sm border bg-card/90 p-0.5 backdrop-blur", children: /* @__PURE__ */ jsx(
              ToolbarControls,
              {
                orientation: "horizontal",
                items: [
                  {
                    key: "select",
                    type: "toggle",
                    icon: MousePointer2,
                    label: "Select / move",
                    active: !connecting,
                    onToggle: () => setConnectTool(false)
                  },
                  ...connectItem
                ]
              }
            ) }) : null,
            panel && (legend || error || refusal) ? /* @__PURE__ */ jsx(
              DagLegend,
              {
                className: floating ? "absolute bottom-14 left-2 right-2" : "absolute bottom-2 left-2 right-2",
                legend,
                tones,
                error: error ?? refusal,
                note: connecting ? connect?.hint : void 0
              }
            ) : null,
            children
          ]
        }
      )
    }
  );
}

export { ANNOTATE_TOOLS, ANNOTATE_TOOL_KEYS, ANNOTATION_TOKEN, APP_DOCK, APP_EDGE, APP_LAYOUT_COMMAND, APP_PANEL_COMMAND, AnnotationsOverlay, AnnotationsProvider, AnnotationsViewPanel, AppContextMenus, AppLayoutPopover, AppModePicker, AppPanel, AppRegistryProvider, BASE_CONFIG, BoardChangesViewPanel, CANVAS_TOOLBAR_ITEMS, CARD_STYLING_FIELDS, CHROME_TOOLBAR_WIDGETS, COLOR_PRESETS, COLOR_ROLES, COLOR_ROLE_OPTIONS, CanvasControlsToolbar, CanvasDensityProvider, CanvasLegend, CanvasMessageBar, CanvasSettingsBrowser, CanvasSettingsEditorPanel, ChangeStepsViewPanel, ChangesCount, ChangesViewPanel, ClearCanvasToolbar, ContextMenuOverlay, DAG_LAYER, DAG_LAYOUT, DAG_TONES, DEFAULT_ANNOTATION_VIEW, DEFAULT_CANVAS_SETTINGS_SCHEMAS, DEFAULT_LAYOUT_PRESET_CARDS, DEFAULT_LAYOUT_PRESET_DEFAULTS, DEFAULT_LAYOUT_PRESET_OPTIONS, DEFAULT_TOOLBAR_ICONS, DEFAULT_TOOLBAR_PRESETS, DEFAULT_TOOLBAR_WIDGETS, DENSITY_ORDER, DagLegend, DetailCard, DevInfoToggleButton, EDGE_TYPE_TOOLBAR_ITEMS, EDIT_TOOLBAR_ITEMS, EXPAND_PAGE_SIZE, EXPLORER_CENTRALITY, EXPLORER_DOCK_ITEMS, EXPLORER_IDS, EXPLORER_LAYOUT_PRESETS, EXPLORER_MENUS, EXPLORER_MODES, EXPLORER_ROW_ITEMS, EXPLORER_SHORTCUTS, EXPLORER_TOOLBAR_ITEMS, EXPLORER_VIEW_ROW_ITEMS, EXPORT_IMAGE_AREA_OPTIONS, EXPORT_IMAGE_BACKGROUND_OPTIONS, EXPORT_IMAGE_FORMAT_OPTIONS, EXPORT_IMAGE_RATIO_OPTIONS, EXPORT_IMAGE_SCALE_OPTIONS, EdgeEndpoints, EdgePreviewCard, EditToolbar, ElementCard, ElementEditorPanel, ElementPopover, ElementViewPanel, ExpandController, ExpandLedger, ExpandStatus, ExplorerApp, ExportImagePanel, ExportImageToolbar, ExportStatePanel, ExportStateToolbar, ExportViewPanel, FilterViewPanel, FindInCanvasViewPanel, GRAPH_COLLAPSE_COMMAND, GRAPH_EXPAND_COMMAND, GRAPH_TOOLBAR_ITEMS, GRID_TOOLBAR_ITEMS, GeoToolsToolbar, GraphCanvasApp, GraphCanvasAppRoot, GraphCanvasAppSurface, GraphContextMenuRoot, GraphControlsToolbar, GraphControlsToolbarLite, GraphLayoutToolbar, GraphStatusBar, GraphToolbar, GridToolbar, HAND_TOOL, HISTORY_TOOLBAR_ITEMS, HeaderToolbars, HiddenStatus, HiddenViewPanel, HistoryToolbar, HistoryViewPanel, HoverElementPreviewCard, INPUT_TOOLBAR_ITEMS, InlineNameField, LAYOUT_PRESETS, LAYOUT_TOOLBAR_ITEMS, LayersViewPanel, LayoutPresetOptions, LayoutPresetPicker, LayoutPresetReset, LayoutPresetThumbnail, LayoutPresetsViewPanel, LegendViewPanel, MODELLER_ADD_TYPE_COMMAND, MODELLER_CONFIG, MODELLER_CONNECT_END_STATE, MODELLER_CONNECT_TOOL_ITEM, MODELLER_DETAIL_COMMAND, MODELLER_LAYOUT_PRESETS, MODELLER_LENS, MODELLER_LENS_HIDDEN_EDGE, MODELLER_LENS_LAYOUT, MODELLER_LENS_LOOP_EDGE, MODELLER_LENS_NODE, MODELLER_MENUS, MODELLER_MODES2 as MODELLER_MODES, MODELLER_NODE_TOOL_ITEM, MODELLER_STAGED_COMMAND, MODELLER_TOOLBAR_ITEMS, MODELLER_WORK_MODES, MenuItemList, MessageStatus, MiniMapToggleButton, ModellerApp, ModellerToolbar, NAVIGATION_TOOLBAR_ITEMS, NO_ROLE, NodePreviewCard, NodeStructureEditorPanel, NodeStylingEditorPanel, PANEL_CATALOG, PAN_PAD_TOOLBAR_ITEMS, PAN_TOOLBAR_ITEMS, POINTER_SELECT_OPTIONS, Panel, PinnedViewPanel, PlaybookPresentButton, PlaybookPresenter, PlaybookStepper, PlaybookViewPanel, PointerTools, PropertyDetailView, RegionToolbars, RendererCapabilityBanner, RendererStatus, SCHEMA_DEFAULT_ICON, SCHEMA_DETAIL, SCHEMA_FRAME_EMPTY_TYPE, SCHEMA_FRAME_TYPE, SCHEMA_LAYER, SCHEMA_METAGRAPH_LAYER_ID, SCHEMA_WILDCARD, SELECT_MODE_TOOLBAR_ITEMS, SIMPLE_STYLING_FIELDS, SLOT_BINDING_FIELDS, SLOT_STYLING_FIELDS, STYLING_SCALAR_FIELDS, SchemaToolbar, SchemaViewPanel, StylingViewPanel, THEME_TOOLBAR_ITEMS, TOOLBAR_ITEM_CATALOG, TYPE_ICONS, TYPE_ICON_FALLBACK, TYPE_ICON_SET, TemplateListViewPanel, TemplateViewPanel, ThemeToggle, ToolbarControls, ToolbarItems, Toolbars, ToolbarsEditor, ToolbarsEditorPanel, Tooltipped, UNSAVED_SAVE_COMMAND, VIEW_MODES, VIEW_TOOLBAR_ITEMS, VISUALISER_CONFIG, ViewStatus, ViewToolbar, VisualiserApp, WORK_MODES, ZOOM_LEVEL_TOOLBAR_ITEMS, ZOOM_TOOLBAR_ITEMS, ZoomField, annotationIdOf, appMenuRows, applyIconOverrides, areaQueryFields, asRole, backgroundLayerFields, bindingScalarFields, bindingToForm, bindingToLine, boardDensity, brushSelectFields, bubbleSetsLayerFields, catalogItems, clickInspectFields, clickSelectFields, clickViewFields, collapseExpandFields, colorByFields, commandMenuItems, contentLODFields, contextMenuFields, controlWidgetOptionsSpecs, createNodeFields, d3ForceLayoutFields, d3HierarchyLayoutFields, d3SankeyLayoutFields, dagEdgeStyle, dagNodeStyle, defaultExplorerPanels, defaultPropertyRenderers, defineToolbarItems, densityContourFillLayerFields, densityContourStrokeLayerFields, detailConfig, devInfoLayerFields, displayNameOf, dragNodeFields, dragPanFields, dragShapeFields, drawEdgeFields, drawGeoFeatureFields, edgeLODFields, edgeLabelLODFields, edgeScaleLodFields, editElement, elementKey, elkLayoutFields, entranceFields, eraseFields, expandMenuSlots, explorerConfig, exportGraphData, fisheyeFields, focusFields, formToBinding, formToOptions, formToOptions10, formToOptions11, formToOptions12, formToOptions13, formToOptions14, formToOptions15, formToOptions16, formToOptions17, formToOptions18, formToOptions19, formToOptions2, formToOptions20, formToOptions21, formToOptions22, formToOptions23, formToOptions24, formToOptions25, formToOptions26, formToOptions27, formToOptions28, formToOptions29, formToOptions3, formToOptions30, formToOptions31, formToOptions32, formToOptions33, formToOptions34, formToOptions35, formToOptions36, formToOptions37, formToOptions38, formToOptions39, formToOptions4, formToOptions40, formToOptions41, formToOptions42, formToOptions43, formToOptions44, formToOptions45, formToOptions46, formToOptions47, formToOptions48, formToOptions49, formToOptions5, formToOptions50, formToOptions51, formToOptions52, formToOptions53, formToOptions6, formToOptions7, formToOptions8, formToOptions9, formToPanel, formToStyling, geoFeaturesLayerFields, geometricLayoutFields, graphLegendLayerFields, hasOverrides, hasRegionToolbars, hexToNumber, hoverActivateFields, hoverElementPreviewFields, invalidBindingLines, isEditingNewElement, isImageUrl, isSafeHref, itemsAtDensity, keyboardCameraFields, keyboardShortcutsFields, labelCollisionFields, labelLodFormToOptions, labelLodOptionsToForm, labelOfEdge, labelOfNode, lanesLayerFields, lassoSelectFields, lineToBinding, mapLayerFields, measureFields, mergeAppSpec, miniMapLayerFields, modeFields2 as modeFields, newElementId, newRecords, newestUndoableId, nodeCentralityFields, nodeLabelLODFields, nodeResizeFields, nodeScaleLodFields, nodeSwatchColor, numberToHex, openAppPanel, openElementEditor, optionsToForm, optionsToForm10, optionsToForm11, optionsToForm12, optionsToForm13, optionsToForm14, optionsToForm15, optionsToForm16, optionsToForm17, optionsToForm18, optionsToForm19, optionsToForm2, optionsToForm20, optionsToForm21, optionsToForm22, optionsToForm23, optionsToForm24, optionsToForm25, optionsToForm26, optionsToForm27, optionsToForm28, optionsToForm29, optionsToForm3, optionsToForm30, optionsToForm31, optionsToForm32, optionsToForm33, optionsToForm34, optionsToForm35, optionsToForm36, optionsToForm37, optionsToForm38, optionsToForm39, optionsToForm4, optionsToForm40, optionsToForm41, optionsToForm42, optionsToForm43, optionsToForm44, optionsToForm45, optionsToForm46, optionsToForm47, optionsToForm48, optionsToForm49, optionsToForm5, optionsToForm50, optionsToForm51, optionsToForm52, optionsToForm53, optionsToForm6, optionsToForm7, optionsToForm8, optionsToForm9, panelToForm, parallelEdgeFields, pinchZoomFields, renderPropertyValue, renderSchemaEdge, renderSchemaNode, resolvePropertyRenderer, resolveToolbarItem, roleField, schemaToMetaGraph, showsAtDensity, stopEditingElement, stylingToForm, templateRows, textResolutionLodFields, themeFields, trackingFields, trailsLayerFields, typeColor, typeIconId, useAnnotations, useAnnotationsOptional, useAppRegistry, useAppSpec, useApplyTypeStyling, useCanvasDensity, useCommandMenuItems, useDerivedSchema, useDetailTemplates, useElementCommands, useElementEditing, useElementPanel, useExpand, useGraphCanvasApp, useLayoutPresetCards, useLegendTally, usePlaybookStepper, useRegisterCommands, useSidePanels, useToolbarItems, wheelZoomFields, whereOf };
//# sourceMappingURL=chunk-N4MKBRFH.js.map
//# sourceMappingURL=chunk-N4MKBRFH.js.map