import { COLOR_PRESETS, numberToHex, hexToNumber, wheelZoomFields, backgroundLayerFields, geometricLayoutFields, dragPanFields, pinchZoomFields, keyboardCameraFields, keyboardShortcutsFields, dragShapeFields, devInfoLayerFields, clickSelectFields, clickInspectFields, clickViewFields, focusFields, brushSelectFields, entranceFields, lassoSelectFields, hoverActivateFields, hoverElementPreviewFields, dragNodeFields, nodeResizeFields, collapseExpandFields, createNodeFields, drawEdgeFields, eraseFields, contextMenuFields, colorByFields, themeFields, fisheyeFields, nodeCentralityFields, contentLODFields, edgeLODFields, parallelEdgeFields, textResolutionLodFields, nodeScaleLodFields, edgeScaleLodFields, drawGeoFeatureFields, measureFields, areaQueryFields, trackingFields, geoFeaturesLayerFields, trailsLayerFields, lanesLayerFields, labelCollisionFields, miniMapLayerFields, graphLegendLayerFields, d3ForceLayoutFields, elkLayoutFields, d3HierarchyLayoutFields, d3SankeyLayoutFields, densityContourFillLayerFields, densityContourStrokeLayerFields, bubbleSetsLayerFields, mapLayerFields, nodeSwatchColor, displayNameOf, labelOfNode, labelOfEdge, GraphCanvasApp, CanvasMessageBar, GraphStatusBar, GraphControlsToolbar, GraphContextMenuRoot, invalidBindingLines, Tooltipped } from './chunk-N4MKBRFH.js';
export { ANNOTATE_TOOLS, ANNOTATE_TOOL_KEYS, ANNOTATION_TOKEN, APP_DOCK, APP_EDGE, APP_LAYOUT_COMMAND, APP_PANEL_COMMAND, AnnotationsOverlay, AnnotationsProvider, AnnotationsViewPanel, AppContextMenus, AppLayoutPopover, AppModePicker, AppPanel, AppRegistryProvider, BoardChangesViewPanel, CANVAS_TOOLBAR_ITEMS, CARD_STYLING_FIELDS, CHROME_TOOLBAR_WIDGETS, COLOR_PRESETS, COLOR_ROLES, COLOR_ROLE_OPTIONS, CanvasControlsToolbar, CanvasDensityProvider, CanvasLegend, CanvasMessageBar, CanvasSettingsBrowser, CanvasSettingsEditorPanel, CanvasThemeSync, ChangeStepsViewPanel, ChangesCount, ChangesViewPanel, ClearCanvasToolbar, ContextMenuOverlay, DAG_LAYER, DAG_LAYOUT, DAG_TONES, DEFAULT_ANNOTATION_VIEW, DEFAULT_CANVAS_SETTINGS_SCHEMAS, DEFAULT_LAYOUT_PRESET_CARDS, DEFAULT_LAYOUT_PRESET_DEFAULTS, DEFAULT_LAYOUT_PRESET_OPTIONS, DEFAULT_TOOLBAR_ICONS, DEFAULT_TOOLBAR_PRESETS, DEFAULT_TOOLBAR_WIDGETS, DENSITY_ORDER, DagLegend, DetailCard, DevInfoToggleButton, EDGE_TYPE_TOOLBAR_ITEMS, EDIT_TOOLBAR_ITEMS, EXPAND_PAGE_SIZE, EXPLORER_CENTRALITY, EXPLORER_DOCK_ITEMS, EXPLORER_IDS, EXPLORER_LAYOUT_PRESETS, EXPLORER_MENUS, EXPLORER_MODES, EXPLORER_ROW_ITEMS, EXPLORER_SHORTCUTS, EXPLORER_TOOLBAR_ITEMS, EXPLORER_VIEW_ROW_ITEMS, EXPORT_IMAGE_AREA_OPTIONS, EXPORT_IMAGE_BACKGROUND_OPTIONS, EXPORT_IMAGE_FORMAT_OPTIONS, EXPORT_IMAGE_RATIO_OPTIONS, EXPORT_IMAGE_SCALE_OPTIONS, EdgeEndpoints, EdgePreviewCard, EditToolbar, ElementCard, ElementEditorPanel, ElementPopover, ElementViewPanel, ExpandController, ExpandLedger, ExpandStatus, ExplorerApp, ExportImagePanel, ExportImageToolbar, ExportStatePanel, ExportStateToolbar, ExportViewPanel, FilterViewPanel, FindInCanvasViewPanel, GRAPH_COLLAPSE_COMMAND, GRAPH_EXPAND_COMMAND, GRAPH_TOOLBAR_ITEMS, GRID_TOOLBAR_ITEMS, GeoToolsToolbar, GraphCanvasApp, GraphCanvasAppRoot, GraphCanvasAppSurface, GraphControlsToolbar, GraphControlsToolbarLite, GraphLayoutToolbar, GraphStatusBar, GraphToolbar, GridToolbar, HAND_TOOL, HISTORY_TOOLBAR_ITEMS, HeaderToolbars, HiddenStatus, HiddenViewPanel, HistoryToolbar, HistoryViewPanel, HoverElementPreviewCard, INPUT_TOOLBAR_ITEMS, InlineNameField, LAYOUT_TOOLBAR_ITEMS, LayersViewPanel, LayoutPresetOptions, LayoutPresetPicker, LayoutPresetReset, LayoutPresetThumbnail, LayoutPresetsViewPanel, LegendViewPanel, MODELLER_ADD_TYPE_COMMAND, MODELLER_CONFIG, MODELLER_CONNECT_END_STATE, MODELLER_CONNECT_TOOL_ITEM, MODELLER_DETAIL_COMMAND, MODELLER_LAYOUT_PRESETS, MODELLER_LENS, MODELLER_LENS_HIDDEN_EDGE, MODELLER_LENS_LAYOUT, MODELLER_LENS_LOOP_EDGE, MODELLER_LENS_NODE, MODELLER_MENUS, MODELLER_MODES, MODELLER_NODE_TOOL_ITEM, MODELLER_STAGED_COMMAND, MODELLER_TOOLBAR_ITEMS, MODELLER_WORK_MODES, MenuItemList, MessageStatus, MiniMapToggleButton, ModellerApp, ModellerToolbar, NAVIGATION_TOOLBAR_ITEMS, NO_ROLE, NodePreviewCard, NodeStructureEditorPanel, NodeStylingEditorPanel, PANEL_CATALOG, PAN_PAD_TOOLBAR_ITEMS, PAN_TOOLBAR_ITEMS, POINTER_SELECT_OPTIONS, Panel, PinnedViewPanel, PlaybookPresentButton, PlaybookPresenter, PlaybookStepper, PlaybookViewPanel, PointerTools, PropertyDetailView, RegionToolbars, RendererCapabilityBanner, RendererStatus, SCHEMA_DEFAULT_ICON, SCHEMA_DETAIL, SCHEMA_FRAME_EMPTY_TYPE, SCHEMA_FRAME_TYPE, SCHEMA_LAYER, SCHEMA_METAGRAPH_LAYER_ID, SCHEMA_WILDCARD, SELECT_MODE_TOOLBAR_ITEMS, SIMPLE_STYLING_FIELDS, SLOT_BINDING_FIELDS, SLOT_STYLING_FIELDS, STYLING_SCALAR_FIELDS, SchemaToolbar, SchemaViewPanel, StylingViewPanel, THEME_TOOLBAR_ITEMS, TOOLBAR_ITEM_CATALOG, TYPE_ICONS, TYPE_ICON_FALLBACK, TYPE_ICON_SET, TemplateListViewPanel, TemplateViewPanel, ThemeToggle, ToolbarControls, ToolbarItems, Toolbars, ToolbarsEditor, ToolbarsEditorPanel, Tooltipped, UNSAVED_SAVE_COMMAND, VIEW_MODES, VIEW_TOOLBAR_ITEMS, VISUALISER_CONFIG, ViewStatus, ViewToolbar, VisualiserApp, WORK_MODES, ZOOM_LEVEL_TOOLBAR_ITEMS, ZOOM_TOOLBAR_ITEMS, ZoomField, annotationIdOf, appMenuRows, applyIconOverrides, areaQueryFields, formToOptions44 as areaQueryFormToOptions, optionsToForm44 as areaQueryOptionsToForm, asRole, backgroundLayerFields, formToOptions as backgroundLayerFormToOptions, optionsToForm as backgroundLayerOptionsToForm, bindingScalarFields, bindingToForm, bindingToLine, boardDensity, brushSelectFields, formToOptions22 as brushSelectFormToOptions, optionsToForm22 as brushSelectOptionsToForm, bubbleSetsLayerFields, formToOptions7 as bubbleSetsLayerFormToOptions, optionsToForm7 as bubbleSetsLayerOptionsToForm, catalogItems, clickInspectFields, formToOptions18 as clickInspectFormToOptions, optionsToForm18 as clickInspectOptionsToForm, clickSelectFields, formToOptions17 as clickSelectFormToOptions, optionsToForm17 as clickSelectOptionsToForm, clickViewFields, formToOptions20 as clickViewFormToOptions, optionsToForm20 as clickViewOptionsToForm, collapseExpandFields, formToOptions28 as collapseExpandFormToOptions, optionsToForm28 as collapseExpandOptionsToForm, colorByFields, formToOptions29 as colorByFormToOptions, optionsToForm29 as colorByOptionsToForm, commandMenuItems, contentLODFields, formToOptions39 as contentLODFormToOptions, optionsToForm39 as contentLODOptionsToForm, contextMenuFields, formToOptions33 as contextMenuFormToOptions, optionsToForm33 as contextMenuOptionsToForm, controlWidgetOptionsSpecs, createNodeFields, formToOptions24 as createNodeFormToOptions, optionsToForm24 as createNodeOptionsToForm, d3ForceLayoutFields, formToOptions49 as d3ForceLayoutFormToOptions, optionsToForm49 as d3ForceLayoutOptionsToForm, d3HierarchyLayoutFields, formToOptions51 as d3HierarchyLayoutFormToOptions, optionsToForm51 as d3HierarchyLayoutOptionsToForm, d3SankeyLayoutFields, formToOptions52 as d3SankeyLayoutFormToOptions, optionsToForm52 as d3SankeyLayoutOptionsToForm, dagEdgeStyle, dagNodeStyle, defaultEdgeTypeOf, defaultExplorerPanels, defaultNodeTypeOf, defaultPropertyRenderers, defineToolbarItems, densityContourFillLayerFields, formToOptions5 as densityContourFillLayerFormToOptions, optionsToForm5 as densityContourFillLayerOptionsToForm, densityContourStrokeLayerFields, formToOptions6 as densityContourStrokeLayerFormToOptions, optionsToForm6 as densityContourStrokeLayerOptionsToForm, deriveSchema, detailConfig, devInfoLayerFields, formToOptions2 as devInfoLayerFormToOptions, optionsToForm2 as devInfoLayerOptionsToForm, dragNodeFields, formToOptions15 as dragNodeFormToOptions, optionsToForm15 as dragNodeOptionsToForm, dragPanFields, formToOptions9 as dragPanFormToOptions, optionsToForm9 as dragPanOptionsToForm, dragShapeFields, formToOptions14 as dragShapeFormToOptions, optionsToForm14 as dragShapeOptionsToForm, drawEdgeFields, formToOptions25 as drawEdgeFormToOptions, optionsToForm25 as drawEdgeOptionsToForm, drawGeoFeatureFields, formToOptions42 as drawGeoFeatureFormToOptions, optionsToForm42 as drawGeoFeatureOptionsToForm, edgeLODFields, formToOptions40 as edgeLODFormToOptions, optionsToForm40 as edgeLODOptionsToForm, edgeLabelLODFields, edgeScaleLodFields, formToOptions36 as edgeScaleLodFormToOptions, optionsToForm36 as edgeScaleLodOptionsToForm, editElement, elementKey, elkLayoutFields, formToOptions50 as elkLayoutFormToOptions, optionsToForm50 as elkLayoutOptionsToForm, entranceFields, formToOptions38 as entranceFormToOptions, optionsToForm38 as entranceOptionsToForm, eraseFields, formToOptions26 as eraseFormToOptions, optionsToForm26 as eraseOptionsToForm, expandMenuSlots, explorerConfig, exportGraphData, fisheyeFields, formToOptions31 as fisheyeFormToOptions, optionsToForm31 as fisheyeOptionsToForm, focusFields, formToOptions19 as focusFormToOptions, optionsToForm19 as focusOptionsToForm, formToBinding, formToPanel, formToStyling, geoFeaturesLayerFields, formToOptions45 as geoFeaturesLayerFormToOptions, optionsToForm45 as geoFeaturesLayerOptionsToForm, geometricLayoutFields, formToOptions53 as geometricLayoutFormToOptions, optionsToForm53 as geometricLayoutOptionsToForm, BASE_CONFIG as graphCanvasAppBaseConfig, LAYOUT_PRESETS as graphCanvasAppLayoutPresets, graphLegendLayerFields, formToOptions4 as graphLegendLayerFormToOptions, optionsToForm4 as graphLegendLayerOptionsToForm, hasOverrides, hasRegionToolbars, hexToNumber, hoverActivateFields, formToOptions16 as hoverActivateFormToOptions, optionsToForm16 as hoverActivateOptionsToForm, hoverElementPreviewFields, formToOptions21 as hoverElementPreviewFormToOptions, optionsToForm21 as hoverElementPreviewOptionsToForm, isEditingNewElement, isImageUrl, isSafeHref, itemsAtDensity, keyboardCameraFields, formToOptions11 as keyboardCameraFormToOptions, optionsToForm11 as keyboardCameraOptionsToForm, keyboardShortcutsFields, formToOptions12 as keyboardShortcutsFormToOptions, optionsToForm12 as keyboardShortcutsOptionsToForm, labelCollisionFields, formToOptions48 as labelCollisionFormToOptions, optionsToForm48 as labelCollisionOptionsToForm, labelLodFormToOptions as labelLODFormToOptions, labelLodOptionsToForm as labelLODOptionsToForm, lanesLayerFields, formToOptions47 as lanesLayerFormToOptions, optionsToForm47 as lanesLayerOptionsToForm, lassoSelectFields, formToOptions23 as lassoSelectFormToOptions, optionsToForm23 as lassoSelectOptionsToForm, lineToBinding, mapLayerFields, formToOptions8 as mapLayerFormToOptions, optionsToForm8 as mapLayerOptionsToForm, measureFields, formToOptions43 as measureFormToOptions, optionsToForm43 as measureOptionsToForm, mergeAppSpec, miniMapLayerFields, formToOptions3 as miniMapLayerFormToOptions, optionsToForm3 as miniMapLayerOptionsToForm, modeFields, newElementId, newRecords, newestUndoableId, nodeCentralityFields, formToOptions32 as nodeCentralityFormToOptions, optionsToForm32 as nodeCentralityOptionsToForm, nodeLabelLODFields, nodeResizeFields, formToOptions27 as nodeResizeFormToOptions, optionsToForm27 as nodeResizeOptionsToForm, nodeScaleLodFields, formToOptions35 as nodeScaleLodFormToOptions, optionsToForm35 as nodeScaleLodOptionsToForm, numberToHex, openAppPanel, openElementEditor, panelToForm, parallelEdgeFields, formToOptions37 as parallelEdgeFormToOptions, optionsToForm37 as parallelEdgeOptionsToForm, pinchZoomFields, formToOptions10 as pinchZoomFormToOptions, optionsToForm10 as pinchZoomOptionsToForm, renderPropertyValue, renderSchemaEdge, renderSchemaNode, resolvePropertyRenderer, resolveToolbarItem, roleField, schemaSignature, schemaToMetaGraph, showsAtDensity, stopEditingElement, stylingToForm, templateRows, textResolutionLodFields, formToOptions34 as textResolutionLodFormToOptions, optionsToForm34 as textResolutionLodOptionsToForm, themeFields, formToOptions30 as themeFormToOptions, optionsToForm30 as themeOptionsToForm, trackingFields, formToOptions41 as trackingFormToOptions, optionsToForm41 as trackingOptionsToForm, trailsLayerFields, formToOptions46 as trailsLayerFormToOptions, optionsToForm46 as trailsLayerOptionsToForm, typeColor, typeIconId, useAnnotations, useAnnotationsOptional, useAppRegistry, useAppSpec, useCanvasDensity, useCommandMenuItems, useDerivedSchema, useDetailTemplates, useElementCommands, useElementEditing, useElementPanel, useExpand, useGraphCanvasApp, useLayoutPresetCards, useLegendTally, usePlaybookStepper, useRegisterCommands, useSidePanels, useToolbarItems, wheelZoomFields, formToOptions13 as wheelZoomFormToOptions, optionsToForm13 as wheelZoomOptionsToForm, whereOf } from './chunk-N4MKBRFH.js';
import { FormField, Checkbox } from '@invana/forms';
import { Button, Alert, AlertDescription, Card, cn, Separator, Legend, LegendItem, Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem, CommandShortcut, Dialog, DialogContent, DialogTitle, SectionHeader, SearchInput, ScrollArea, Skeleton, ExpandToggle, Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@invana/ui';
import { useForm, useFieldArray, useWatch, FormProvider } from 'react-hook-form';
import { jsxs, jsx, Fragment } from 'react/jsx-runtime';
import { useEffect, useState, useMemo, useCallback, useRef, useSyncExternalStore, useContext, createElement } from 'react';
import { useStore, BackgroundLayer, LanesLayer, GraphLayer, ThemeBehaviour, CanvasThemeSync, DragPanBehaviour, WheelZoomBehaviour, ClickSelectBehaviour, FocusBehaviour, TextResolutionLODBehaviour, useResolvedCanvas, useCommandStates, GraphCanvasContext } from '@invana/canvas-react';
import { EyeOff, X, ArrowRight, HelpCircle, Crosshair, MousePointer2, Eye, Camera, ImageOff, Pencil, Trash2 } from 'lucide-react';
import { ElkLayout } from '@invana/canvas-react/elk';
import { recordsOnly } from '@invana/graph';
import { renderToStaticMarkup } from 'react-dom/server';

function AdvancedSection({
  title = "Advanced settings",
  defaultOpen = false,
  children
}) {
  return /* @__PURE__ */ jsx(Accordion, { type: "single", collapsible: true, defaultValue: defaultOpen ? "advanced" : void 0, children: /* @__PURE__ */ jsxs(AccordionItem, { value: "advanced", className: "border-b-0", children: [
    /* @__PURE__ */ jsx(AccordionTrigger, { className: "py-2 text-sm font-semibold uppercase tracking-wide text-muted-foreground hover:no-underline", children: title }),
    /* @__PURE__ */ jsx(AccordionContent, { className: "p-0", children })
  ] }) });
}

// src/editor-panels/node-style/composite/fields.ts
var BODY_FILL_FIELD = {
  name: "fill",
  type: "color",
  label: "Card color",
  presetColors: [...COLOR_PRESETS]
};
var BODY_SIZE_FIELDS = [
  { name: "width", type: "number", label: "Width", min: 0, max: 1e3, step: 1 },
  { name: "height", type: "number", label: "Height", min: 0, max: 1e3, step: 1 },
  {
    name: "cornerRadius",
    type: "number",
    label: "Corner radius",
    min: 0,
    max: 200,
    step: 1,
    description: "Rounds the default rounded-rect body. Ignored when a Root shape is set."
  }
];
var BODY_PAINT_FIELDS = [
  { name: "fillAlpha", type: "number", label: "Fill alpha", min: 0, max: 1, step: 0.01 },
  { name: "strokeColor", type: "color", label: "Stroke color", presetColors: [...COLOR_PRESETS] },
  { name: "strokeWidth", type: "number", label: "Stroke width", min: 0, max: 50, step: 0.5 },
  { name: "strokeAlpha", type: "number", label: "Stroke alpha", min: 0, max: 1, step: 0.01 },
  {
    name: "clip",
    type: "boolean",
    label: "Clip parts to silhouette",
    description: "Edge-touching parts (accent bar, header) follow the rounded corners."
  }
];
var BODY_ADVANCED_FIELDS = [...BODY_SIZE_FIELDS, ...BODY_PAINT_FIELDS];
var BODY_FIELDS = [...BODY_SIZE_FIELDS, BODY_FILL_FIELD, ...BODY_PAINT_FIELDS];
var ROOT_KIND_FIELD = {
  name: "rootKind",
  type: "select",
  label: "Root shape",
  description: "Silhouette the card borrows. Body fill / stroke paint it.",
  options: [
    { value: "none", label: "(default rounded rect)" },
    { value: "rect", label: "Rectangle" },
    { value: "circle", label: "Circle" },
    { value: "regular-polygon", label: "Regular polygon" },
    { value: "star", label: "Star" }
  ]
};
var ROOT_GEOMETRY_BY_KIND = {
  none: [],
  rect: [
    { name: "rootWidth", type: "number", label: "Root width", min: 0, max: 1e3, step: 1 },
    { name: "rootHeight", type: "number", label: "Root height", min: 0, max: 1e3, step: 1 },
    { name: "rootCornerRadius", type: "number", label: "Root corner radius", min: 0, max: 200, step: 1 }
  ],
  circle: [{ name: "rootRadius", type: "number", label: "Root radius", min: 0, max: 500, step: 1 }],
  "regular-polygon": [
    { name: "rootSides", type: "number", label: "Sides", min: 3, max: 20, step: 1 },
    { name: "rootRadius", type: "number", label: "Root radius", min: 0, max: 500, step: 1 }
  ],
  star: [
    { name: "rootPoints", type: "number", label: "Points", min: 3, max: 20, step: 1 },
    { name: "rootInnerRadius", type: "number", label: "Inner radius", min: 0, max: 500, step: 1 },
    { name: "rootOuterRadius", type: "number", label: "Outer radius", min: 0, max: 500, step: 1 }
  ]
};
function rootFields(kind) {
  const geometry = kind ? ROOT_GEOMETRY_BY_KIND[kind] ?? [] : [];
  return [ROOT_KIND_FIELD, ...geometry];
}
var withGroup = (group) => (f) => ({ ...f, group });
function basicCompositeFields(_values = {}) {
  return [BODY_FILL_FIELD];
}
function advancedCompositeScalarFields(values = {}) {
  return [
    ...BODY_ADVANCED_FIELDS.map(withGroup("Body")),
    ...rootFields(values.rootKind).map(withGroup("Root"))
  ];
}
function compositeScalarFields(values = {}) {
  return [
    ...BODY_FIELDS.map(withGroup("Body")),
    ...rootFields(values.rootKind).map(withGroup("Root"))
  ];
}
var PART_KIND_FIELD = {
  name: "part",
  type: "select",
  label: "Part",
  options: [
    { value: "rect", label: "Rect" },
    { value: "circle", label: "Circle" },
    { value: "line", label: "Line" },
    { value: "label", label: "Label" },
    { value: "icon", label: "Icon" }
  ]
};
var POS_FIELDS = [
  { name: "x", type: "number", label: "X", step: 1 },
  { name: "y", type: "number", label: "Y", step: 1 }
];
var PART_FILL_FIELDS = [
  { name: "fill", type: "color", label: "Fill", presetColors: [...COLOR_PRESETS] },
  { name: "fillAlpha", type: "number", label: "Fill alpha", min: 0, max: 1, step: 0.01 }
];
var PART_STROKE_FIELDS = [
  { name: "strokeColor", type: "color", label: "Stroke", presetColors: [...COLOR_PRESETS] },
  { name: "strokeWidth", type: "number", label: "Stroke width", min: 0, max: 50, step: 0.5 },
  { name: "strokeAlpha", type: "number", label: "Stroke alpha", min: 0, max: 1, step: 0.01 }
];
var HIT_ID_FIELD = {
  name: "hitId",
  type: "text",
  label: "Hit id",
  placeholder: "(addressable sub-part)"
};
var LABEL_PART_FIELDS = [
  { name: "text", type: "text", label: "Text" },
  {
    name: "anchor",
    type: "select",
    label: "Anchor",
    options: [
      { value: "left", label: "Left" },
      { value: "center", label: "Center" },
      { value: "right", label: "Right" }
    ]
  },
  { name: "fontSize", type: "number", label: "Font size", min: 1, max: 200, step: 1 },
  { name: "fontWeight", type: "number", label: "Font weight", min: 100, max: 900, step: 100 },
  {
    name: "fontStyle",
    type: "select",
    label: "Font style",
    options: [
      { value: "normal", label: "Normal" },
      { value: "italic", label: "Italic" }
    ]
  },
  { name: "labelFill", type: "color", label: "Text color", presetColors: [...COLOR_PRESETS] },
  { name: "lineHeight", type: "number", label: "Line height", min: 0, max: 200, step: 1 },
  {
    name: "align",
    type: "select",
    label: "Align",
    options: [
      { value: "left", label: "Left" },
      { value: "center", label: "Center" },
      { value: "right", label: "Right" }
    ]
  },
  { name: "maxWidth", type: "number", label: "Max width", min: 0, max: 1e3, step: 1 },
  { name: "maxLines", type: "number", label: "Max lines", min: 1, max: 20, step: 1 },
  {
    name: "overflow",
    type: "select",
    label: "Overflow",
    options: [
      { value: "clip", label: "Clip" },
      { value: "ellipsis", label: "Ellipsis" }
    ]
  }
];
var ICON_PART_FIELDS = [
  { name: "size", type: "number", label: "Size", min: 0, max: 400, step: 1 },
  {
    name: "iconKind",
    type: "select",
    label: "Icon kind",
    options: [
      { value: "glyph", label: "Glyph (icon-font / emoji)" },
      { value: "svg-url", label: "SVG URL" }
    ]
  },
  { name: "iconChar", type: "text", label: "Glyph char", placeholder: "e.g. \u2605 or \\ue800" },
  { name: "iconUrl", type: "text", label: "SVG URL", placeholder: "https://\u2026/icon.svg" },
  { name: "iconColor", type: "color", label: "Icon color", presetColors: [...COLOR_PRESETS] },
  {
    name: "iconBackgroundFill",
    type: "color",
    label: "Chip background",
    presetColors: [...COLOR_PRESETS],
    description: "Optional coloured square behind the glyph (the type-tag look)."
  }
];
function partRowFields(kind) {
  switch (kind) {
    case "rect":
      return [
        PART_KIND_FIELD,
        ...POS_FIELDS,
        { name: "width", type: "number", label: "Width", min: 0, max: 1e3, step: 1 },
        { name: "height", type: "number", label: "Height", min: 0, max: 1e3, step: 1 },
        { name: "cornerRadius", type: "number", label: "Corner radius", min: 0, max: 200, step: 1 },
        ...PART_FILL_FIELDS,
        ...PART_STROKE_FIELDS,
        HIT_ID_FIELD
      ];
    case "circle":
      return [
        PART_KIND_FIELD,
        ...POS_FIELDS,
        { name: "radius", type: "number", label: "Radius", min: 0, max: 500, step: 1 },
        ...PART_FILL_FIELDS,
        ...PART_STROKE_FIELDS,
        HIT_ID_FIELD
      ];
    case "line":
      return [
        PART_KIND_FIELD,
        ...POS_FIELDS,
        { name: "x2", type: "number", label: "X2", step: 1 },
        { name: "y2", type: "number", label: "Y2", step: 1 },
        ...PART_STROKE_FIELDS
      ];
    case "icon":
      return [PART_KIND_FIELD, ...POS_FIELDS, ...ICON_PART_FIELDS, HIT_ID_FIELD];
    case "label":
      return [PART_KIND_FIELD, ...POS_FIELDS, ...LABEL_PART_FIELDS];
    default:
      return [PART_KIND_FIELD];
  }
}

// src/editor-panels/node-style/composite/mapping.ts
function colorToHex(v) {
  return typeof v === "number" ? numberToHex(v) : void 0;
}
function hexToColor(s) {
  return s && s.length > 0 ? hexToNumber(s) : void 0;
}
function strokeOf(color, width, alpha) {
  const c = hexToColor(color);
  if (c === void 0) return void 0;
  const out = { color: c };
  if (width !== void 0) out.width = width;
  if (alpha !== void 0) out.alpha = alpha;
  return out;
}
function rootPaint(f) {
  const out = {};
  const fill = hexToColor(f.fill);
  if (fill !== void 0) out.fill = fill;
  const stroke = strokeOf(f.strokeColor, f.strokeWidth, f.strokeAlpha);
  if (stroke) out.stroke = stroke;
  return out;
}
function rootToForm(root) {
  if (!root) return { rootKind: "none" };
  switch (root.kind) {
    case "rect":
      return {
        rootKind: "rect",
        rootWidth: root.width,
        rootHeight: root.height,
        rootCornerRadius: root.cornerRadius
      };
    case "circle":
      return { rootKind: "circle", rootRadius: root.radius };
    case "regular-polygon":
      return { rootKind: "regular-polygon", rootSides: root.sides, rootRadius: root.radius };
    case "star":
      return {
        rootKind: "star",
        rootPoints: root.points,
        rootInnerRadius: root.innerRadius,
        rootOuterRadius: root.outerRadius
      };
    default:
      return { rootKind: "none" };
  }
}
function buildRoot(f) {
  const paint = rootPaint(f);
  const origin = { x: 0, y: 0 };
  switch (f.rootKind) {
    case "rect":
      return {
        kind: "rect",
        ...origin,
        width: f.rootWidth ?? f.width ?? 160,
        height: f.rootHeight ?? f.height ?? 96,
        ...f.rootCornerRadius != null ? { cornerRadius: f.rootCornerRadius } : {},
        ...paint
      };
    case "circle":
      return { kind: "circle", ...origin, radius: f.rootRadius ?? 48, ...paint };
    case "regular-polygon":
      return {
        kind: "regular-polygon",
        ...origin,
        sides: f.rootSides ?? 6,
        radius: f.rootRadius ?? 48,
        ...paint
      };
    case "star":
      return {
        kind: "star",
        ...origin,
        points: f.rootPoints ?? 5,
        innerRadius: f.rootInnerRadius ?? 24,
        outerRadius: f.rootOuterRadius ?? 48,
        ...paint
      };
    default:
      return void 0;
  }
}
function partToRow(p) {
  switch (p.part) {
    case "rect":
      return {
        part: "rect",
        x: p.x,
        y: p.y,
        width: p.width,
        height: p.height,
        cornerRadius: p.cornerRadius,
        fill: colorToHex(p.fill),
        fillAlpha: p.fillAlpha,
        strokeColor: colorToHex(p.stroke?.color),
        strokeWidth: p.stroke?.width,
        strokeAlpha: p.stroke?.alpha,
        hitId: p.hitId
      };
    case "circle":
      return {
        part: "circle",
        x: p.x,
        y: p.y,
        radius: p.radius,
        fill: colorToHex(p.fill),
        fillAlpha: p.fillAlpha,
        strokeColor: colorToHex(p.stroke?.color),
        strokeWidth: p.stroke?.width,
        strokeAlpha: p.stroke?.alpha,
        hitId: p.hitId
      };
    case "line":
      return {
        part: "line",
        x: p.x,
        y: p.y,
        x2: p.x2,
        y2: p.y2,
        strokeColor: colorToHex(p.stroke.color),
        strokeWidth: p.stroke.width,
        strokeAlpha: p.stroke.alpha
      };
    case "label":
      return {
        part: "label",
        x: p.x,
        y: p.y,
        text: p.text,
        anchor: p.anchor,
        fontSize: p.fontSize,
        fontWeight: typeof p.fontWeight === "number" ? p.fontWeight : void 0,
        fontStyle: p.fontStyle,
        labelFill: colorToHex(p.fill),
        lineHeight: p.lineHeight,
        align: p.align,
        maxWidth: p.maxWidth,
        maxLines: p.maxLines,
        overflow: p.overflow
      };
    case "icon":
      return {
        part: "icon",
        x: p.x,
        y: p.y,
        size: p.size,
        iconKind: p.icon.kind === "svg-url" ? "svg-url" : "glyph",
        iconChar: p.icon.kind === "glyph" ? p.icon.char : void 0,
        iconUrl: p.icon.kind === "svg-url" ? p.icon.url : void 0,
        iconColor: colorToHex(p.icon.color),
        iconBackgroundFill: colorToHex(p.background?.fill),
        hitId: p.hitId
      };
  }
}
function buildPart(r) {
  const x = r.x ?? 0;
  const y = r.y ?? 0;
  const fill = hexToColor(r.fill);
  const stroke = strokeOf(r.strokeColor, r.strokeWidth, r.strokeAlpha);
  switch (r.part) {
    case "rect":
      return {
        part: "rect",
        x,
        y,
        width: r.width ?? 40,
        height: r.height ?? 20,
        ...r.cornerRadius != null ? { cornerRadius: r.cornerRadius } : {},
        ...fill !== void 0 ? { fill } : {},
        ...r.fillAlpha != null ? { fillAlpha: r.fillAlpha } : {},
        ...stroke ? { stroke } : {},
        ...r.hitId ? { hitId: r.hitId } : {}
      };
    case "circle":
      return {
        part: "circle",
        x,
        y,
        radius: r.radius ?? 8,
        ...fill !== void 0 ? { fill } : {},
        ...r.fillAlpha != null ? { fillAlpha: r.fillAlpha } : {},
        ...stroke ? { stroke } : {},
        ...r.hitId ? { hitId: r.hitId } : {}
      };
    case "line":
      return {
        part: "line",
        x,
        y,
        x2: r.x2 ?? x,
        y2: r.y2 ?? y,
        stroke: stroke ?? { color: 0 }
      };
    case "icon":
      return {
        part: "icon",
        x,
        y,
        size: r.size ?? 16,
        icon: r.iconKind === "svg-url" ? {
          kind: "svg-url",
          url: r.iconUrl ?? "",
          ...hexToColor(r.iconColor) !== void 0 ? { color: hexToColor(r.iconColor) } : {}
        } : {
          kind: "glyph",
          char: r.iconChar ?? "",
          ...hexToColor(r.iconColor) !== void 0 ? { color: hexToColor(r.iconColor) } : {}
        },
        ...hexToColor(r.iconBackgroundFill) !== void 0 ? { background: { fill: hexToColor(r.iconBackgroundFill) } } : {},
        ...r.hitId ? { hitId: r.hitId } : {}
      };
    case "label":
    default:
      return {
        part: "label",
        x,
        y,
        text: r.text ?? "",
        ...r.anchor ? { anchor: r.anchor } : {},
        ...r.fontSize != null ? { fontSize: r.fontSize } : {},
        ...r.fontWeight != null ? { fontWeight: r.fontWeight } : {},
        ...r.fontStyle ? { fontStyle: r.fontStyle } : {},
        ...hexToColor(r.labelFill) !== void 0 ? { fill: hexToColor(r.labelFill) } : {},
        ...r.lineHeight != null ? { lineHeight: r.lineHeight } : {},
        ...r.align ? { align: r.align } : {},
        ...r.maxWidth != null ? { maxWidth: r.maxWidth } : {},
        ...r.maxLines != null ? { maxLines: r.maxLines } : {},
        ...r.overflow ? { overflow: r.overflow } : {}
      };
  }
}
function compositeToForm(option) {
  if (!option) return { composite: { rootKind: "none" }, parts: [] };
  return {
    composite: {
      width: option.width,
      height: option.height,
      cornerRadius: option.cornerRadius,
      fill: colorToHex(option.fill),
      fillAlpha: option.fillAlpha,
      strokeColor: colorToHex(option.stroke?.color),
      strokeWidth: option.stroke?.width,
      strokeAlpha: option.stroke?.alpha,
      clip: option.clip,
      ...rootToForm(option.root)
    },
    parts: (option.parts ?? []).map(partToRow)
  };
}
function formToComposite(state) {
  const f = state.composite ?? {};
  const out = {
    kind: "composite",
    width: f.width ?? 160,
    height: f.height ?? 96,
    parts: (state.parts ?? []).map(buildPart)
  };
  if (f.cornerRadius != null) out.cornerRadius = f.cornerRadius;
  const fill = hexToColor(f.fill);
  if (fill !== void 0) out.fill = fill;
  if (f.fillAlpha != null) out.fillAlpha = f.fillAlpha;
  const stroke = strokeOf(f.strokeColor, f.strokeWidth, f.strokeAlpha);
  if (stroke) out.stroke = stroke;
  if (f.clip != null) out.clip = f.clip;
  const root = buildRoot(f);
  if (root) out.root = root;
  return out;
}
function CompositeNodeStyleEditorPanel({
  defaults,
  fields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: defaults ?? compositeToForm() });
  const { control, getValues } = form;
  const { fields: partFields, append, remove } = useFieldArray({ control, name: "parts" });
  const scalarValues = useWatch({ control, name: "composite" }) ?? {};
  const partsValues = useWatch({ control, name: "parts" });
  const c = control;
  const override = typeof fields === "function" ? fields(scalarValues) : fields;
  const partsBlock = /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-2", children: [
    /* @__PURE__ */ jsx("span", { className: "text-[13px] font-semibold", children: "Parts" }),
    partFields.map((f, i) => /* @__PURE__ */ jsxs(
      "div",
      {
        className: "flex gap-2 items-start",
        style: {
          paddingTop: i ? 8 : 0,
          borderTop: i ? "1px solid var(--border)" : void 0
        },
        children: [
          /* @__PURE__ */ jsx("div", { className: "flex-1", children: /* @__PURE__ */ jsx(
            FormField.ObjectField,
            {
              control: c,
              columns: 1,
              labelPosition: "top",
              name: `parts.${i}`,
              fields: partRowFields(partsValues?.[i]?.part)
            }
          ) }),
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
        onClick: () => append({ part: "label", x: 12, y: 12, text: "" }),
        children: "+ Add part"
      }
    ) })
  ] });
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-4 p-4", children: [
    override ? /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "composite", fields: override }),
      partsBlock
    ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx(
        FormField.ObjectField,
        {
          control: c,
          columns: 1,
          labelPosition: "top",
          name: "composite",
          fields: basicCompositeFields(scalarValues)
        }
      ),
      /* @__PURE__ */ jsx(AdvancedSection, { children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-4 pt-2", children: [
        /* @__PURE__ */ jsx(
          FormField.ObjectField,
          {
            control: c,
            columns: 1,
            labelPosition: "top",
            name: "composite",
            fields: advancedCompositeScalarFields(scalarValues)
          }
        ),
        partsBlock
      ] }) })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues()), children: submitLabel }) })
  ] }) });
}

// src/editor-panels/node-style/simple/fields.ts
var SHAPE_KIND_FIELD = {
  name: "shapeKind",
  type: "select",
  label: "Shape",
  options: [
    { value: "circle", label: "Circle" },
    { value: "rect", label: "Rectangle" },
    { value: "regular-polygon", label: "Regular polygon" },
    { value: "star", label: "Star" }
  ]
};
var SIZE_FIELD = {
  name: "size",
  type: "number",
  label: "Size",
  min: 0,
  max: 200,
  step: 1,
  description: "Unified radius / half-extent. Overrides the shape's native size axis."
};
var GEOMETRY_BY_KIND = {
  circle: [{ name: "radius", type: "number", label: "Radius", min: 0, max: 200, step: 1 }],
  rect: [
    { name: "width", type: "number", label: "Width", min: 0, max: 400, step: 1 },
    { name: "height", type: "number", label: "Height", min: 0, max: 400, step: 1 },
    { name: "cornerRadius", type: "number", label: "Corner radius", min: 0, max: 200, step: 1 }
  ],
  "regular-polygon": [
    { name: "sides", type: "number", label: "Sides", min: 3, max: 20, step: 1 },
    { name: "radius", type: "number", label: "Radius", min: 0, max: 200, step: 1 }
  ],
  star: [
    { name: "points", type: "number", label: "Points", min: 3, max: 20, step: 1 },
    { name: "innerRadius", type: "number", label: "Inner radius", min: 0, max: 200, step: 1 },
    { name: "outerRadius", type: "number", label: "Outer radius", min: 0, max: 200, step: 1 }
  ]
};
function geometryFields(kind) {
  const geometry = kind ? GEOMETRY_BY_KIND[kind] ?? [] : [];
  return [SHAPE_KIND_FIELD, ...geometry, SIZE_FIELD];
}
var BG_FILL_FIELD = {
  name: "bgFill",
  type: "color",
  label: "Fill color",
  presetColors: [...COLOR_PRESETS],
  description: "Solid color. Use the engine API directly for stacked / image / glyph fills."
};
var BG_ALPHA_FIELD = { name: "bgAlpha", type: "number", label: "Fill alpha", min: 0, max: 1, step: 0.01 };
var BACKGROUND_FIELDS = [BG_FILL_FIELD, BG_ALPHA_FIELD];
var STROKE_FIELDS = [
  { name: "bgStrokeColor", type: "color", label: "Stroke color", presetColors: [...COLOR_PRESETS] },
  { name: "bgStrokeAlpha", type: "number", label: "Stroke alpha", min: 0, max: 1, step: 0.01 },
  { name: "bgStrokeWidth", type: "number", label: "Stroke width", min: 0, max: 50, step: 0.5 },
  {
    name: "bgStrokeAlignment",
    type: "select",
    label: "Stroke alignment",
    options: [
      { value: "inside", label: "Inside" },
      { value: "center", label: "Center" },
      { value: "outside", label: "Outside" }
    ]
  },
  {
    name: "bgStrokeDashLength",
    type: "number",
    label: "Dash length",
    min: 0,
    max: 50,
    step: 1,
    description: "Leave dash + gap at 0 for a solid stroke."
  },
  { name: "bgStrokeDashGap", type: "number", label: "Dash gap", min: 0, max: 50, step: 1 },
  {
    name: "bgStrokeCap",
    type: "select",
    label: "Cap",
    options: [
      { value: "butt", label: "Butt" },
      { value: "round", label: "Round" },
      { value: "square", label: "Square" }
    ]
  },
  {
    name: "bgStrokeJoin",
    type: "select",
    label: "Join",
    options: [
      { value: "miter", label: "Miter" },
      { value: "round", label: "Round" },
      { value: "bevel", label: "Bevel" }
    ]
  }
];
var LABEL_FIELDS = [
  { name: "labelText", type: "text", label: "Text", placeholder: "(uses node id / data field)" },
  { name: "labelColor", type: "color", label: "Color", presetColors: [...COLOR_PRESETS] },
  { name: "labelFontSize", type: "number", label: "Font size", min: 1, max: 120, step: 1 },
  { name: "labelFontWeight", type: "number", label: "Font weight", min: 100, max: 900, step: 100 },
  {
    name: "labelPlacement",
    type: "select",
    label: "Placement",
    description: "inside-* placements clip / truncate to fit the shape.",
    options: [
      { value: "center", label: "Center (anchor)" },
      { value: "top", label: "Top" },
      { value: "bottom", label: "Bottom" },
      { value: "left", label: "Left" },
      { value: "right", label: "Right" },
      { value: "top-left", label: "Top-left" },
      { value: "top-right", label: "Top-right" },
      { value: "bottom-left", label: "Bottom-left" },
      { value: "bottom-right", label: "Bottom-right" },
      { value: "inside-center", label: "Inside center (contained)" },
      { value: "inside-top", label: "Inside top" },
      { value: "inside-bottom", label: "Inside bottom" },
      { value: "inside-left", label: "Inside left" },
      { value: "inside-right", label: "Inside right" }
    ]
  },
  { name: "labelOffsetX", type: "number", label: "Offset X", min: -200, max: 200, step: 1 },
  { name: "labelOffsetY", type: "number", label: "Offset Y", min: -200, max: 200, step: 1 }
];
var withGroup2 = (group) => (f) => ({ ...f, group });
function basicNodeStyleFields(_values = {}) {
  return [SHAPE_KIND_FIELD, BG_FILL_FIELD, SIZE_FIELD];
}
function advancedNodeStyleFields(values = {}) {
  const geometry = values.shapeKind ? GEOMETRY_BY_KIND[values.shapeKind] ?? [] : [];
  return [
    ...geometry.map(withGroup2("Geometry")),
    ...[BG_ALPHA_FIELD].map(withGroup2("Background")),
    ...STROKE_FIELDS.map(withGroup2("Stroke")),
    ...LABEL_FIELDS.map(withGroup2("Label"))
  ];
}
function nodeStyleFields(values = {}) {
  return [
    ...geometryFields(values.shapeKind).map(withGroup2("Geometry")),
    ...BACKGROUND_FIELDS.map(withGroup2("Background")),
    ...STROKE_FIELDS.map(withGroup2("Stroke")),
    ...LABEL_FIELDS.map(withGroup2("Label"))
  ];
}
function SimpleNodeStyleEditorPanel({
  defaults = {},
  fields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { style: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "style" }) ?? {};
  const c = control;
  const override = typeof fields === "function" ? fields(values) : fields;
  return (
    // `@invana/forms` leaf fields read `useFormContext()`, so the whole form
    // must be on context — not just control.
    /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
      override ? /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "style", fields: override }) : /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx(
          FormField.ObjectField,
          {
            control: c,
            columns: 1,
            labelPosition: "top",
            name: "style",
            fields: basicNodeStyleFields(values)
          }
        ),
        /* @__PURE__ */ jsx(AdvancedSection, { children: /* @__PURE__ */ jsx(
          FormField.ObjectField,
          {
            control: c,
            columns: 1,
            labelPosition: "top",
            name: "style",
            fields: advancedNodeStyleFields(values)
          }
        ) })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("style")), children: submitLabel }) })
    ] }) })
  );
}

// src/editor-panels/node-style/simple/mapping.ts
function defaultShapeFor(kind) {
  switch (kind) {
    case "rect":
      return { kind: "rect", width: 24, height: 24 };
    case "regular-polygon":
      return { kind: "regular-polygon", sides: 6, radius: 12 };
    case "star":
      return { kind: "star", points: 5, innerRadius: 6, outerRadius: 12 };
    case "circle":
    default:
      return { kind: "circle", radius: 12 };
  }
}
function colorToHex2(v) {
  return typeof v === "number" ? numberToHex(v) : void 0;
}
function hexToColor2(s) {
  return s && s.length > 0 ? hexToNumber(s) : void 0;
}
function styleToForm(style) {
  const s = style.shape;
  const dash = style.bgStrokeDashArray;
  return {
    shapeKind: s?.kind,
    radius: s && "radius" in s ? s.radius : void 0,
    // circle, regular-polygon
    width: s && "width" in s ? s.width : void 0,
    height: s && "height" in s ? s.height : void 0,
    cornerRadius: s && "cornerRadius" in s ? s.cornerRadius : void 0,
    sides: s && "sides" in s ? s.sides : void 0,
    points: s && "points" in s ? s.points : void 0,
    innerRadius: s && "innerRadius" in s ? s.innerRadius : void 0,
    outerRadius: s && "outerRadius" in s ? s.outerRadius : void 0,
    size: style.size,
    bgFill: colorToHex2(style.bgFill),
    bgAlpha: style.bgAlpha,
    bgStrokeColor: colorToHex2(style.bgStrokeColor),
    bgStrokeAlpha: style.bgStrokeAlpha,
    bgStrokeWidth: style.bgStrokeWidth,
    bgStrokeAlignment: style.bgStrokeAlignment,
    bgStrokeDashLength: dash?.[0],
    bgStrokeDashGap: dash?.[1],
    bgStrokeCap: style.bgStrokeCap,
    bgStrokeJoin: style.bgStrokeJoin,
    labelText: style.labelText,
    labelColor: colorToHex2(style.labelColor),
    labelFontSize: style.labelFontSize,
    labelFontWeight: typeof style.labelFontWeight === "number" ? style.labelFontWeight : void 0,
    labelPlacement: style.labelPlacement,
    labelOffsetX: style.labelOffsetX,
    labelOffsetY: style.labelOffsetY
  };
}
function buildShape(f) {
  switch (f.shapeKind) {
    case "rect":
      return {
        kind: "rect",
        width: f.width ?? 24,
        height: f.height ?? 24,
        ...f.cornerRadius != null ? { cornerRadius: f.cornerRadius } : {}
      };
    case "regular-polygon":
      return { kind: "regular-polygon", sides: f.sides ?? 6, radius: f.radius ?? 12 };
    case "star":
      return {
        kind: "star",
        points: f.points ?? 5,
        innerRadius: f.innerRadius ?? 6,
        outerRadius: f.outerRadius ?? 12
      };
    case "circle":
      return { kind: "circle", radius: f.radius ?? 12 };
    default:
      return void 0;
  }
}
function formToStyle(f) {
  const out = {};
  if (f.size !== void 0) out.size = f.size;
  const bgFill = hexToColor2(f.bgFill);
  if (bgFill !== void 0) out.bgFill = bgFill;
  if (f.bgAlpha !== void 0) out.bgAlpha = f.bgAlpha;
  const bgStrokeColor = hexToColor2(f.bgStrokeColor);
  if (bgStrokeColor !== void 0) out.bgStrokeColor = bgStrokeColor;
  if (f.bgStrokeAlpha !== void 0) out.bgStrokeAlpha = f.bgStrokeAlpha;
  if (f.bgStrokeWidth !== void 0) out.bgStrokeWidth = f.bgStrokeWidth;
  if (f.bgStrokeAlignment !== void 0) out.bgStrokeAlignment = f.bgStrokeAlignment;
  if (f.bgStrokeCap !== void 0) out.bgStrokeCap = f.bgStrokeCap;
  if (f.bgStrokeJoin !== void 0) out.bgStrokeJoin = f.bgStrokeJoin;
  if (f.labelText !== void 0) out.labelText = f.labelText;
  const labelColor = hexToColor2(f.labelColor);
  if (labelColor !== void 0) out.labelColor = labelColor;
  if (f.labelFontSize !== void 0) out.labelFontSize = f.labelFontSize;
  if (f.labelFontWeight !== void 0) out.labelFontWeight = f.labelFontWeight;
  if (f.labelPlacement !== void 0) out.labelPlacement = f.labelPlacement;
  if (f.labelOffsetX !== void 0) out.labelOffsetX = f.labelOffsetX;
  if (f.labelOffsetY !== void 0) out.labelOffsetY = f.labelOffsetY;
  if (f.shapeKind) out.shape = buildShape(f);
  if (f.bgStrokeDashLength != null || f.bgStrokeDashGap != null) {
    out.bgStrokeDashArray = [f.bgStrokeDashLength ?? 0, f.bgStrokeDashGap ?? 0];
  }
  return out;
}
function NodeStyleEditorPanel(props) {
  return props.kind === "composite" ? /* @__PURE__ */ jsx(CompositeNodeStyleEditorPanel, { ...props }) : /* @__PURE__ */ jsx(SimpleNodeStyleEditorPanel, { ...props });
}

// src/editor-panels/node-style-overview/fields.ts
var nodeStyleOverviewFields = [
  {
    name: "color",
    type: "color",
    label: "Node color",
    presetColors: [...COLOR_PRESETS],
    description: "Fill for simple shapes; body + accent parts for composite cards."
  }
];
function NodeStyleOverviewEditorPanel({
  defaults = {},
  fields = nodeStyleOverviewFields,
  onSubmit,
  onChange,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { overview: defaults } });
  const { control, getValues, watch } = form;
  useEffect(() => {
    if (!onChange) return;
    const sub = watch((values) => onChange(values.overview ?? {}));
    return () => sub.unsubscribe();
  }, [watch, onChange]);
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "overview", fields }),
    onSubmit && /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("overview")), children: submitLabel }) })
  ] }) });
}

// src/editor-panels/node-style-overview/mapping.ts
function colorToForm(color) {
  return typeof color === "number" ? { color: numberToHex(color) } : {};
}
function formToColor(f) {
  return f.color && f.color.length > 0 ? hexToNumber(f.color) : void 0;
}
function recolorNodeStyle(style, color) {
  const shape = style.shape;
  if (shape && shape.kind === "composite") {
    const card = shape;
    const parts = card.parts.map(
      (p) => (p.part === "rect" || p.part === "circle") && p.fill !== void 0 ? { ...p, fill: color } : p
    );
    return { shape: { ...card, fill: color, parts } };
  }
  return { bgFill: color };
}

// src/editor-panels/hover-preview-card/fields.ts
var CARD_SCALAR_FIELDS = [
  { name: "titleField", type: "text", label: "Title field", description: "Dotted path, e.g. data.name" },
  { name: "subtitleField", type: "text", label: "Subtitle field", description: "e.g. data.description" },
  { name: "subtitleMaxLines", type: "number", label: "Subtitle max lines", min: 1, max: 5, step: 1 },
  { name: "imageField", type: "text", label: "Avatar field", description: "e.g. data.avatar (blank = no image)" },
  {
    name: "imageShape",
    type: "select",
    label: "Avatar shape",
    options: [
      { value: "rounded", label: "Rounded" },
      { value: "circle", label: "Circle" }
    ]
  }
];
var CARD_ROW_FIELDS = [
  { name: "label", type: "text", label: "Label" },
  { name: "field", type: "text", label: "Field" },
  {
    name: "format",
    type: "select",
    label: "Format",
    options: [
      { value: "text", label: "Text" },
      { value: "percent", label: "Percent" }
    ]
  }
];

// src/editor-panels/hover-preview-card/mapping.ts
function specToForm(spec = {}) {
  return {
    card: {
      imageField: spec.image?.field ?? "",
      imageShape: spec.image?.shape ?? "rounded",
      titleField: spec.title?.field ?? "",
      subtitleField: spec.subtitle?.field ?? "",
      subtitleMaxLines: spec.subtitle?.maxLines ?? 2
    },
    rows: (spec.rows ?? []).map((r) => ({
      label: r.label,
      field: r.field,
      format: r.format ?? "text"
    }))
  };
}
function formToSpec(values) {
  const { card, rows } = values;
  const spec = {};
  if (card.titleField.trim()) spec.title = { field: card.titleField.trim() };
  if (card.subtitleField.trim()) {
    spec.subtitle = { field: card.subtitleField.trim(), maxLines: card.subtitleMaxLines };
  }
  if (card.imageField.trim()) spec.image = { field: card.imageField.trim(), shape: card.imageShape };
  const outRows = rows.filter((r) => r.label.trim() && r.field.trim()).map(
    (r) => r.format === "text" ? { label: r.label.trim(), field: r.field.trim() } : { label: r.label.trim(), field: r.field.trim(), format: r.format }
  );
  if (outRows.length > 0) spec.rows = outRows;
  return spec;
}
function HoverPreviewCardEditorPanel({
  defaults,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: specToForm(defaults) });
  const { control, getValues } = form;
  const { fields, append, remove } = useFieldArray({ control, name: "rows" });
  const c = control;
  return (
    // `@invana/forms` leaf fields read `useFormContext()`, so the whole form
    // (not just control) must be on context.
    /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-4 p-4", children: [
      /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "card", fields: CARD_SCALAR_FIELDS }),
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-2", children: [
        /* @__PURE__ */ jsx("span", { className: "text-[13px] font-semibold", children: "Rows" }),
        fields.map((f, i) => /* @__PURE__ */ jsxs(
          "div",
          {
            className: "flex gap-2 items-start",
            style: {
              paddingTop: i ? 8 : 0,
              borderTop: i ? "1px solid var(--border)" : void 0
            },
            children: [
              /* @__PURE__ */ jsx("div", { className: "flex-1", children: /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: `rows.${i}`, fields: CARD_ROW_FIELDS }) }),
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
            onClick: () => append({ label: "", field: "", format: "text" }),
            children: "+ Add row"
          }
        ) })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(formToSpec(getValues())), children: submitLabel }) })
    ] }) })
  );
}

// src/editor-panels/schema/fields.ts
var SCHEMA_TYPES = ["string", "integer", "number", "boolean", "date"];
var SCHEMA_TYPE_OPTIONS = SCHEMA_TYPES.map((t) => ({ value: t, label: t }));
var SCHEMA_META_FIELDS = [
  { name: "label", type: "text", label: "Table name", placeholder: "e.g. Dim_Customer" },
  { name: "headerColor", type: "color", label: "Header colour", presetColors: [...COLOR_PRESETS] }
];
var SCHEMA_FIELD_ROW = [
  { name: "name", type: "text", label: "Field" },
  { name: "type", type: "select", label: "Type", options: SCHEMA_TYPE_OPTIONS }
];

// src/editor-panels/schema/mapping.ts
function schemaToForm(schema) {
  return {
    meta: {
      label: schema?.label ?? "",
      headerColor: typeof schema?.headerColor === "number" ? numberToHex(schema.headerColor) : void 0
    },
    // Copy each row so edits don't mutate the caller's array; spread preserves
    // any extra keys from custom row controls.
    fields: (schema?.fields ?? []).map((f) => ({ ...f }))
  };
}
function formToSchema(values) {
  const headerHex = values.meta.headerColor;
  return {
    label: (values.meta.label ?? "").trim(),
    ...headerHex && headerHex.length > 0 ? { headerColor: hexToNumber(headerHex) } : {},
    fields: (values.fields ?? []).map((f) => ({ ...f, name: (f.name ?? "").trim(), type: f.type || "string" })).filter((f) => f.name.length > 0)
  };
}
function SchemaEditorPanel({
  defaults,
  onSubmit,
  onChange,
  submitLabel = "Apply",
  metaFields = SCHEMA_META_FIELDS,
  fieldRowFields = SCHEMA_FIELD_ROW
}) {
  const form = useForm({ defaultValues: schemaToForm(defaults) });
  const { control, getValues, watch } = form;
  const { fields, append, remove, move } = useFieldArray({ control, name: "fields" });
  useEffect(() => {
    if (!onChange) return;
    const sub = watch((values) => onChange(formToSchema(values)));
    return () => sub.unsubscribe();
  }, [watch, onChange]);
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-4 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "meta", fields: metaFields }),
    /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-2", children: [
      /* @__PURE__ */ jsx("span", { className: "text-[13px] font-semibold", children: "Fields" }),
      fields.map((f, i) => /* @__PURE__ */ jsxs(
        "div",
        {
          className: "flex gap-2 items-start",
          style: {
            paddingTop: i ? 8 : 0,
            borderTop: i ? "1px solid var(--border)" : void 0
          },
          children: [
            /* @__PURE__ */ jsx("div", { className: "flex-1", children: /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 2, labelPosition: "top", name: `fields.${i}`, fields: fieldRowFields }) }),
            /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-0.5", children: [
              /* @__PURE__ */ jsx(Button, { type: "button", variant: "ghost", size: "sm", disabled: i === 0, onClick: () => move(i, i - 1), "aria-label": "Move up", children: "\u2191" }),
              /* @__PURE__ */ jsx(Button, { type: "button", variant: "ghost", size: "sm", disabled: i === fields.length - 1, onClick: () => move(i, i + 1), "aria-label": "Move down", children: "\u2193" }),
              /* @__PURE__ */ jsx(Button, { type: "button", variant: "ghost", size: "sm", onClick: () => remove(i), "aria-label": "Remove field", children: "\u2715" })
            ] })
          ]
        },
        f.id
      )),
      /* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsx(Button, { type: "button", variant: "outline", onClick: () => append({ name: "", type: "string" }), children: "+ Add field" }) })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(formToSchema(getValues())), children: submitLabel }) })
  ] }) });
}
function WheelZoomEditorPanel({
  defaults = {},
  fields = wheelZoomFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function BackgroundLayerEditorPanel({
  defaults = {},
  fields = backgroundLayerFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function GeometricLayoutEditorPanel({
  defaults = {},
  fields = geometricLayoutFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function DragPanEditorPanel({
  defaults = {},
  fields = dragPanFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function PinchZoomEditorPanel({
  defaults = {},
  fields = pinchZoomFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function KeyboardCameraEditorPanel({
  defaults = {},
  fields = keyboardCameraFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function KeyboardShortcutsEditorPanel({
  defaults = {},
  fields = keyboardShortcutsFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const [badLines, setBadLines] = useState([]);
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  const apply = () => {
    const current = getValues("options");
    const bad = invalidBindingLines(current.bindingsText ?? "");
    setBadLines(bad);
    if (bad.length === 0) onSubmit(current);
  };
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    badLines.length > 0 && /* @__PURE__ */ jsx(Alert, { variant: "destructive", children: /* @__PURE__ */ jsxs(AlertDescription, { children: [
      badLines.length === 1 ? "Line" : "Lines",
      " ",
      badLines.join(", "),
      ": expected `keys \u2192 command`, then optional JSON args."
    ] }) }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: apply, children: submitLabel }) })
  ] }) });
}
function DragShapeEditorPanel({
  defaults = {},
  fields = dragShapeFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function DevInfoLayerEditorPanel({
  defaults = {},
  fields = devInfoLayerFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function ClickSelectEditorPanel({
  defaults = {},
  fields = clickSelectFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function ClickInspectEditorPanel({
  defaults = {},
  fields = clickInspectFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function ClickViewEditorPanel({
  defaults = {},
  fields = clickViewFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function FocusEditorPanel({
  defaults = {},
  fields = focusFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function BrushSelectEditorPanel({
  defaults = {},
  fields = brushSelectFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function EntranceEditorPanel({
  defaults = {},
  fields = entranceFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function LassoSelectEditorPanel({
  defaults = {},
  fields = lassoSelectFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function HoverActivateEditorPanel({
  defaults = {},
  fields = hoverActivateFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function HoverElementPreviewEditorPanel({
  defaults = {},
  fields = hoverElementPreviewFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function DragNodeEditorPanel({
  defaults = {},
  fields = dragNodeFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function NodeResizeEditorPanel({
  defaults = {},
  fields = nodeResizeFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function CollapseExpandEditorPanel({
  defaults = {},
  fields = collapseExpandFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function CreateNodeEditorPanel({
  defaults = {},
  fields = createNodeFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function DrawEdgeEditorPanel({
  defaults = {},
  fields = drawEdgeFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function EraseEditorPanel({
  defaults = {},
  fields = eraseFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function ContextMenuEditorPanel({
  defaults = {},
  fields = contextMenuFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function ColorByEditorPanel({
  defaults = {},
  fields = colorByFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function ThemeEditorPanel({
  defaults = {},
  fields = themeFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function FisheyeEditorPanel({
  defaults = {},
  fields = fisheyeFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function NodeCentralityEditorPanel({
  defaults = {},
  fields = nodeCentralityFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function ContentLODEditorPanel({
  defaults = {},
  title,
  fields = contentLODFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    title ? /* @__PURE__ */ jsx("strong", { children: title }) : null,
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 2, labelPosition: "top", name: "options", fields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function EdgeLODEditorPanel({
  defaults = {},
  fields = edgeLODFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function ParallelEdgeEditorPanel({
  defaults = {},
  fields = parallelEdgeFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function TextResolutionLODEditorPanel({
  defaults = {},
  fields = textResolutionLodFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function NodeScaleLODEditorPanel({
  defaults = {},
  fields = nodeScaleLodFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function EdgeScaleLODEditorPanel({
  defaults = {},
  fields = edgeScaleLodFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function DrawGeoFeatureEditorPanel({
  defaults = {},
  fields = drawGeoFeatureFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function MeasureEditorPanel({
  defaults = {},
  fields = measureFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function AreaQueryEditorPanel({
  defaults = {},
  fields = areaQueryFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function TrackingEditorPanel({
  defaults = {},
  fields = trackingFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function GeoFeaturesLayerEditorPanel({
  defaults = {},
  fields = geoFeaturesLayerFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function TrailsLayerEditorPanel({
  defaults = {},
  fields = trailsLayerFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function LanesLayerEditorPanel({
  defaults = {},
  fields = lanesLayerFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function LabelCollisionEditorPanel({
  defaults = {},
  fields = labelCollisionFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function MiniMapLayerEditorPanel({
  defaults = {},
  fields = miniMapLayerFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function GraphLegendLayerEditorPanel({
  defaults = {},
  fields = graphLegendLayerFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function D3ForceLayoutEditorPanel({
  defaults = {},
  fields = d3ForceLayoutFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function ElkLayoutEditorPanel({
  defaults = {},
  fields = elkLayoutFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function D3HierarchyLayoutEditorPanel({
  defaults = {},
  fields = d3HierarchyLayoutFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function D3SankeyLayoutEditorPanel({
  defaults = {},
  fields = d3SankeyLayoutFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function DensityContourFillLayerEditorPanel({
  defaults = {},
  fields = densityContourFillLayerFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({
    defaultValues: { options: defaults }
  });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function DensityContourStrokeLayerEditorPanel({
  defaults = {},
  fields = densityContourStrokeLayerFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({
    defaultValues: { options: defaults }
  });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function BubbleSetsLayerEditorPanel({
  defaults = {},
  fields = bubbleSetsLayerFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
function MapLayerEditorPanel({
  defaults = {},
  fields = mapLayerFields,
  onSubmit,
  submitLabel = "Apply"
}) {
  const form = useForm({ defaultValues: { options: defaults } });
  const { control, getValues } = form;
  const values = useWatch({ control, name: "options" });
  const resolvedFields = typeof fields === "function" ? fields(values ?? {}) : fields;
  const c = control;
  return /* @__PURE__ */ jsx(FormProvider, { ...form, children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-3 p-4", children: [
    /* @__PURE__ */ jsx(FormField.ObjectField, { control: c, columns: 1, labelPosition: "top", name: "options", fields: resolvedFields }),
    /* @__PURE__ */ jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsx(Button, { onClick: () => onSubmit(getValues("options")), children: submitLabel }) })
  ] }) });
}
var selectSelection = (s) => s.interaction.selection;
function SelectionViewPanel({ canvas, className, ...rest }) {
  if (!canvas) {
    return /* @__PURE__ */ jsx(Card, { className: cn("flex h-full w-full items-center justify-center", className), children: /* @__PURE__ */ jsx("p", { className: "text-muted-foreground p-4 text-base", children: "Failed to load \u2014 no canvas." }) });
  }
  return /* @__PURE__ */ jsx(SelectionViewPanelContent, { canvas, className, ...rest });
}
function SelectionViewPanelContent({
  canvas,
  layerId = "graph",
  selectBehaviourId = "click-select",
  focusZoom = 2,
  className
}) {
  const layer = canvas.layers.get(layerId) ?? void 0;
  const store = layer?.store;
  const select = selectBehaviourId ? canvas.behaviours.get(selectBehaviourId) : void 0;
  const selection = useStore(canvas.store.view, selectSelection);
  const [dataRev, setDataRev] = useState(0);
  useEffect(() => {
    if (!store) return;
    let frame = 0;
    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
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
      if (frame) cancelAnimationFrame(frame);
      for (const off of unsubs) off();
    };
  }, [store]);
  const { nodes, edges, unresolved } = useMemo(() => {
    const out = { nodes: [], edges: [], unresolved: [] };
    if (!store) {
      out.unresolved = [...selection];
      return out;
    }
    for (const id of selection) {
      const node = store.getNode(id);
      if (node) {
        out.nodes.push(node);
        continue;
      }
      const edge = store.getEdge(id);
      if (edge) out.edges.push(edge);
      else out.unresolved.push(id);
    }
    return out;
  }, [selection, store, dataRev]);
  const total = selection.size;
  const focusNode = useCallback(
    (id) => layer?.focusNode(id, { zoom: focusZoom, includeHidden: true }),
    [layer, focusZoom]
  );
  const focusEdge = useCallback((id) => layer?.focusEdges([id], { includeHidden: true }), [layer]);
  const deselect = useCallback((id) => select?.deselect(id), [select]);
  const clearAll = useCallback(() => select?.clearSelection(), [select]);
  const hideSelected = useCallback(() => {
    if (!layer) return;
    for (const n of nodes) layer.hideNode(n.id);
    for (const e of edges) layer.hideEdge(e.id);
    select?.clearSelection();
  }, [layer, nodes, edges, select]);
  return /* @__PURE__ */ jsxs("div", { className: cn("flex h-full flex-col gap-2 overflow-hidden p-2 text-base", className), children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-2", children: [
      /* @__PURE__ */ jsxs("span", { className: "text-muted-foreground text-sm", children: [
        total,
        " selected \xB7 ",
        nodes.length,
        " node(s) \xB7 ",
        edges.length,
        " edge(s)"
      ] }),
      select && /* @__PURE__ */ jsxs("div", { className: "flex shrink-0 items-center gap-1", children: [
        /* @__PURE__ */ jsxs(
          Button,
          {
            variant: "ghost",
            size: "sm",
            disabled: total === 0,
            onClick: hideSelected,
            title: "Hide every selected element",
            className: "gap-1.5 [&_svg]:size-3.5",
            children: [
              /* @__PURE__ */ jsx(EyeOff, { className: "text-muted-foreground/70" }),
              "Hide"
            ]
          }
        ),
        /* @__PURE__ */ jsx(Button, { variant: "outline", size: "sm", disabled: total === 0, onClick: clearAll, children: "Clear" })
      ] })
    ] }),
    /* @__PURE__ */ jsx(Separator, {}),
    /* @__PURE__ */ jsx("div", { className: "min-h-0 flex-1 overflow-y-auto", children: total === 0 ? /* @__PURE__ */ jsx("p", { className: "text-muted-foreground px-1 text-sm", children: select ? "Nothing selected \u2014 click, brush, or lasso elements on the canvas." : "Nothing selected. No ClickSelectBehaviour is registered, so this list is read-only." }) : /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-2", children: [
      nodes.length > 0 && /* @__PURE__ */ jsxs("section", { className: "flex flex-col gap-0.5", children: [
        /* @__PURE__ */ jsxs("h3", { className: "text-muted-foreground px-2 text-sm font-medium", children: [
          "Nodes (",
          nodes.length,
          ")"
        ] }),
        nodes.map((n) => {
          const color = layer ? nodeSwatchColor(layer.resolveNodeStyle(n)) : void 0;
          return /* @__PURE__ */ jsxs("div", { className: "group flex items-center gap-2 px-1", children: [
            /* @__PURE__ */ jsxs(
              Button,
              {
                variant: "ghost",
                onClick: () => focusNode(n.id),
                title: `Focus node ${n.id}`,
                className: "h-auto min-w-0 flex-1 items-start justify-start gap-2 rounded-md px-2 py-1.5 text-left font-normal hover:ring-border [&_svg]:size-3",
                children: [
                  /* @__PURE__ */ jsx(
                    "span",
                    {
                      className: "border-muted-foreground/40 mt-0.5 block h-3 w-3 shrink-0 rounded-full border",
                      style: color ? { backgroundColor: color } : void 0
                    }
                  ),
                  /* @__PURE__ */ jsxs("span", { className: "min-w-0 flex-1", children: [
                    /* @__PURE__ */ jsx("span", { className: "block truncate font-medium", children: displayNameOf(n) }),
                    /* @__PURE__ */ jsxs("span", { className: "text-muted-foreground block truncate", children: [
                      /* @__PURE__ */ jsx("span", { className: "opacity-70", children: "id:" }),
                      " ",
                      n.id,
                      /* @__PURE__ */ jsx("span", { className: "opacity-50", children: " \xB7 " }),
                      /* @__PURE__ */ jsx("span", { className: "opacity-70", children: "label:" }),
                      " ",
                      labelOfNode(n)
                    ] })
                  ] })
                ]
              }
            ),
            select && /* @__PURE__ */ jsx(
              Button,
              {
                variant: "ghost",
                size: "icon",
                onClick: () => deselect(n.id),
                title: `Deselect node ${n.id}`,
                className: "h-6 w-6 shrink-0",
                children: /* @__PURE__ */ jsx(X, { className: "text-muted-foreground/70 h-3.5 w-3.5" })
              }
            )
          ] }, `n:${n.id}`);
        })
      ] }),
      edges.length > 0 && /* @__PURE__ */ jsxs("section", { className: "flex flex-col gap-0.5", children: [
        /* @__PURE__ */ jsxs("h3", { className: "text-muted-foreground px-2 text-sm font-medium", children: [
          "Edges (",
          edges.length,
          ")"
        ] }),
        edges.map((e) => /* @__PURE__ */ jsxs("div", { className: "group flex items-center gap-2 px-1", children: [
          /* @__PURE__ */ jsxs(
            Button,
            {
              variant: "ghost",
              onClick: () => focusEdge(e.id),
              title: `Focus edge ${e.id}`,
              className: "h-auto min-w-0 flex-1 items-start justify-start gap-2 rounded-md px-2 py-1.5 text-left font-normal hover:ring-border [&_svg]:size-3",
              children: [
                /* @__PURE__ */ jsx(ArrowRight, { className: "text-muted-foreground/70 mt-0.5 shrink-0" }),
                /* @__PURE__ */ jsxs("span", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ jsxs("span", { className: "block truncate font-medium", children: [
                    displayNameOf(e),
                    /* @__PURE__ */ jsxs("span", { className: "text-muted-foreground/60 ml-1 font-normal", children: [
                      e.source,
                      " \u2192 ",
                      e.target
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxs("span", { className: "text-muted-foreground block truncate", children: [
                    /* @__PURE__ */ jsx("span", { className: "opacity-70", children: "id:" }),
                    " ",
                    e.id,
                    /* @__PURE__ */ jsx("span", { className: "opacity-50", children: " \xB7 " }),
                    /* @__PURE__ */ jsx("span", { className: "opacity-70", children: "label:" }),
                    " ",
                    labelOfEdge(e)
                  ] })
                ] })
              ]
            }
          ),
          select && /* @__PURE__ */ jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              onClick: () => deselect(e.id),
              title: `Deselect edge ${e.id}`,
              className: "h-6 w-6 shrink-0",
              children: /* @__PURE__ */ jsx(X, { className: "text-muted-foreground/70 h-3.5 w-3.5" })
            }
          )
        ] }, `e:${e.id}`))
      ] }),
      unresolved.length > 0 && /* @__PURE__ */ jsxs("section", { className: "flex flex-col gap-0.5", children: [
        /* @__PURE__ */ jsxs("h3", { className: "text-muted-foreground px-2 text-sm font-medium", children: [
          "Not in this layer (",
          unresolved.length,
          ")"
        ] }),
        unresolved.map((id) => /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 px-3 py-1.5", children: [
          /* @__PURE__ */ jsx(HelpCircle, { className: "text-muted-foreground/70 h-3 w-3 shrink-0" }),
          /* @__PURE__ */ jsx("span", { className: "text-muted-foreground min-w-0 flex-1 truncate", children: id }),
          select && /* @__PURE__ */ jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              onClick: () => deselect(id),
              title: `Deselect ${id}`,
              className: "h-6 w-6 shrink-0",
              children: /* @__PURE__ */ jsx(X, { className: "text-muted-foreground/70 h-3.5 w-3.5" })
            }
          )
        ] }, `u:${id}`))
      ] })
    ] }) })
  ] });
}

// src/apps/designer/presets.ts
var TEMPLATE_PANEL = {
  id: "template",
  component: "template",
  title: "Template",
  icon: "palette",
  width: 340
};
var TEMPLATE_LIST = { component: "template-list", title: "Templates", defaultSize: 18, width: 240 };
var DESIGNER_APP = {
  layout: "framed",
  defaultPanel: "template",
  left: TEMPLATE_LIST,
  panels: [TEMPLATE_PANEL]
};
var DESIGNER_FLOATING = {
  layout: "floating",
  defaultPanel: "template",
  left: TEMPLATE_LIST,
  panels: [TEMPLATE_PANEL],
  regions: {
    "top-left": { surface: "hairline", items: ["zoom-field", "fit", "lock"] }
  }
};
function DesignerApp({ data, config, layout = "framed", overrides, title = "Designer", onSave, onReady, height }) {
  const [type, setType] = useState(void 0);
  const framed = layout === "framed";
  const app = useMemo(() => {
    const base = framed ? DESIGNER_APP : DESIGNER_FLOATING;
    return {
      ...base,
      left: base.left ? { ...base.left, options: { type, onPick: setType } } : base.left,
      panels: (base.panels ?? []).map(
        (p) => p.id === "template" ? { ...p, options: { ...type ? { type } : {}, ...onSave ? { onSave } : {} } } : p
      )
    };
  }, [framed, type, onSave]);
  return /* @__PURE__ */ jsx(
    GraphCanvasApp,
    {
      data,
      ...config ? { config } : {},
      app,
      ...overrides ? { overrides } : {},
      ...height !== void 0 ? { height } : {},
      ...onReady ? { onReady } : {},
      ...framed ? {
        header: { title, center: /* @__PURE__ */ jsx(GraphControlsToolbar, { sections: { layout: false } }) },
        footer: { left: /* @__PURE__ */ jsx(GraphStatusBar, {}), right: /* @__PURE__ */ jsx(CanvasMessageBar, {}) }
      } : { showHeader: false }
    }
  );
}

// src/apps/lanemap/presets.ts
var LANE_MAP_LAYER = "graph";
var LANE_MAP_LAYOUT = "elk";
var LANE_CARD = "lane-card";
var CARD_W = 210;
var CARD_H = 44;
var HUE = { bind: "data.hue", map: { accent: "accent" }, categorical: true };
var LANE_CARD_STRUCTURE = {
  name: LANE_CARD,
  kind: "freeform",
  width: CARD_W,
  height: CARD_H,
  cornerRadius: 8,
  bgRole: "surface",
  strokeLookup: HUE,
  elements: [
    { id: "wash", type: "rect", x: 0, y: 0, width: CARD_W, height: CARD_H, cornerRadius: 8, fillLookup: HUE, fillAlpha: 0.1 },
    { id: "title", type: "text", x: 12, y: -2, bind: "data.title", fontSize: 12, fontWeight: 600, colorRole: "foreground", maxWidth: CARD_W - 24, maxLines: 1 },
    { id: "subtitle", type: "text", x: 12, y: 13, bind: "data.subtitle", requires: "data.subtitle", fontSize: 11, colorRole: "muted", maxWidth: CARD_W - 24, maxLines: 1 }
  ]
};
var LANE_MAP_NODE_TYPES = {
  [LANE_CARD]: { structure: LANE_CARD, styling: "", bindings: {} }
};
var LANE_MAP_EDGE_STYLE = {
  arrowTargetShape: "triangle",
  arrowTargetSize: 7,
  shape: { pathType: "bezier" }
};
function laneMapConfig(lanes) {
  return {
    activeLayout: LANE_MAP_LAYOUT,
    fitOnLoad: false,
    layers: {
      background: { type: "pattern", patternType: "dots", alpha: 0.4 }
    },
    layouts: {
      [LANE_MAP_LAYOUT]: {
        algorithm: "layered",
        direction: "RIGHT",
        nodeSpacing: 24,
        layerSpacing: 90,
        // An empty lane's column is held open one card wide.
        defaultNodeSize: { width: CARD_W, height: CARD_H },
        partition: { bind: "data.lane", map: Object.fromEntries(lanes.map((l, i) => [l.key, i])) }
      }
    },
    behaviours: {
      pan: { enabled: true },
      wheel: { enabled: true },
      "click-select": { enabled: true },
      focus: { enabled: true },
      "label-resolution": { enabled: true }
    }
  };
}
var FIT = { padding: 48, maxZoom: 1 };
var hex = (n) => `#${n.toString(16).padStart(6, "0")}`;
function closure(id, edges) {
  const out = /* @__PURE__ */ new Map();
  const into = /* @__PURE__ */ new Map();
  for (const e of edges) {
    (out.get(e.source) ?? out.set(e.source, []).get(e.source)).push(e.target);
    (into.get(e.target) ?? into.set(e.target, []).get(e.target)).push(e.source);
  }
  const seen = /* @__PURE__ */ new Set([id]);
  for (const step of [out, into]) {
    const queue = [id];
    while (queue.length > 0) {
      for (const next of step.get(queue.pop()) ?? []) {
        if (seen.has(next)) continue;
        seen.add(next);
        queue.push(next);
      }
    }
  }
  return [...seen];
}
function LaneMapApp({
  lanes,
  nodes,
  edges,
  edgeTypes,
  legend,
  laneColor,
  selectedId = null,
  onSelect,
  pathOf,
  emptyHint = "Nothing to draw yet.",
  theme = true,
  height,
  onReady: onReadyProp,
  children
}) {
  const [canvas, setCanvas] = useState(null);
  const lanesKey = JSON.stringify(lanes);
  const config = useMemo(() => laneMapConfig(lanes), [lanesKey]);
  const data = useMemo(
    () => ({
      nodes: nodes.map((n) => ({
        id: n.id,
        type: LANE_CARD,
        data: { lane: n.lane, title: n.title, hue: n.hue ?? 1, ...n.subtitle ? { subtitle: n.subtitle } : {} }
      })),
      edges: edges.map((e) => ({ id: e.id, source: e.source, target: e.target, type: e.type }))
    }),
    [nodes, edges]
  );
  const [mountEdgeTypes] = useState(edgeTypes);
  const applied = useRef(edgeTypes);
  useEffect(() => {
    if (!canvas || edgeTypes === applied.current) return;
    applied.current = edgeTypes;
    canvas.update({ layers: { [LANE_MAP_LAYER]: { edgeTypes } } });
  }, [canvas, edgeTypes]);
  useEffect(() => {
    if (!canvas) return;
    return canvas.events.on("layout:run:end", ({ reason }) => {
      if (reason === "settled") requestAnimationFrame(() => canvas.fitView(FIT.padding, { maxZoom: FIT.maxZoom }));
    });
  }, [canvas]);
  const selectRef = useRef(onSelect);
  selectRef.current = onSelect;
  const selectedRef = useRef(selectedId);
  selectedRef.current = selectedId;
  useEffect(() => {
    const select = canvas?.behaviours.get("click-select");
    if (!select) return;
    return select.events.on("selection:change", (snapshot) => {
      const next = snapshot.shapeIds.length === 1 ? snapshot.shapeIds[0] : null;
      if (next !== selectedRef.current) selectRef.current?.(next);
    });
  }, [canvas]);
  const pathRef = useRef(pathOf);
  pathRef.current = pathOf;
  useEffect(() => {
    if (!canvas) return;
    const select = canvas.behaviours.get("click-select");
    if (!selectedId || !canvas.layers.get(LANE_MAP_LAYER)) {
      select?.clearSelection();
      canvas.store.actions.focus.clear();
      return;
    }
    select?.select(selectedId, "shape");
    canvas.store.actions.focus.set(pathRef.current?.(selectedId) ?? closure(selectedId, edges), true);
  }, [canvas, selectedId, edges]);
  const onReady = useCallback(
    (c) => {
      setCanvas(c);
      onReadyProp?.(c);
    },
    [onReadyProp]
  );
  if (nodes.length === 0) {
    return /* @__PURE__ */ jsx("div", { className: "flex h-full w-full items-center justify-center p-6 text-center text-muted-foreground", children: emptyHint });
  }
  return /* @__PURE__ */ jsx("div", { className: height === void 0 ? "relative h-full w-full" : "relative w-full", children: /* @__PURE__ */ jsxs(
    GraphCanvasApp,
    {
      data,
      config,
      onReady,
      bundle: false,
      showHeader: false,
      showFooter: false,
      ...height !== void 0 ? { height } : {},
      children: [
        /* @__PURE__ */ jsx(BackgroundLayer, { id: "background" }),
        /* @__PURE__ */ jsx(LanesLayer, { graphLayerId: LANE_MAP_LAYER, laneBy: "data.lane", lanes, ...laneColor !== void 0 ? { color: laneColor } : {} }),
        /* @__PURE__ */ jsx(
          GraphLayer,
          {
            id: LANE_MAP_LAYER,
            data,
            edge: { style: LANE_MAP_EDGE_STYLE },
            nodeStructureTemplates: { [LANE_CARD]: LANE_CARD_STRUCTURE },
            nodeTypes: LANE_MAP_NODE_TYPES,
            edgeTypes: mountEdgeTypes
          }
        ),
        theme !== false ? /* @__PURE__ */ jsx(ThemeBehaviour, { id: "theme" }) : null,
        theme === "tokens" ? /* @__PURE__ */ jsx(CanvasThemeSync, { source: "tokens" }) : theme ? /* @__PURE__ */ jsx(CanvasThemeSync, { source: "library" }) : null,
        /* @__PURE__ */ jsx(DragPanBehaviour, { id: "pan" }),
        /* @__PURE__ */ jsx(WheelZoomBehaviour, { id: "wheel" }),
        /* @__PURE__ */ jsx(ClickSelectBehaviour, { id: "click-select", targetLayerId: LANE_MAP_LAYER }),
        /* @__PURE__ */ jsx(FocusBehaviour, { id: "focus", targetLayerId: LANE_MAP_LAYER, focusState: "on-path" }),
        /* @__PURE__ */ jsx(ElkLayout, { id: LANE_MAP_LAYOUT, targetLayerId: LANE_MAP_LAYER, fitPadding: null }),
        /* @__PURE__ */ jsx(TextResolutionLODBehaviour, { id: "label-resolution", targetLayerId: LANE_MAP_LAYER }),
        legend && legend.length > 0 ? /* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute bottom-2 left-2 rounded-sm border border-border bg-card/90 px-2 py-1.5 backdrop-blur", children: /* @__PURE__ */ jsx(Legend, { className: "text-muted-foreground", children: legend.map((key) => {
          const style = edgeTypes[key.type];
          const dashed2 = !!style?.strokeDashArray && style.strokeDashArray.some((v) => v > 0);
          return /* @__PURE__ */ jsx(
            LegendItem,
            {
              kind: dashed2 ? "dashed" : "line",
              color: typeof style?.strokeColor === "number" ? hex(style.strokeColor) : "var(--muted-foreground)",
              label: key.label
            },
            key.type
          );
        }) }) }) : null,
        children
      ]
    }
  ) });
}
function GraphNodeContextMenu({
  items,
  id = "node-context-menu",
  ...common
}) {
  const build = useCallback(
    (event, base) => items({ ...base, id: event.id, data: event.data }),
    [items]
  );
  return /* @__PURE__ */ jsx(GraphContextMenuRoot, { target: "node", id, build, ...common });
}
function GraphEdgeContextMenu({
  items,
  id = "edge-context-menu",
  ...common
}) {
  const build = useCallback(
    (event, base) => items({ ...base, id: event.id, data: event.data }),
    [items]
  );
  return /* @__PURE__ */ jsx(GraphContextMenuRoot, { target: "edge", id, build, ...common });
}
function GraphContextMenu({
  nodes = true,
  edges = true,
  selectBehaviourId = "click-select",
  focusZoom = 2,
  nodeItems,
  edgeItems,
  layerId = "graph",
  ...common
}) {
  const buildNode = useCallback(
    (ctx) => {
      const layer = ctx.canvas.layers.get(layerId);
      const select = selectBehaviourId != null ? ctx.canvas.behaviours.get(selectBehaviourId) : void 0;
      const hidden = layer?.isNodeHidden(ctx.id) ?? false;
      const defaults = [
        {
          id: "focus",
          label: "Focus",
          icon: Crosshair,
          onClick: () => layer?.focusNode(ctx.id, { zoom: focusZoom })
        },
        ...select ? [
          {
            id: "select",
            label: "Select",
            icon: MousePointer2,
            onClick: () => select.select(ctx.id, "shape")
          }
        ] : [],
        hidden ? { id: "toggle-hidden", label: "Show", icon: Eye, onClick: () => layer?.showNode(ctx.id) } : { id: "toggle-hidden", label: "Hide", icon: EyeOff, onClick: () => layer?.hideNode(ctx.id) }
      ];
      return nodeItems ? nodeItems(ctx, defaults) : defaults;
    },
    [layerId, selectBehaviourId, focusZoom, nodeItems]
  );
  const buildEdge = useCallback(
    (ctx) => {
      const layer = ctx.canvas.layers.get(layerId);
      const select = selectBehaviourId != null ? ctx.canvas.behaviours.get(selectBehaviourId) : void 0;
      const hidden = layer?.isEdgeHidden(ctx.id) ?? false;
      const defaults = [
        {
          id: "focus",
          label: "Focus",
          icon: Crosshair,
          onClick: () => layer?.focusEdges([ctx.id])
        },
        ...select ? [
          {
            id: "select",
            label: "Select",
            icon: MousePointer2,
            onClick: () => select.select(ctx.id, "connector")
          }
        ] : [],
        hidden ? { id: "toggle-hidden", label: "Show", icon: Eye, onClick: () => layer?.showEdge(ctx.id) } : { id: "toggle-hidden", label: "Hide", icon: EyeOff, onClick: () => layer?.hideEdge(ctx.id) }
      ];
      return edgeItems ? edgeItems(ctx, defaults) : defaults;
    },
    [layerId, selectBehaviourId, focusZoom, edgeItems]
  );
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    nodes ? /* @__PURE__ */ jsx(GraphNodeContextMenu, { items: buildNode, layerId, ...common }) : null,
    edges ? /* @__PURE__ */ jsx(GraphEdgeContextMenu, { items: buildEdge, layerId, ...common }) : null
  ] });
}
function GraphBackgroundContextMenu({
  items,
  id = "background-context-menu",
  ...common
}) {
  const build = useCallback(
    (_event, base) => items(base),
    [items]
  );
  return /* @__PURE__ */ jsx(GraphContextMenuRoot, { target: "canvas", id, build, ...common });
}
function runsBare(args) {
  return !Object.values(args ?? {}).some((s) => s.pick || s.required);
}
var COMMAND_CLASS = "[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground [&_[cmdk-group]:not([hidden])_~[cmdk-group]]:pt-0 [&_[cmdk-group]]:px-2 [&_[cmdk-input-wrapper]_svg]:h-5 [&_[cmdk-input-wrapper]_svg]:w-5 [&_[cmdk-input]]:h-12 [&_[cmdk-item]]:px-2 [&_[cmdk-item]]:py-3 [&_[cmdk-item]_svg]:h-5 [&_[cmdk-item]_svg]:w-5";
var MAC_KEYS = {
  mod: "\u2318",
  meta: "\u2318",
  ctrl: "\u2303",
  alt: "\u2325",
  shift: "\u21E7",
  escape: "Esc",
  backspace: "\u232B",
  delete: "\u2326",
  enter: "\u21A9",
  space: "Space"
};
var PC_KEYS = {
  mod: "Ctrl",
  meta: "Win",
  ctrl: "Ctrl",
  alt: "Alt",
  shift: "Shift",
  escape: "Esc",
  backspace: "Backspace",
  delete: "Del",
  enter: "Enter",
  space: "Space"
};
function keyHint(keys) {
  const mac = typeof navigator !== "undefined" && /mac|iphone|ipad/i.test(navigator.platform ?? "");
  const names = mac ? MAC_KEYS : PC_KEYS;
  const alts = keys.split(",").map((k) => k.trim().toLowerCase()).filter(Boolean);
  const alt = mac && alts[0] === "delete" && alts.includes("backspace") ? "backspace" : alts[0] ?? "";
  const parts = alt.split("+").filter(Boolean);
  const order = ["ctrl", "alt", "shift", "mod", "meta"];
  const mods = parts.filter((p) => order.includes(p)).sort((a, b) => order.indexOf(a) - order.indexOf(b));
  const rest = parts.filter((p) => !order.includes(p));
  const label = (p) => names[p] ?? (p.length === 1 ? p.toUpperCase() : p[0].toUpperCase() + p.slice(1));
  return [...mods, ...rest].map(label).join(mac ? "" : "+");
}
function rank(entry, query) {
  const label = entry.label.toLowerCase();
  if (label === query) return 6;
  if (label.startsWith(query)) return 5;
  if (label.split(/[\s:/-]+/).some((w) => w.startsWith(query))) return 4;
  if (label.includes(query)) return 3;
  if (entry.keywords.some((k) => k.toLowerCase().includes(query))) return 2;
  let i = 0;
  for (const ch of label) if (ch === query[i]) i++;
  return i === query.length ? 1 : 0;
}
function CommandPalette({
  variant = "dialog",
  open = false,
  onOpenChange,
  commands,
  shortcuts,
  placeholder = "Type a command\u2026",
  canvas
}) {
  const inline = variant === "inline";
  const resolved = useResolvedCanvas(canvas);
  const subscribe = useCallback((onChange) => resolved.commands.subscribe(onChange), [resolved]);
  const getVersion = useCallback(() => resolved.commands.version, [resolved]);
  const version = useSyncExternalStore(subscribe, getVersion, getVersion);
  const entries = useMemo(() => {
    if (!inline && !open) return [];
    const only = commands ? new Set(commands) : null;
    const out = [];
    for (const name of resolved.commands.list()) {
      if (name.includes("#") || only && !only.has(name)) continue;
      const cmd = resolved.commands.get(name);
      if (!cmd) continue;
      const label = cmd.label ?? name;
      const group = cmd.category ?? "Other";
      const keywords = [name, ...cmd.keywords ?? []];
      const pick2 = Object.entries(cmd.args ?? {}).find(([, s]) => s.pick)?.[0];
      if (pick2) {
        for (const o of resolved.commands.options(name)) {
          out.push({ key: `${name}:${o.value}`, command: name, args: { [pick2]: o.value }, label: `${label}: ${o.label}`, group, keywords });
        }
      } else if (runsBare(cmd.args)) {
        out.push({ key: name, command: name, label, group, keywords });
      }
    }
    return out;
  }, [inline, open, version, commands, resolved]);
  const { states, run } = useCommandStates(entries, resolved);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(void 0);
  const groups = useMemo(() => {
    const q = query.trim().toLowerCase();
    const scored = entries.map((e, i) => ({ i, score: q ? rank(e, q) : 1 })).filter((r) => r.score > 0).sort((a, b) => b.score - a.score || a.i - b.i);
    const byGroup = /* @__PURE__ */ new Map();
    for (const { i } of scored) byGroup.set(entries[i].group, [...byGroup.get(entries[i].group) ?? [], i]);
    return [...byGroup.entries()];
  }, [entries, query]);
  const current = useMemo(() => {
    const shown = groups.flatMap(([, indexes]) => indexes).filter((i) => states[i]?.enabled);
    const keys = shown.map((i) => entries[i].key);
    return selected !== void 0 && keys.includes(selected) ? selected : keys[0] ?? "";
  }, [groups, states, entries, selected]);
  const onQuery = useCallback((q) => {
    setQuery(q);
    setSelected(void 0);
  }, []);
  const pick = useCallback(
    (e) => {
      run(e.command, e.args);
      onQuery("");
      if (!inline) onOpenChange?.(false);
    },
    [run, onQuery, inline, onOpenChange]
  );
  const hints = useMemo(() => {
    const m = /* @__PURE__ */ new Map();
    for (const s of shortcuts ?? []) {
      const k = s.args === void 0 ? s.command : `${s.command}:${JSON.stringify(s.args)}`;
      if (!m.has(k)) m.set(k, keyHint(s.keys));
    }
    return m;
  }, [shortcuts]);
  const list = /* @__PURE__ */ jsxs(Command, { shouldFilter: false, value: current, onValueChange: setSelected, className: cn(COMMAND_CLASS, inline && "bg-transparent"), children: [
    /* @__PURE__ */ jsx(CommandInput, { placeholder, value: query, onValueChange: onQuery }),
    /* @__PURE__ */ jsxs(CommandList, { className: inline ? "max-h-none flex-1" : void 0, children: [
      /* @__PURE__ */ jsx(CommandEmpty, { children: "No matching command." }),
      groups.map(([group, indexes]) => /* @__PURE__ */ jsx(CommandGroup, { heading: group, children: indexes.map((i) => {
        const e = entries[i];
        const hint = hints.get(e.args === void 0 ? e.command : `${e.command}:${JSON.stringify(e.args)}`);
        return /* @__PURE__ */ jsxs(CommandItem, { value: e.key, disabled: !states[i]?.enabled, onSelect: () => pick(e), children: [
          e.label,
          hint && /* @__PURE__ */ jsx(CommandShortcut, { children: hint })
        ] }, e.key);
      }) }, group))
    ] })
  ] });
  if (inline) return list;
  return /* @__PURE__ */ jsx(
    Dialog,
    {
      open,
      onOpenChange: (o) => {
        if (!o) onQuery("");
        onOpenChange?.(o);
      },
      children: /* @__PURE__ */ jsxs(DialogContent, { className: "overflow-hidden p-0", "aria-describedby": void 0, children: [
        /* @__PURE__ */ jsx(DialogTitle, { className: "sr-only", children: "Command palette" }),
        list
      ] })
    }
  );
}

// src/expand/memorySource.ts
function memoryExpandSource(data, opts = {}) {
  const nodes = new Map(data.nodes.map((n) => [n.id, n]));
  const wait = () => new Promise((resolve) => setTimeout(resolve, opts.delayMs ?? 0));
  const typeOf = (id) => String(nodes.get(id)?.type ?? "");
  const walk = (nodeId, direction, via) => data.edges.flatMap((e) => {
    if (via !== void 0 && e.type !== via) return [];
    const out = e.source === nodeId && direction !== "in" ? [{ edge: e, other: e.target, dir: "out" }] : [];
    const inn = e.target === nodeId && direction !== "out" ? [{ edge: e, other: e.source, dir: "in" }] : [];
    return [...out, ...inn];
  });
  return {
    async options(_canvasId, nodeId) {
      await wait();
      const rows = /* @__PURE__ */ new Map();
      for (const { edge, other, dir } of walk(nodeId, "both")) {
        const key = `${edge.type}\0${dir}\0${typeOf(other)}`;
        const row = rows.get(key) ?? { via: String(edge.type), direction: dir, to: typeOf(other), count: 0, seen: /* @__PURE__ */ new Set() };
        if (!row.seen.has(other)) {
          row.seen.add(other);
          row.count++;
        }
        rows.set(key, row);
      }
      return [...rows.values()].map(({ via, direction, to, count }) => ({ via, direction, to, count }));
    },
    async neighbours(req) {
      await wait();
      const all = [...new Set(walk(req.nodeId, req.direction, req.via).map((w) => w.other))];
      const page = all.slice(req.after, req.after + req.limit);
      const ids = /* @__PURE__ */ new Set([req.nodeId, ...page]);
      const end = req.after + page.length;
      return {
        data: {
          nodes: [...ids].flatMap((id) => nodes.has(id) ? [nodes.get(id)] : []),
          edges: data.edges.filter((e) => ids.has(e.source) && ids.has(e.target))
        },
        next: end < all.length ? end : null
      };
    }
  };
}

// src/view-panels/tree-filter/model.ts
var BRIDGE_KEY = "bridge";
function isBridgeEdge(edge) {
  return typeof edge.data === "object" && edge.data !== null && edge.data[BRIDGE_KEY] === true;
}
function leavesOf(item) {
  if (!item.children?.length) return [item];
  return item.children.flatMap(leavesOf);
}
function tickOf(item, unticked) {
  const leaves = leavesOf(item);
  const off = leaves.filter((l) => unticked.has(l.id)).length;
  if (off === 0) return true;
  return off === leaves.length ? false : "indeterminate";
}
function hiddenNodeIds(groups, unticked) {
  const hidden = /* @__PURE__ */ new Set();
  for (const group of groups) {
    const shown = /* @__PURE__ */ new Map();
    for (const leaf of group.items.flatMap(leavesOf)) {
      const on = !unticked.has(leaf.id);
      for (const id of leaf.nodeIds ?? []) shown.set(id, (shown.get(id) ?? false) || on);
    }
    for (const [id, on] of shown) if (!on) hidden.add(id);
  }
  return hidden;
}
function matchingIds(groups, query) {
  const q = query.trim().toLowerCase();
  if (!q) return null;
  const out = /* @__PURE__ */ new Set();
  const visit = (item, ancestors) => {
    if (item.label.toLowerCase().includes(q) || item.id.toLowerCase().includes(q)) {
      for (const a of ancestors) out.add(a);
      const addAll = (i) => {
        out.add(i.id);
        i.children?.forEach(addAll);
      };
      addAll(item);
      return;
    }
    item.children?.forEach((c) => visit(c, [...ancestors, item.id]));
  };
  for (const g of groups) g.items.forEach((i) => visit(i, []));
  return out;
}
function bridgeEdges(edges, hidden, shown, style = dashed) {
  if (hidden.size === 0) return [];
  const out = /* @__PURE__ */ new Map();
  const direct = /* @__PURE__ */ new Set();
  for (const e of edges) {
    if (isBridgeEdge(e)) continue;
    let byType = out.get(e.type);
    if (!byType) out.set(e.type, byType = /* @__PURE__ */ new Map());
    const list = byType.get(e.source);
    if (list) list.push(e);
    else byType.set(e.source, [e]);
    if (!hidden.has(e.source) && !hidden.has(e.target)) direct.add(`${e.type}|${e.source}|${e.target}`);
  }
  const bridges = /* @__PURE__ */ new Map();
  for (const [type, bySource] of out) {
    for (const [source, firsts] of bySource) {
      if (hidden.has(source) || !shown(source)) continue;
      for (const first of firsts) {
        if (!hidden.has(first.target)) continue;
        const seen = /* @__PURE__ */ new Set([first.target]);
        const over = [first.target];
        const stack = [first.target];
        while (stack.length) {
          const at = stack.pop();
          for (const next of bySource.get(at) ?? []) {
            const t = next.target;
            if (seen.has(t)) continue;
            seen.add(t);
            if (hidden.has(t)) {
              over.push(t);
              stack.push(t);
            } else if (t !== source && shown(t) && !direct.has(`${type}|${source}|${t}`)) {
              const id = `${BRIDGE_KEY}|${type}|${source}|${t}`;
              if (!bridges.has(id)) {
                const data = { [BRIDGE_KEY]: true, over: [...over] };
                bridges.set(id, {
                  id,
                  source,
                  target: t,
                  type,
                  data: { ...typeof first.data === "object" && first.data !== null ? first.data : {}, ...data },
                  style: style(first)
                });
              }
            }
          }
        }
      }
    }
  }
  return [...bridges.values()];
}
function dashed(firstHop) {
  const base = typeof firstHop.style === "object" && firstHop.style !== null ? firstHop.style : {};
  return { ...base, strokeDashArray: [5, 4], strokeAlpha: 0.7 };
}
function TreeFilterPanel({
  canvas: explicit,
  layerId = "graph",
  groups,
  hidden: controlled,
  defaultHidden,
  onHiddenChange,
  bridgeHidden = true,
  bridgeStyle,
  selectedId = null,
  onSelect,
  defaultExpanded,
  title = "Filter",
  className
}) {
  const fromContext = useContext(GraphCanvasContext);
  const canvas = explicit ?? fromContext;
  const [own, setOwn] = useState(() => new Set(defaultHidden));
  const unticked = controlled ?? own;
  const setUnticked = (next) => {
    if (controlled === void 0) setOwn(next);
    onHiddenChange?.(next);
  };
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(() => new Set(defaultExpanded));
  const matches = useMemo(() => matchingIds(groups, query), [groups, query]);
  const nodesToHide = useMemo(() => hiddenNodeIds(groups, unticked), [groups, unticked]);
  useCanvasFilter(canvas, layerId, nodesToHide, bridgeHidden, bridgeStyle);
  const toggleRow = (item) => {
    const leaves = leavesOf(item).map((l) => l.id);
    const next = new Set(unticked);
    if (tickOf(item, unticked) === true) for (const id of leaves) next.add(id);
    else for (const id of leaves) next.delete(id);
    setUnticked(next);
  };
  const visibleLeaves = groups.flatMap((g) => g.items.flatMap(leavesOf)).filter((l) => !matches || matches.has(l.id)).map((l) => l.id);
  const setAll = (show) => {
    const next = new Set(unticked);
    for (const id of visibleLeaves) {
      if (show) next.delete(id);
      else next.add(id);
    }
    setUnticked(next);
  };
  const toggleOpen = (id) => {
    const next = new Set(open);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setOpen(next);
  };
  const row = (item, groupId, depth) => {
    if (matches && !matches.has(item.id)) return null;
    const isParent = !!item.children?.length;
    const expanded = matches !== null || open.has(item.id);
    const tick = tickOf(item, unticked);
    const leaves = isParent ? leavesOf(item) : [];
    const count = isParent ? `${leaves.filter((l) => !unticked.has(l.id)).length}/${leaves.length}` : (item.nodeIds?.length ?? 0) > 1 ? String(item.nodeIds?.length) : null;
    const selected = selectedId === item.id;
    return /* @__PURE__ */ jsxs("li", { role: "treeitem", "aria-expanded": isParent ? expanded : void 0, "aria-selected": selected, children: [
      /* @__PURE__ */ jsxs("div", { className: cn("flex items-center gap-1 rounded-sm pr-1", selected && "bg-primary/15"), style: { paddingLeft: depth * 12 }, children: [
        isParent ? /* @__PURE__ */ jsx(ExpandToggle, { open: expanded, label: item.label, onClick: () => toggleOpen(item.id) }) : /* @__PURE__ */ jsx(ExpandToggle.Spacer, {}),
        /* @__PURE__ */ jsx(Checkbox, { checked: tick, onCheckedChange: () => toggleRow(item), "aria-label": `Show ${item.label}` }),
        /* @__PURE__ */ jsx(
          Button,
          {
            variant: "ghost",
            size: "sm",
            className: "min-w-0 flex-1 justify-start truncate px-1 font-normal",
            "aria-pressed": selected,
            title: item.label,
            onClick: () => onSelect?.(selected ? null : item, groupId),
            children: /* @__PURE__ */ jsx("span", { className: cn("truncate", tick === false && "text-muted-foreground line-through"), children: item.label })
          }
        ),
        count !== null ? /* @__PURE__ */ jsx("span", { className: "text-muted-foreground text-xs tabular-nums", children: count }) : null
      ] }),
      isParent && expanded ? /* @__PURE__ */ jsx("ul", { role: "group", children: item.children?.map((c) => row(c, groupId, depth + 1)) }) : null
    ] }, item.id);
  };
  const shownLeaves = visibleLeaves.filter((id) => !unticked.has(id)).length;
  return /* @__PURE__ */ jsxs("div", { className: cn("flex h-full min-h-0 flex-col", className), children: [
    /* @__PURE__ */ jsx(
      SectionHeader,
      {
        title,
        count: `${shownLeaves} of ${visibleLeaves.length}`,
        actions: /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsxs(Button, { size: "sm", variant: "ghost", onClick: () => setAll(true), children: [
            /* @__PURE__ */ jsx(Eye, {}),
            "Show all"
          ] }),
          /* @__PURE__ */ jsxs(Button, { size: "sm", variant: "ghost", onClick: () => setAll(false), children: [
            /* @__PURE__ */ jsx(EyeOff, {}),
            "Hide all"
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsx("div", { className: "px-2 pb-2", children: /* @__PURE__ */ jsx(SearchInput, { value: query, onChange: setQuery, placeholder: "Search", "aria-label": "Search the filter" }) }),
    /* @__PURE__ */ jsx("div", { className: "min-h-0 flex-1 overflow-x-hidden overflow-y-auto", children: groups.map((g) => /* @__PURE__ */ jsxs("section", { "aria-label": g.title, className: "pb-2", children: [
      /* @__PURE__ */ jsx(SectionHeader, { title: g.title }),
      /* @__PURE__ */ jsx("ul", { role: "tree", "aria-label": g.title, className: "px-1", children: g.items.map((i) => row(i, g.id, 0)) })
    ] }, g.id)) })
  ] });
}
function useCanvasFilter(canvas, layerId, nodes, bridge, bridgeStyle) {
  const styleRef = useRef(bridgeStyle);
  styleRef.current = bridgeStyle;
  useEffect(() => {
    const layer = canvas?.layers.get(layerId);
    if (!layer) return;
    const store = layer.store;
    let hid = /* @__PURE__ */ new Set();
    let bridges = [];
    let key = "";
    const graphKey = () => `${store.nodeCount()}:${store.edgeCount() - bridges.filter((id) => store.hasEdge(id)).length}`;
    const apply = () => {
      store.internal.run(
        () => store.batch(() => {
          const live = [...nodes].filter((id) => store.hasNode(id));
          store.setNodesHidden(
            [...hid].filter((id) => !nodes.has(id) && store.hasNode(id)),
            false
          );
          store.setNodesHidden(live, true);
          hid = new Set(live);
          for (const id of bridges) store.removeEdge(id);
          bridges = [];
          if (bridge && hid.size > 0) {
            const edges = recordsOnly(store.edges()).filter((e) => !isBridgeEdge(e));
            const made = bridgeEdges(edges, hid, (id) => !store.isNodeHidden(id), styleRef.current);
            store.addData({ edges: made });
            bridges = made.map((e) => e.id);
          }
        })
      );
      key = graphKey();
    };
    apply();
    const off = layer.events.on("data:changed", () => {
      if (graphKey() !== key) apply();
    });
    return () => {
      off();
      store.internal.run(
        () => store.batch(() => {
          store.setNodesHidden(
            [...hid].filter((id) => store.hasNode(id)),
            false
          );
          for (const id of bridges) store.removeEdge(id);
        })
      );
    };
  }, [canvas, layerId, nodes, bridge]);
}
var DEFAULT_MESSAGES = {
  captured: "Captured \u2014 the new snapshot is at the top of the timeline",
  captureFailed: "Could not capture this canvas",
  restored: (label) => `Loaded "${label}" onto the canvas`,
  restoreMissingState: (label) => `"${label}" has no saved state to load`,
  restoreIncompatible: (label) => `"${label}" was saved by a newer version and cannot be loaded`,
  saveFailed: "Could not save that change \u2014 it has been undone",
  deleteFailed: "Could not delete that snapshot \u2014 it has been restored"
};
var DAY_MS = 864e5;
var RENAME_INPUT_CLASS = "h-6 min-w-0 flex-1 rounded border border-border bg-background px-1.5 text-base text-foreground outline-none focus:border-primary disabled:opacity-60";
function captureThumbnail(canvas, format, area, maxSize) {
  try {
    if (format === "svg") {
      const svg = canvas.exportSVGString({ area, background: "canvas", aspectRatio: 16 / 9 });
      return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
    }
    return canvas.exportDataURL({ format: "png", area, background: "canvas", maxSize });
  } catch {
    return void 0;
  }
}
function summarise(state) {
  let nodes = 0;
  let edges = 0;
  for (const value of Object.values(state.data ?? {})) {
    const d = value;
    if (Array.isArray(d?.nodes)) nodes += d.nodes.length;
    if (Array.isArray(d?.edges)) edges += d.edges.length;
  }
  if (nodes === 0 && edges === 0) return void 0;
  return `${nodes} nodes \xB7 ${edges} edges`;
}
function startOfDay(d) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}
function dayHeading(date, now, locale) {
  const days = Math.round((startOfDay(now) - startOfDay(date)) / DAY_MS);
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days > 1 && days < 7) return date.toLocaleDateString(locale, { weekday: "long" });
  return date.toLocaleDateString(locale, {
    day: "numeric",
    month: "short",
    ...date.getFullYear() === now.getFullYear() ? {} : { year: "numeric" }
  });
}
function groupByDay(snapshots, now, locale) {
  const dated = snapshots.map((v) => ({ ...v, date: new Date(v.capturedAt) })).filter((v) => !Number.isNaN(v.date.getTime())).sort((a, b) => b.date.getTime() - a.date.getTime());
  const groups = [];
  for (const v of dated) {
    const key = String(startOfDay(v.date));
    const last = groups[groups.length - 1];
    if (last?.key === key) last.snapshots.push(v);
    else groups.push({ key, heading: dayHeading(v.date, now, locale), snapshots: [v] });
  }
  return groups;
}
function SnapshotRow({
  snapshot,
  date,
  thumbnail,
  isActive,
  restoreHint,
  isRestoring,
  untitledLabel,
  locale,
  onRestore,
  onRename,
  isRenaming,
  onDelete,
  deleteArmed,
  onArmDelete,
  onDisarmDelete
}) {
  const title = snapshot.label || untitledLabel;
  const time = date.toLocaleTimeString(locale, { hour: "numeric", minute: "2-digit" });
  const [draft, setDraft] = useState(null);
  const beginEdit = () => setDraft(snapshot.label ?? "");
  const commit = () => {
    if (draft === null) return;
    const next = draft.trim();
    setDraft(null);
    if (next !== (snapshot.label ?? "")) onRename?.(next);
  };
  const onFieldKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      commit();
    } else if (e.key === "Escape") {
      e.preventDefault();
      setDraft(null);
    }
  };
  return /* @__PURE__ */ jsxs(
    "div",
    {
      className: cn(
        "group flex flex-col gap-1.5 rounded-md border border-border p-2",
        isActive && "border-primary/60 bg-primary/5"
      ),
      children: [
        /* @__PURE__ */ jsx(Tooltipped, { label: restoreHint, side: "left", children: /* @__PURE__ */ jsx(
          Button,
          {
            variant: "ghost",
            className: cn(
              "h-auto w-full overflow-hidden rounded border border-border p-0",
              // Ring colour is scoped to the hover/focus states, never set at rest:
              // a bare `ring-primary/40` paints every row the moment anything gives
              // the button a ring width, which reads as "every snapshot is active".
              "ring-0 transition-shadow hover:ring-2 hover:ring-primary/40",
              "focus-visible:ring-2 focus-visible:ring-primary/40"
            ),
            disabled: isRestoring,
            "aria-label": `${restoreHint}: ${title}`,
            onClick: onRestore,
            children: thumbnail
          }
        ) }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
          draft !== null ? /* @__PURE__ */ jsx(
            "input",
            {
              className: RENAME_INPUT_CLASS,
              value: draft,
              autoFocus: true,
              disabled: isRenaming,
              "aria-label": "Rename snapshot",
              placeholder: untitledLabel,
              onChange: (e) => setDraft(e.target.value),
              onKeyDown: onFieldKeyDown,
              onBlur: commit
            }
          ) : onRename ? /* @__PURE__ */ jsxs(
            Button,
            {
              variant: "ghost",
              className: "h-auto min-w-0 flex-1 justify-start gap-1.5 px-1 py-0 text-base font-normal",
              title: `${title} \u2014 click to rename`,
              onClick: beginEdit,
              children: [
                /* @__PURE__ */ jsx("span", { className: "min-w-0 truncate", children: title }),
                /* @__PURE__ */ jsx(Pencil, { className: "h-3 w-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-60" })
              ]
            }
          ) : /* @__PURE__ */ jsx("span", { className: "min-w-0 flex-1 truncate", title, children: title }),
          /* @__PURE__ */ jsx("span", { className: "shrink-0 text-sm tabular-nums text-muted-foreground", title: date.toLocaleString(locale), children: time }),
          onDelete && (deleteArmed ? (
            // Armed: the second click deletes. An inline confirm rather than a
            // dialog — a docked panel should not open a modal, and one stray
            // click must not destroy a capture.
            /* @__PURE__ */ jsxs("span", { className: "flex shrink-0 items-center gap-1", children: [
              /* @__PURE__ */ jsx(
                Button,
                {
                  variant: "ghost",
                  size: "sm",
                  className: "h-6 px-1.5 text-sm text-destructive",
                  onClick: onDelete,
                  children: "Delete"
                }
              ),
              /* @__PURE__ */ jsx(Button, { variant: "ghost", size: "sm", className: "h-6 px-1.5 text-sm", onClick: onDisarmDelete, children: "Cancel" })
            ] })
          ) : /* @__PURE__ */ jsx(Tooltipped, { label: "Delete snapshot", side: "left", children: /* @__PURE__ */ jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              className: "h-6 w-6 shrink-0 opacity-0 transition-opacity group-hover:opacity-70 focus-visible:opacity-100",
              "aria-label": `Delete ${title}`,
              onClick: onArmDelete,
              children: /* @__PURE__ */ jsx(Trash2, { className: "h-3.5 w-3.5" })
            }
          ) }))
        ] }),
        (snapshot.summary || snapshot.by) && /* @__PURE__ */ jsxs("p", { className: "text-sm text-muted-foreground", children: [
          snapshot.summary,
          snapshot.summary && snapshot.by ? " \xB7 " : "",
          snapshot.by
        ] })
      ]
    }
  );
}
function CanvasSnapshotsViewPanel({
  canvas,
  initialSnapshots,
  snapshots: controlledSnapshots,
  onCreateSnapshot,
  onUpdateSnapshot,
  onDeleteSnapshot,
  onRestoreSnapshot,
  restoreHint = "Click to load this snapshot onto the canvas",
  activeSnapshotId,
  showCapture = true,
  captureLabel = "Take snapshot",
  captureHint = "Captures the whole canvas \u2014 what's selected and highlighted, where every element sits, and your current viewport.",
  captureDefaultLabel = "Manual capture",
  thumbnailFormat = "png",
  thumbnailMaxSize = 800,
  captureArea = "viewport",
  allowDelete = true,
  allowRename = true,
  isLoading = false,
  emptyText = "No saved snapshots yet. Each capture lands here, so you can go back to it.",
  untitledLabel = "Canvas snapshot",
  messages,
  renderThumbnail,
  locale,
  className
}) {
  const say = useMemo(() => ({ ...DEFAULT_MESSAGES, ...messages }), [messages]);
  const [ownSnapshots, setOwnSnapshots] = useState(initialSnapshots ?? []);
  const isControlled = controlledSnapshots !== void 0;
  const snapshots = isControlled ? controlledSnapshots : ownSnapshots;
  const [ownActiveId, setOwnActiveId] = useState(null);
  const activeId = activeSnapshotId !== void 0 ? activeSnapshotId : ownActiveId;
  const [isCapturing, setCapturing] = useState(false);
  const [busyId, setBusyId] = useState(null);
  const [pendingDeleteId, setPendingDeleteId] = useState(null);
  const applyLocally = useCallback(
    (fn) => {
      if (!isControlled) setOwnSnapshots(fn);
    },
    [isControlled]
  );
  const capture = useCallback(async () => {
    if (!canvas || isCapturing) return;
    setCapturing(true);
    const id = `snap-${Date.now()}`;
    try {
      const state = canvas.exportState();
      const row = {
        id,
        capturedAt: /* @__PURE__ */ new Date(),
        label: captureDefaultLabel,
        summary: summarise(state),
        thumbnail: captureThumbnail(canvas, thumbnailFormat, captureArea, thumbnailMaxSize),
        state
      };
      applyLocally((prev) => [row, ...prev]);
      setOwnActiveId(id);
      canvas.showMessage(say.captured);
      await onCreateSnapshot?.(row);
    } catch {
      applyLocally((prev) => prev.filter((v) => v.id !== id));
      canvas.showMessage(say.captureFailed);
    } finally {
      setCapturing(false);
    }
  }, [
    canvas,
    isCapturing,
    captureDefaultLabel,
    thumbnailFormat,
    captureArea,
    thumbnailMaxSize,
    applyLocally,
    say,
    onCreateSnapshot
  ]);
  const restore = useCallback(
    (row) => {
      if (!canvas) return;
      const label = row.label || untitledLabel;
      if (!row.state) {
        canvas.showMessage(say.restoreMissingState(label));
        return;
      }
      try {
        canvas.importState(row.state);
      } catch {
        canvas.showMessage(say.restoreIncompatible(label));
        return;
      }
      setOwnActiveId(row.id);
      canvas.showMessage(say.restored(label));
      onRestoreSnapshot?.(row);
    },
    [canvas, untitledLabel, say, onRestoreSnapshot]
  );
  const rename = useCallback(
    async (row, label) => {
      const next = { ...row, label: label || void 0 };
      applyLocally((prev) => prev.map((v) => v.id === row.id ? next : v));
      setBusyId(row.id);
      try {
        await onUpdateSnapshot?.(next, { label });
      } catch {
        applyLocally((prev) => prev.map((v) => v.id === row.id ? row : v));
        canvas?.showMessage(say.saveFailed);
      } finally {
        setBusyId(null);
      }
    },
    [applyLocally, onUpdateSnapshot, canvas, say]
  );
  const remove = useCallback(
    async (row) => {
      setPendingDeleteId(null);
      applyLocally((prev) => prev.filter((v) => v.id !== row.id));
      setBusyId(row.id);
      try {
        await onDeleteSnapshot?.(row.id);
      } catch {
        applyLocally((prev) => [row, ...prev.filter((v) => v.id !== row.id)]);
        canvas?.showMessage(say.deleteFailed);
      } finally {
        setBusyId(null);
      }
    },
    [applyLocally, onDeleteSnapshot, canvas, say]
  );
  const groups = useMemo(() => groupByDay(snapshots, /* @__PURE__ */ new Date(), locale), [snapshots, locale]);
  const empty = !isLoading && groups.length === 0;
  return /* @__PURE__ */ jsxs("div", { className: cn("flex h-full min-h-0 flex-col text-base", className), children: [
    showCapture && /* @__PURE__ */ jsxs("div", { className: "border-b border-border p-2", children: [
      /* @__PURE__ */ jsxs(
        Button,
        {
          variant: "outline",
          size: "sm",
          className: "h-8 w-full gap-1.5 text-sm",
          disabled: isCapturing || !canvas,
          onClick: () => void capture(),
          children: [
            /* @__PURE__ */ jsx(Camera, { className: "h-3.5 w-3.5" }),
            captureLabel
          ]
        }
      ),
      captureHint && /* @__PURE__ */ jsx("p", { className: "mt-1.5 text-sm leading-snug text-muted-foreground", children: captureHint })
    ] }),
    /* @__PURE__ */ jsx(ScrollArea, { className: "min-h-0 flex-1", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-4 p-2", children: [
      isLoading && /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-2", children: [
        /* @__PURE__ */ jsx(Skeleton, { className: "h-20 w-full" }),
        /* @__PURE__ */ jsx(Skeleton, { className: "h-20 w-full" })
      ] }),
      empty && /* @__PURE__ */ jsx("p", { className: "px-1 text-sm text-muted-foreground", children: emptyText }),
      groups.map((group) => /* @__PURE__ */ jsxs("section", { className: "flex flex-col gap-2", children: [
        /* @__PURE__ */ jsx("p", { className: "px-1 text-sm font-medium uppercase tracking-wide text-muted-foreground", children: group.heading }),
        group.snapshots.map((v) => {
          const slot = renderThumbnail?.(v);
          const thumbnail = slot ? /* @__PURE__ */ jsx("div", { className: "aspect-video w-full overflow-hidden", children: slot }) : v.thumbnail ? /* @__PURE__ */ jsx("img", { src: v.thumbnail, alt: "", loading: "lazy", className: "aspect-video w-full object-cover" }) : v.hasThumbnail ? /* @__PURE__ */ jsx(Skeleton, { className: "aspect-video w-full" }) : /* @__PURE__ */ jsx("div", { className: "flex aspect-video w-full items-center justify-center bg-muted/40", children: /* @__PURE__ */ jsx(ImageOff, { className: "h-4 w-4 text-muted-foreground" }) });
          return /* @__PURE__ */ jsx(
            SnapshotRow,
            {
              snapshot: v,
              date: v.date,
              thumbnail,
              isActive: v.id === activeId,
              restoreHint,
              isRestoring: !canvas || busyId === v.id,
              untitledLabel,
              locale,
              onRestore: () => restore(v),
              onRename: allowRename ? (label) => void rename(v, label) : void 0,
              isRenaming: busyId === v.id,
              onDelete: allowDelete ? () => void remove(v) : void 0,
              deleteArmed: pendingDeleteId === v.id,
              onArmDelete: allowDelete ? () => setPendingDeleteId(v.id) : void 0,
              onDisarmDelete: () => setPendingDeleteId(null)
            },
            v.id
          );
        })
      ] }, group.key))
    ] }) })
  ] });
}
function iconSetFromLucide(icons) {
  const out = {};
  for (const [name, Icon] of Object.entries(icons)) {
    out[name] = renderToStaticMarkup(createElement(Icon));
  }
  return out;
}

export { AreaQueryEditorPanel, BACKGROUND_FIELDS, BRIDGE_KEY, BackgroundLayerEditorPanel, BrushSelectEditorPanel, BubbleSetsLayerEditorPanel, CARD_ROW_FIELDS, CARD_SCALAR_FIELDS, CanvasSnapshotsViewPanel, ClickInspectEditorPanel, ClickSelectEditorPanel, ClickViewEditorPanel, CollapseExpandEditorPanel, ColorByEditorPanel, CommandPalette, CompositeNodeStyleEditorPanel, ContentLODEditorPanel, ContextMenuEditorPanel, CreateNodeEditorPanel, D3ForceLayoutEditorPanel, D3HierarchyLayoutEditorPanel, D3SankeyLayoutEditorPanel, DESIGNER_APP, DESIGNER_FLOATING, DensityContourFillLayerEditorPanel, DensityContourStrokeLayerEditorPanel, DesignerApp, DevInfoLayerEditorPanel, DragNodeEditorPanel, DragPanEditorPanel, DragShapeEditorPanel, DrawEdgeEditorPanel, DrawGeoFeatureEditorPanel, EdgeLODEditorPanel, ContentLODEditorPanel as EdgeLabelLODEditorPanel, EdgeScaleLODEditorPanel, ElkLayoutEditorPanel, EntranceEditorPanel, EraseEditorPanel, FisheyeEditorPanel, FocusEditorPanel, GeoFeaturesLayerEditorPanel, GeometricLayoutEditorPanel, GraphBackgroundContextMenu, GraphContextMenu, GraphEdgeContextMenu, GraphLegendLayerEditorPanel, GraphNodeContextMenu, HoverActivateEditorPanel, HoverElementPreviewEditorPanel, HoverPreviewCardEditorPanel, ContentLODEditorPanel as IconLODEditorPanel, ContentLODEditorPanel as ImageLODEditorPanel, KeyboardCameraEditorPanel, KeyboardShortcutsEditorPanel, LABEL_FIELDS, LANE_CARD, LANE_CARD_STRUCTURE, LANE_MAP_EDGE_STYLE, LANE_MAP_LAYER, LANE_MAP_LAYOUT, LANE_MAP_NODE_TYPES, LabelCollisionEditorPanel, LaneMapApp, LanesLayerEditorPanel, LassoSelectEditorPanel, MapLayerEditorPanel, MeasureEditorPanel, MiniMapLayerEditorPanel, NodeCentralityEditorPanel, ContentLODEditorPanel as NodeLabelLODEditorPanel, NodeResizeEditorPanel, NodeScaleLODEditorPanel, NodeStyleEditorPanel, NodeStyleOverviewEditorPanel, ParallelEdgeEditorPanel, PinchZoomEditorPanel, SCHEMA_FIELD_ROW, SCHEMA_META_FIELDS, SCHEMA_TYPES, SCHEMA_TYPE_OPTIONS, STROKE_FIELDS, SchemaEditorPanel, SelectionViewPanel, SimpleNodeStyleEditorPanel, TextResolutionLODEditorPanel, ThemeEditorPanel, TrackingEditorPanel, TrailsLayerEditorPanel, TreeFilterPanel, WheelZoomEditorPanel, advancedCompositeScalarFields, advancedNodeStyleFields, basicCompositeFields, basicNodeStyleFields, bridgeEdges, colorToForm, compositeScalarFields, compositeToForm, defaultShapeFor, formToColor, formToComposite, formToSchema, formToSpec, formToStyle, geometryFields, hiddenNodeIds, iconSetFromLucide, isBridgeEdge, laneMapConfig, memoryExpandSource, nodeStyleFields, nodeStyleOverviewFields, partRowFields, recolorNodeStyle, rootFields, schemaToForm, specToForm, styleToForm };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map