// @invana/canvas-ui — public API surface
//
// The React UI kit for @invana/canvas, built on @invana/canvas-react's hooks so
// it couples to @invana/canvas-store and is live by default. Folder tracks (see
// CLAUDE.md): components/ (dumb blocks) · toolbars/ · menus/ · panels/ (store-
// connected) · editors/ (schema state editors) · views/ (presentational) ·
// shell/ (GraphCanvasApp) · apps/ (ExplorerApp, ModellerApp, VisualiserApp) · hooks/ (turnkey) · behaviours/ (UI-rendering wrappers).
// All chrome comes from @invana/forms / @invana/ui for one visual language.

// ═══════════════════════════════════════════════════════════════════════════
// Editors
// ═══════════════════════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════════════════════
// Canvas settings editor panel
// ═══════════════════════════════════════════════════════════════════════════
// One JSON-driven, store-connected editor panel over the whole canvas definition
// (all layers / behaviours / layouts + their settings). Takes the live engine as
// a required `canvas` prop, introspects the live registries, resolves each
// instance's form from the built-in schema registry (`kind` → fields + engine⇄
// form mappers), and applies every edit via `canvas.update(...)`. The `*Fields` /
// `optionsToForm` / `formToOptions` exports below feed its registry.
export {
  CanvasSettingsEditorPanel,
  type CanvasSettingsEditorPanelProps,
  DEFAULT_CANVAS_SETTINGS_SCHEMAS,
} from './editor-panels/canvas-settings';
export type {
  SettingsSchemaEntry,
  CanvasSettingsDefinition,
  CanvasSettingsInstance,
  SettingsSection,
} from './editor-panels/canvas-settings';

// ─── Node style editors ──────────────────────────────────────────────────
// `NodeStyleEditorPanel` dispatches on the `kind` prop to the full-spec **simple**
// editor (flat `NodeStyle`) or the full-spec **composite** editor (a
// `CompositeShapeOption`). Both variants + their field configs + mappers are
// exported for standalone use.
export {
  NodeStyleEditorPanel,
  SimpleNodeStyleEditorPanel,
  CompositeNodeStyleEditorPanel,
  // simple: field configs + mapping — supply/override the schema, seed
  // (`styleToForm`), and read edits back (`formToStyle`). `basic*`/`advanced*`
  // are the two-tier default split (basics vs. the collapsed advanced set).
  nodeStyleFields,
  basicNodeStyleFields,
  advancedNodeStyleFields,
  geometryFields,
  BACKGROUND_FIELDS,
  STROKE_FIELDS,
  LABEL_FIELDS,
  styleToForm,
  formToStyle,
  defaultShapeFor,
  // composite: field configs + mapping (`compositeToForm` / `formToComposite`)
  compositeScalarFields,
  basicCompositeFields,
  advancedCompositeScalarFields,
  rootFields,
  partRowFields,
  compositeToForm,
  formToComposite,
} from './editor-panels/node-style';
export type {
  NodeStyleEditorPanelProps,
  SimpleNodeStyleEditorPanelProps,
  CompositeNodeStyleEditorPanelProps,
  NodeStyleFields,
  NodeStyleFormState,
  ShapeKind,
  StrokeAlignment,
  StrokeCap,
  StrokeJoin,
  LabelPlacement,
  CompositeFormState,
  CompositeScalarFields,
  CompositePartRow,
  CompositeRootKind,
  CompositePartKind,
  CompositeIconKind,
} from './editor-panels/node-style';

// ─── Node style overview editor ────────────────────────────────────────────
// A minimal colour-only editor that recolours a node. `recolorNodeStyle` turns
// the chosen colour into the right patch for a simple shape (`bgFill`) or a
// composite card (body + accent parts), so one control works for both kinds.
export {
  NodeStyleOverviewEditorPanel,
  nodeStyleOverviewFields,
  colorToForm,
  formToColor,
  recolorNodeStyle,
} from './editor-panels/node-style-overview';
export type {
  NodeStyleOverviewEditorPanelProps,
  NodeStyleOverviewFields,
  NodeStyleOverviewFormState,
} from './editor-panels/node-style-overview';

// ─── Hover-preview-card editor ─────────────────────────────────────────────
// Engine-agnostic form (à la NodeStyleEditorPanel) that produces one serializable
// `HoverElementPreviewCardSpec` — the per-type card definition. Compose one per
// node/edge type to build the behaviour's `cards` config from a UI.
export {
  HoverPreviewCardEditorPanel,
  CARD_SCALAR_FIELDS,
  CARD_ROW_FIELDS,
  specToForm,
  formToSpec,
} from './editor-panels/hover-preview-card';
export type {
  HoverPreviewCardEditorPanelProps,
  CardSpecFields,
  CardScalarFields,
  CardRowField,
  CardImageShape,
} from './editor-panels/hover-preview-card';

// ─── Node template editors ────────────────────────────────────────────────
// Schema-driven editors for the three-layer node model: a `NodeStructureEditorPanel`
// (per-type binding — structure + styling + the slot→data-field map) and a
// `NodeStylingEditorPanel` (roles + typography). Both produce pure JSON the host
// pushes via `canvas.update({ layers: { graph: { … } } })`.
export {
  NodeStructureEditorPanel,
  bindingScalarFields,
  bindingToForm,
  formToBinding,
} from './editor-panels/node-structure';
export type {
  NodeStructureEditorPanelProps,
  NodeStructureFormState,
  NodeStructureScalarFields,
  BindingRow,
} from './editor-panels/node-structure';
// `SchemaEditorPanel` — a titled list of typed fields (ER / table-card schema).
// Edits a `NodeSchema` (label + header colour + fields[{name,type}]) and emits
// it on Apply; the consumer writes it back to a node's data + redraws.
// Toolbars — edit `definition.toolbars` (panel position / chrome +
// items). `ToolbarsEditorPanel` is the pure form; `ToolbarsEditor`
// the connected wrapper that applies through `canvas.update({ toolbars })`.
export {
  ToolbarsEditorPanel,
  ToolbarsEditor,
  DEFAULT_TOOLBAR_PRESETS,
  panelToForm,
  formToPanel,
} from './editor-panels/toolbars';
export type {
  ToolbarsEditorPanelProps,
  ToolbarsEditorProps,
  ToolbarFormState,
  ToolbarFormError,
  CommandArgDescriptors,
  WidgetOptionDescriptors,
} from './editor-panels/toolbars';
export {
  SchemaEditorPanel,
  SCHEMA_TYPES,
  SCHEMA_TYPE_OPTIONS,
  SCHEMA_META_FIELDS,
  SCHEMA_FIELD_ROW,
  schemaToForm,
  formToSchema,
} from './editor-panels/schema';
export type {
  SchemaEditorPanelProps,
  NodeSchema,
  SchemaFieldDef,
  SchemaEditorFormState,
  SchemaMetaFields,
} from './editor-panels/schema';
export {
  NodeStylingEditorPanel,
  STYLING_SCALAR_FIELDS,
  SIMPLE_STYLING_FIELDS,
  CARD_STYLING_FIELDS,
  SLOT_STYLING_FIELDS,
  stylingToForm,
  formToStyling,
} from './editor-panels/node-styling';
export type {
  NodeStylingEditorPanelProps,
  NodeStylingFormState,
  NodeStylingScalarFields,
  SlotStylingRow,
} from './editor-panels/node-styling';
// The free-form **node/edge template designer** moved to its own package,
// `@invana/canvas-designer` — it's a heavy authoring tool (drag canvas, layers,
// undo/redo, save/load), so consumers who only render templates don't pull it
// in. It depends on the shared field helpers below.

// Shared field-schema helpers (colour-role select + the `SlotBindingField`).
export {
  COLOR_ROLES,
  COLOR_ROLE_OPTIONS,
  NO_ROLE,
  SLOT_BINDING_FIELDS,
  roleField,
  asRole,
} from './editors/field-helpers';

// ─── Behaviour / Layer / Layout settings editors ───────────────────────────
// Schema-driven editors for engine construction options (rule 12). Each is
// engine-agnostic: it mirrors the class's option shape as a local serialisable
// patch (no `@invana/canvas` / layout-package import) and the host applies it
// via `setOptions` (or a layout re-run). The `optionsToForm` / `formToOptions`
// mappers are aliased per surface since the names repeat across editors.

// WheelZoomBehaviour
export { WheelZoomEditorPanel, wheelZoomFields } from './editors/behaviours/wheel-zoom';
export {
  optionsToForm as wheelZoomOptionsToForm,
  formToOptions as wheelZoomFormToOptions,
} from './editors/behaviours/wheel-zoom';
export type {
  WheelZoomEditorPanelProps,
  WheelZoomFields,
  WheelZoomFormState,
  WheelZoomOptions,
} from './editors/behaviours/wheel-zoom';

// BackgroundLayer
export { BackgroundLayerEditorPanel, backgroundLayerFields } from './editors/layers/background-layer';
export {
  optionsToForm as backgroundLayerOptionsToForm,
  formToOptions as backgroundLayerFormToOptions,
} from './editors/layers/background-layer';
export type {
  BackgroundLayerEditorPanelProps,
  BackgroundLayerFields,
  BackgroundLayerFormState,
  BackgroundLayerOptions,
  BackgroundType,
  BackgroundPatternType,
  BackgroundMode,
  BackgroundColorSource,
} from './editors/layers/background-layer';

// GeometricLayout
export {
  GeometricLayoutEditorPanel,
  geometricLayoutFields,
  modeFields,
} from './editors/layouts/geometric-layout';


// ─────────────────────────────────────────────────────────────────────────
// Behaviour / Layer / Layout settings editors — full engine coverage (rule 12).
// Each mirrors a class's serialisable options; the aliased optionsToForm /
// formToOptions mappers seed + read back per surface.
// ─────────────────────────────────────────────────────────────────────────

// DragPanBehaviour
export { DragPanEditorPanel, dragPanFields } from './editors/behaviours/drag-pan';
export {
  optionsToForm as dragPanOptionsToForm,
  formToOptions as dragPanFormToOptions,
} from './editors/behaviours/drag-pan';
export type {
  DragPanEditorPanelProps,
  DragPanFields,
  DragPanFormState,
  DragPanOptions,
} from './editors/behaviours/drag-pan';

// PinchZoomBehaviour
export { PinchZoomEditorPanel, pinchZoomFields } from './editors/behaviours/pinch-zoom';
export {
  optionsToForm as pinchZoomOptionsToForm,
  formToOptions as pinchZoomFormToOptions,
} from './editors/behaviours/pinch-zoom';
export type {
  PinchZoomEditorPanelProps,
  PinchZoomFields,
  PinchZoomFormState,
  PinchZoomOptions,
} from './editors/behaviours/pinch-zoom';

// KeyboardCameraInputBehaviour
export { KeyboardCameraEditorPanel, keyboardCameraFields } from './editors/behaviours/keyboard-camera';
export {
  optionsToForm as keyboardCameraOptionsToForm,
  formToOptions as keyboardCameraFormToOptions,
} from './editors/behaviours/keyboard-camera';
export type {
  KeyboardCameraEditorPanelProps,
  KeyboardCameraFields,
  KeyboardCameraFormState,
  KeyboardCameraOptions,
} from './editors/behaviours/keyboard-camera';

// KeyboardShortcutsBehaviour
export { KeyboardShortcutsEditorPanel, keyboardShortcutsFields } from './editors/behaviours/keyboard-shortcuts';
export {
  optionsToForm as keyboardShortcutsOptionsToForm,
  formToOptions as keyboardShortcutsFormToOptions,
  bindingToLine,
  lineToBinding,
} from './editors/behaviours/keyboard-shortcuts';
export type {
  KeyboardShortcutsEditorPanelProps,
  KeyboardShortcutsFields,
  KeyboardShortcutsFormState,
  KeyboardShortcutsOptions,
  KeyboardShortcutBindingOption,
} from './editors/behaviours/keyboard-shortcuts';

// DragShapeBehaviour
export { DragShapeEditorPanel, dragShapeFields } from './editors/behaviours/drag-shape';
export {
  optionsToForm as dragShapeOptionsToForm,
  formToOptions as dragShapeFormToOptions,
} from './editors/behaviours/drag-shape';
export type {
  DragShapeEditorPanelProps,
  DragShapeFields,
  DragShapeFormState,
  DragShapeOptions,
} from './editors/behaviours/drag-shape';

// DevInfoLayer
export { DevInfoLayerEditorPanel, devInfoLayerFields } from './editors/layers/dev-info-layer';
export {
  optionsToForm as devInfoLayerOptionsToForm,
  formToOptions as devInfoLayerFormToOptions,
} from './editors/layers/dev-info-layer';
export type {
  DevInfoLayerEditorPanelProps,
  DevInfoLayerFields,
  DevInfoLayerFormState,
  DevInfoLayerOptions,
} from './editors/layers/dev-info-layer';

// ClickSelectBehaviour
export { ClickSelectEditorPanel, clickSelectFields } from './editors/behaviours/click-select';
export {
  optionsToForm as clickSelectOptionsToForm,
  formToOptions as clickSelectFormToOptions,
} from './editors/behaviours/click-select';
export type {
  ClickSelectEditorPanelProps,
  ClickSelectFields,
  ClickSelectFormState,
  ClickSelectOptions,
} from './editors/behaviours/click-select';

// ClickInspectBehaviour
export { ClickInspectEditorPanel, clickInspectFields } from './editors/behaviours/click-inspect';
export {
  optionsToForm as clickInspectOptionsToForm,
  formToOptions as clickInspectFormToOptions,
} from './editors/behaviours/click-inspect';
export type {
  ClickInspectEditorPanelProps,
  ClickInspectFields,
  ClickInspectFormState,
  ClickInspectOptions,
} from './editors/behaviours/click-inspect';

// ClickViewBehaviour
export { ClickViewEditorPanel, clickViewFields } from './editors/behaviours/click-view';
export {
  optionsToForm as clickViewOptionsToForm,
  formToOptions as clickViewFormToOptions,
} from './editors/behaviours/click-view';
export type {
  ClickViewEditorPanelProps,
  ClickViewFields,
  ClickViewFormState,
  ClickViewOptions,
} from './editors/behaviours/click-view';

// FocusBehaviour
export { FocusEditorPanel, focusFields } from './editors/behaviours/focus';
export {
  optionsToForm as focusOptionsToForm,
  formToOptions as focusFormToOptions,
} from './editors/behaviours/focus';
export type {
  FocusEditorPanelProps,
  FocusFields,
  FocusFormState,
  FocusOptions,
} from './editors/behaviours/focus';

// BrushSelectBehaviour
export { BrushSelectEditorPanel, brushSelectFields } from './editors/behaviours/brush-select';
export {
  optionsToForm as brushSelectOptionsToForm,
  formToOptions as brushSelectFormToOptions,
} from './editors/behaviours/brush-select';
export type {
  BrushSelectEditorPanelProps,
  BrushSelectFields,
  BrushSelectFormState,
  BrushSelectOptions,
} from './editors/behaviours/brush-select';

// EntranceBehaviour
export { EntranceEditorPanel, entranceFields } from './editors/behaviours/entrance';
export {
  optionsToForm as entranceOptionsToForm,
  formToOptions as entranceFormToOptions,
} from './editors/behaviours/entrance';
export type {
  EntranceEasingOption,
  EntranceEditorPanelProps,
  EntranceFields,
  EntranceFormState,
  EntranceOptions,
  EntranceOrderOption,
} from './editors/behaviours/entrance';

// LassoSelectBehaviour
export { LassoSelectEditorPanel, lassoSelectFields } from './editors/behaviours/lasso-select';
export {
  optionsToForm as lassoSelectOptionsToForm,
  formToOptions as lassoSelectFormToOptions,
} from './editors/behaviours/lasso-select';
export type {
  LassoSelectEditorPanelProps,
  LassoSelectFields,
  LassoSelectFormState,
  LassoSelectOptions,
} from './editors/behaviours/lasso-select';

// HoverActivateBehaviour
export { HoverActivateEditorPanel, hoverActivateFields } from './editors/behaviours/hover-activate';
export {
  optionsToForm as hoverActivateOptionsToForm,
  formToOptions as hoverActivateFormToOptions,
} from './editors/behaviours/hover-activate';
export type {
  HoverActivateEditorPanelProps,
  HoverActivateFields,
  HoverActivateFormState,
  HoverActivateOptions,
} from './editors/behaviours/hover-activate';

// HoverElementPreviewBehaviour
export { HoverElementPreviewEditorPanel, hoverElementPreviewFields } from './editors/behaviours/hover-element-preview';
export {
  optionsToForm as hoverElementPreviewOptionsToForm,
  formToOptions as hoverElementPreviewFormToOptions,
} from './editors/behaviours/hover-element-preview';
export type {
  HoverElementPreviewEditorPanelProps,
  HoverElementPreviewFields,
  HoverElementPreviewFormState,
  HoverElementPreviewOptions,
} from './editors/behaviours/hover-element-preview';

// DragNodeBehaviour
export { DragNodeEditorPanel, dragNodeFields } from './editors/behaviours/drag-node';
export {
  optionsToForm as dragNodeOptionsToForm,
  formToOptions as dragNodeFormToOptions,
} from './editors/behaviours/drag-node';
export type {
  DragNodeEditorPanelProps,
  DragNodeFields,
  DragNodeFormState,
  DragNodeOptions,
} from './editors/behaviours/drag-node';

// NodeResizeBehaviour
export { NodeResizeEditorPanel, nodeResizeFields } from './editors/behaviours/node-resize';
export {
  optionsToForm as nodeResizeOptionsToForm,
  formToOptions as nodeResizeFormToOptions,
} from './editors/behaviours/node-resize';
export type {
  NodeResizeEditorPanelProps,
  NodeResizeFields,
  NodeResizeFormState,
  NodeResizeOptions,
} from './editors/behaviours/node-resize';

// CollapseExpandBehaviour
export { CollapseExpandEditorPanel, collapseExpandFields } from './editors/behaviours/collapse-expand';
export {
  optionsToForm as collapseExpandOptionsToForm,
  formToOptions as collapseExpandFormToOptions,
} from './editors/behaviours/collapse-expand';
export type {
  CollapseExpandEditorPanelProps,
  CollapseExpandFields,
  CollapseExpandFormState,
  CollapseExpandOptions,
} from './editors/behaviours/collapse-expand';

// CreateNodeBehaviour
export { CreateNodeEditorPanel, createNodeFields } from './editors/behaviours/create-node';
export {
  optionsToForm as createNodeOptionsToForm,
  formToOptions as createNodeFormToOptions,
} from './editors/behaviours/create-node';
export type {
  CreateNodeEditorPanelProps,
  CreateNodeFields,
  CreateNodeFormState,
  CreateNodeOptions,
} from './editors/behaviours/create-node';

// DrawEdgeBehaviour
export { DrawEdgeEditorPanel, drawEdgeFields } from './editors/behaviours/draw-edge';
export {
  optionsToForm as drawEdgeOptionsToForm,
  formToOptions as drawEdgeFormToOptions,
} from './editors/behaviours/draw-edge';
export type {
  DrawEdgeEditorPanelProps,
  DrawEdgeFields,
  DrawEdgeFormState,
  DrawEdgeOptions,
} from './editors/behaviours/draw-edge';

// EraseBehaviour
export { EraseEditorPanel, eraseFields } from './editors/behaviours/erase';
export {
  optionsToForm as eraseOptionsToForm,
  formToOptions as eraseFormToOptions,
} from './editors/behaviours/erase';
export type {
  EraseEditorPanelProps,
  EraseFields,
  EraseFormState,
  EraseOptions,
} from './editors/behaviours/erase';

// ContextMenuBehaviour
export { ContextMenuEditorPanel, contextMenuFields } from './editors/behaviours/context-menu';
export {
  optionsToForm as contextMenuOptionsToForm,
  formToOptions as contextMenuFormToOptions,
} from './editors/behaviours/context-menu';
export type {
  ContextMenuEditorPanelProps,
  ContextMenuFields,
  ContextMenuFormState,
  ContextMenuOptions,
} from './editors/behaviours/context-menu';

// ColorByBehaviour
export { ColorByEditorPanel, colorByFields } from './editors/behaviours/color-by';
export {
  optionsToForm as colorByOptionsToForm,
  formToOptions as colorByFormToOptions,
} from './editors/behaviours/color-by';
export type {
  ColorByEditorPanelProps,
  ColorByFields,
  ColorByFormState,
  ColorByModeValue,
  ColorByOptions,
  ColorByScaleValue,
} from './editors/behaviours/color-by';

// ThemeBehaviour
export { ThemeEditorPanel, themeFields } from './editors/behaviours/theme';
export {
  optionsToForm as themeOptionsToForm,
  formToOptions as themeFormToOptions,
} from './editors/behaviours/theme';
export type {
  ThemeEditorPanelProps,
  ThemeFields,
  ThemeFormState,
  ThemeOptions,
} from './editors/behaviours/theme';

// FisheyeBehaviour
export { FisheyeEditorPanel, fisheyeFields } from './editors/behaviours/fisheye';
export {
  optionsToForm as fisheyeOptionsToForm,
  formToOptions as fisheyeFormToOptions,
} from './editors/behaviours/fisheye';
export type {
  FisheyeEditorPanelProps,
  FisheyeFields,
  FisheyeFormState,
  FisheyeOptions,
} from './editors/behaviours/fisheye';

// NodeCentralityBehaviour
export { NodeCentralityEditorPanel, nodeCentralityFields } from './editors/behaviours/node-centrality';
export {
  optionsToForm as nodeCentralityOptionsToForm,
  formToOptions as nodeCentralityFormToOptions,
} from './editors/behaviours/node-centrality';
export type {
  NodeCentralityEditorPanelProps,
  NodeCentralityFields,
  NodeCentralityFormState,
  NodeCentralityOptions,
} from './editors/behaviours/node-centrality';

// Content-LOD behaviours (NodeLabelLODBehaviour / EdgeLabelLODBehaviour /
// IconLODBehaviour / ImageLODBehaviour) share one option shape (a { minZoom,
// maxZoom } zoom band, plus the label behaviours' size knobs), so one editor
// serves all four — each passes its own `fields` schema. `ContentLODEditorPanel`
// is the canonical component; the per-behaviour names alias it for
// discoverability + the per-behaviour editor convention.
export {
  ContentLODEditorPanel,
  ContentLODEditorPanel as NodeLabelLODEditorPanel,
  ContentLODEditorPanel as EdgeLabelLODEditorPanel,
  ContentLODEditorPanel as IconLODEditorPanel,
  ContentLODEditorPanel as ImageLODEditorPanel,
  contentLODFields,
  nodeLabelLODFields,
  edgeLabelLODFields,
} from './editors/behaviours/content-lod';
export {
  optionsToForm as contentLODOptionsToForm,
  formToOptions as contentLODFormToOptions,
  labelLodOptionsToForm as labelLODOptionsToForm,
  labelLodFormToOptions as labelLODFormToOptions,
} from './editors/behaviours/content-lod';
export type {
  ContentLODEditorPanelProps,
  ContentLODEditorPanelProps as NodeLabelLODEditorPanelProps,
  ContentLODEditorPanelProps as EdgeLabelLODEditorPanelProps,
  ContentLODEditorPanelProps as IconLODEditorPanelProps,
  ContentLODEditorPanelProps as ImageLODEditorPanelProps,
  ContentLODFields,
  ContentLODFormState,
  ContentLODOptions,
} from './editors/behaviours/content-lod';

// EdgeLODBehaviour (thin edges below a zoom threshold)
export { EdgeLODEditorPanel, edgeLODFields } from './editors/behaviours/edge-lod';
export {
  optionsToForm as edgeLODOptionsToForm,
  formToOptions as edgeLODFormToOptions,
} from './editors/behaviours/edge-lod';
export type {
  EdgeLODEditorPanelProps,
  EdgeLODFields,
  EdgeLODFormState,
  EdgeLODKeepBy,
  EdgeLODOptions,
} from './editors/behaviours/edge-lod';

// ParallelEdgeBehaviour
export { ParallelEdgeEditorPanel, parallelEdgeFields } from './editors/behaviours/parallel-edge';
export {
  optionsToForm as parallelEdgeOptionsToForm,
  formToOptions as parallelEdgeFormToOptions,
} from './editors/behaviours/parallel-edge';
export type {
  ParallelEdgeEditorPanelProps,
  ParallelEdgeFields,
  ParallelEdgeFormState,
  ParallelEdgeOptions,
} from './editors/behaviours/parallel-edge';

// TextResolutionLODBehaviour
export { TextResolutionLODEditorPanel, textResolutionLodFields } from './editors/behaviours/text-resolution-lod';
export {
  optionsToForm as textResolutionLodOptionsToForm,
  formToOptions as textResolutionLodFormToOptions,
} from './editors/behaviours/text-resolution-lod';
export type {
  TextResolutionLODEditorPanelProps,
  TextResolutionLODFields,
  TextResolutionLODFormState,
  TextResolutionLODOptions,
} from './editors/behaviours/text-resolution-lod';

// NodeScaleLODBehaviour
export { NodeScaleLODEditorPanel, nodeScaleLodFields } from './editors/behaviours/node-scale-lod';
export {
  optionsToForm as nodeScaleLodOptionsToForm,
  formToOptions as nodeScaleLodFormToOptions,
} from './editors/behaviours/node-scale-lod';
export type {
  NodeScaleLODEditorPanelProps,
  NodeScaleLODFields,
  NodeScaleLODFormState,
  NodeScaleLODOptions,
} from './editors/behaviours/node-scale-lod';

// EdgeScaleLODBehaviour
export { EdgeScaleLODEditorPanel, edgeScaleLodFields } from './editors/behaviours/edge-scale-lod';
export {
  optionsToForm as edgeScaleLodOptionsToForm,
  formToOptions as edgeScaleLodFormToOptions,
} from './editors/behaviours/edge-scale-lod';
export type {
  EdgeScaleLODEditorPanelProps,
  EdgeScaleLODFields,
  EdgeScaleLODFormState,
  EdgeScaleLODOptions,
} from './editors/behaviours/edge-scale-lod';

// DrawGeoFeatureBehaviour
export { DrawGeoFeatureEditorPanel, drawGeoFeatureFields } from './editors/behaviours/draw-geo-feature';
export {
  optionsToForm as drawGeoFeatureOptionsToForm,
  formToOptions as drawGeoFeatureFormToOptions,
} from './editors/behaviours/draw-geo-feature';
export type {
  DrawGeoFeatureEditorPanelProps,
  DrawGeoFeatureFields,
  DrawGeoFeatureFormState,
  DrawGeoFeatureOptions,
} from './editors/behaviours/draw-geo-feature';

// MeasureBehaviour
export { MeasureEditorPanel, measureFields } from './editors/behaviours/measure';
export {
  optionsToForm as measureOptionsToForm,
  formToOptions as measureFormToOptions,
} from './editors/behaviours/measure';
export type {
  MeasureEditorPanelProps,
  MeasureFields,
  MeasureFormState,
  MeasureOptions,
} from './editors/behaviours/measure';

// AreaQueryBehaviour
export { AreaQueryEditorPanel, areaQueryFields } from './editors/behaviours/area-query';
export {
  optionsToForm as areaQueryOptionsToForm,
  formToOptions as areaQueryFormToOptions,
} from './editors/behaviours/area-query';
export type {
  AreaQueryEditorPanelProps,
  AreaQueryFields,
  AreaQueryFormState,
  AreaQueryOptions,
} from './editors/behaviours/area-query';

// TrackingBehaviour
export { TrackingEditorPanel, trackingFields } from './editors/behaviours/tracking';
export {
  optionsToForm as trackingOptionsToForm,
  formToOptions as trackingFormToOptions,
} from './editors/behaviours/tracking';
export type {
  TrackingEditorPanelProps,
  TrackingFields,
  TrackingFormState,
  TrackingOptions,
} from './editors/behaviours/tracking';

// GeoFeaturesLayer
export { GeoFeaturesLayerEditorPanel, geoFeaturesLayerFields } from './editors/layers/geo-features-layer';
export {
  optionsToForm as geoFeaturesLayerOptionsToForm,
  formToOptions as geoFeaturesLayerFormToOptions,
} from './editors/layers/geo-features-layer';
export type {
  GeoFeaturesLayerEditorPanelProps,
  GeoFeaturesLayerFields,
  GeoFeaturesLayerFormState,
  GeoFeaturesLayerOptions,
} from './editors/layers/geo-features-layer';

// TrailsLayer
export { TrailsLayerEditorPanel, trailsLayerFields } from './editors/layers/trails-layer';
export {
  optionsToForm as trailsLayerOptionsToForm,
  formToOptions as trailsLayerFormToOptions,
} from './editors/layers/trails-layer';
export type {
  TrailsLayerEditorPanelProps,
  TrailsLayerFields,
  TrailsLayerFormState,
  TrailsLayerOptions,
} from './editors/layers/trails-layer';

// LanesLayer
export { LanesLayerEditorPanel, lanesLayerFields } from './editors/layers/lanes-layer';
export {
  optionsToForm as lanesLayerOptionsToForm,
  formToOptions as lanesLayerFormToOptions,
} from './editors/layers/lanes-layer';
export type {
  LanesLayerEditorPanelProps,
  LanesLayerFields,
  LanesLayerFormState,
  LanesLayerOptions,
} from './editors/layers/lanes-layer';

// LabelCollisionBehaviour
export { LabelCollisionEditorPanel, labelCollisionFields } from './editors/behaviours/label-collision';
export {
  optionsToForm as labelCollisionOptionsToForm,
  formToOptions as labelCollisionFormToOptions,
} from './editors/behaviours/label-collision';
export type {
  LabelCollisionEditorPanelProps,
  LabelCollisionFields,
  LabelCollisionFormState,
  LabelCollisionOptions,
} from './editors/behaviours/label-collision';

// MiniMapLayer
export { MiniMapLayerEditorPanel, miniMapLayerFields } from './editors/layers/minimap-layer';
export {
  optionsToForm as miniMapLayerOptionsToForm,
  formToOptions as miniMapLayerFormToOptions,
} from './editors/layers/minimap-layer';
export type {
  MiniMapLayerEditorPanelProps,
  MiniMapLayerFields,
  MiniMapLayerFormState,
  MiniMapLayerOptions,
} from './editors/layers/minimap-layer';

// GraphLegendLayer
export { GraphLegendLayerEditorPanel, graphLegendLayerFields } from './editors/layers/graph-legend-layer';
export {
  optionsToForm as graphLegendLayerOptionsToForm,
  formToOptions as graphLegendLayerFormToOptions,
} from './editors/layers/graph-legend-layer';
export type {
  GraphLegendLayerEditorPanelProps,
  GraphLegendLayerFields,
  GraphLegendLayerFormState,
  GraphLegendLayerOptions,
} from './editors/layers/graph-legend-layer';

// D3ForceLayout
export { D3ForceLayoutEditorPanel, d3ForceLayoutFields } from './editors/layouts/d3-force-layout';
export {
  optionsToForm as d3ForceLayoutOptionsToForm,
  formToOptions as d3ForceLayoutFormToOptions,
} from './editors/layouts/d3-force-layout';
export type {
  D3ForceLayoutEditorPanelProps,
  D3ForceLayoutFields,
  D3ForceLayoutFormState,
  D3ForceLayoutOptions,
} from './editors/layouts/d3-force-layout';

// ElkLayout
export { ElkLayoutEditorPanel, elkLayoutFields } from './editors/layouts/elk-layout';
export {
  optionsToForm as elkLayoutOptionsToForm,
  formToOptions as elkLayoutFormToOptions,
} from './editors/layouts/elk-layout';
export type {
  ElkLayoutEditorPanelProps,
  ElkLayoutFields,
  ElkLayoutFormState,
  ElkLayoutOptions,
} from './editors/layouts/elk-layout';

// D3HierarchyLayout
export { D3HierarchyLayoutEditorPanel, d3HierarchyLayoutFields } from './editors/layouts/d3-hierarchy-layout';
export {
  optionsToForm as d3HierarchyLayoutOptionsToForm,
  formToOptions as d3HierarchyLayoutFormToOptions,
} from './editors/layouts/d3-hierarchy-layout';
export type {
  D3HierarchyLayoutEditorPanelProps,
  D3HierarchyLayoutFields,
  D3HierarchyLayoutFormState,
  D3HierarchyLayoutOptions,
} from './editors/layouts/d3-hierarchy-layout';

// D3SankeyLayout
export { D3SankeyLayoutEditorPanel, d3SankeyLayoutFields } from './editors/layouts/d3-sankey-layout';
export {
  optionsToForm as d3SankeyLayoutOptionsToForm,
  formToOptions as d3SankeyLayoutFormToOptions,
} from './editors/layouts/d3-sankey-layout';
export type {
  D3SankeyLayoutEditorPanelProps,
  D3SankeyLayoutFields,
  D3SankeyLayoutFormState,
  D3SankeyLayoutOptions,
} from './editors/layouts/d3-sankey-layout';

// DensityContourFillLayer
export { DensityContourFillLayerEditorPanel, densityContourFillLayerFields } from './editors/layers/density-contour-fill-layer';
export {
  optionsToForm as densityContourFillLayerOptionsToForm,
  formToOptions as densityContourFillLayerFormToOptions,
} from './editors/layers/density-contour-fill-layer';
export type {
  DensityContourFillLayerEditorPanelProps,
  DensityContourFillLayerFields,
  DensityContourFillLayerFormState,
  DensityContourFillLayerOptions,
} from './editors/layers/density-contour-fill-layer';

// DensityContourStrokeLayer
export { DensityContourStrokeLayerEditorPanel, densityContourStrokeLayerFields } from './editors/layers/density-contour-stroke-layer';
export {
  optionsToForm as densityContourStrokeLayerOptionsToForm,
  formToOptions as densityContourStrokeLayerFormToOptions,
} from './editors/layers/density-contour-stroke-layer';
export type {
  DensityContourStrokeLayerEditorPanelProps,
  DensityContourStrokeLayerFields,
  DensityContourStrokeLayerFormState,
  DensityContourStrokeLayerOptions,
} from './editors/layers/density-contour-stroke-layer';

// BubbleSetsLayer
export { BubbleSetsLayerEditorPanel, bubbleSetsLayerFields } from './editors/layers/bubble-sets-layer';
export {
  optionsToForm as bubbleSetsLayerOptionsToForm,
  formToOptions as bubbleSetsLayerFormToOptions,
} from './editors/layers/bubble-sets-layer';
export type {
  BubbleSetsLayerEditorPanelProps,
  BubbleSetsLayerFields,
  BubbleSetsLayerFormState,
  BubbleSetsLayerOptions,
} from './editors/layers/bubble-sets-layer';

// MapLayer
export { MapLayerEditorPanel, mapLayerFields } from './editors/layers/map-layer';
export {
  optionsToForm as mapLayerOptionsToForm,
  formToOptions as mapLayerFormToOptions,
} from './editors/layers/map-layer';
export type {
  MapLayerEditorPanelProps,
  MapLayerFields,
  MapLayerFormState,
  MapLayerOptions,
} from './editors/layers/map-layer';
export {
  optionsToForm as geometricLayoutOptionsToForm,
  formToOptions as geometricLayoutFormToOptions,
} from './editors/layouts/geometric-layout';
export type {
  GeometricLayoutEditorPanelProps,
  GeometricLayoutFields,
  GeometricLayoutFormState,
  GeometricLayoutOptions,
  GeometricLayoutMode,
} from './editors/layouts/geometric-layout';

// ═══════════════════════════════════════════════════════════════════════════
// Views
// ═══════════════════════════════════════════════════════════════════════════

// ─── Preview cards ───────────────────────────────────────────────────────
// Presentational node / edge hover-preview cards — engine-agnostic props-in UI
// (only `@invana/ui` chrome). A turnkey (e.g. canvas-react `<HoverElementPreviewBehaviour>`)
// owns positioning + interactivity and renders these as content.
export { NodePreviewCard, EdgePreviewCard } from './view-panels/preview-cards';
export type {
  NodePreviewCardProps,
  EdgePreviewCardProps,
  PreviewCardRow,
} from './view-panels/preview-cards';

// ─── Layers panel ──────────────────────────────────────────────────────────
// Photoshop-style canvas Layers browser over a live `GraphCanvas` — layer
// visibility eyes + the Graph layer's nodes/edges grouped by type with per-
// element Hide/Show. Engine-bound (takes a live canvas) but import-clean
// (`@invana/graph` types only, `@invana/ui` chrome). See its module header.
export { LayersViewPanel } from './view-panels/layers';
export type { LayersViewPanelProps } from './view-panels/layers';

// ─── Filter ──────────────────────────────────────────────────────────────────
// Rules on node fields (`airport.routes > 40`, `country.iso = IE`), and a Dim |
// Hide switch for the nodes that do not match — the graph layer's `filter`
// option, saved with the board, written through the `graph.filter*` commands.
export { FilterViewPanel } from './view-panels/filter';
export type { FilterViewPanelProps } from './view-panels/filter';

// ─── Hidden elements ─────────────────────────────────────────────────────────
// A live list of the elements explicitly hidden on a `GraphCanvas`, with per-item
// + "Show all" restore — the companion to `LayersViewPanel` (which hides) and to
// `GraphContextMenu`'s Hide action. Engine-bound (takes a live canvas) but
// import-clean (`@invana/graph` types only, `@invana/ui` chrome).
export { HiddenViewPanel } from './view-panels/hidden';
export type { HiddenViewPanelProps } from './view-panels/hidden';

// ─── Find in canvas ──────────────────────────────────────────────────────────
// A structured search over a `GraphCanvas`: AND-combined field filters (id /
// label / any property, contains / equals) → a live list of matching nodes and
// edges; a result click **focuses + selects** it (non-destructive locate, never a
// hide). Engine-bound (takes a live canvas), import-clean (`@invana/graph` types
// only, `@invana/ui` + `@invana/forms` chrome).
export { PinnedViewPanel } from './view-panels/pinned';
export type { PinnedViewPanelProps } from './view-panels/pinned';
export { TemplateListViewPanel, templateRows } from './view-panels/template-list';
export type { TemplateListViewPanelProps, TemplateRow } from './view-panels/template-list';
export { FindInCanvasViewPanel } from './view-panels/find-in-canvas';
export type { FindInCanvasViewPanelProps } from './view-panels/find-in-canvas';

// ─── Selection ───────────────────────────────────────────────────────────────
// A live list of what is currently selected on a `GraphCanvas`, split into Nodes
// and Edges. Reads the **kernel** selection set (`view.interaction.selection`,
// D11) via `useStore` and resolves each id against the graph layer for its kind /
// name / swatch; per-row focus + deselect, header clear + hide-selected, all
// written through `ClickSelectBehaviour` (which owns the selection visuals).
// Engine-bound (takes a live canvas), import-clean (`@invana/graph` types only,
// `@invana/ui` chrome).
export { SelectionViewPanel } from './view-panels/selection';
export type { SelectionViewPanelProps } from './view-panels/selection';

// ─── Playbook + history ──────────────────────────────────────────────────────
// The canvas's script and record as panels (RFC
// feat-2026-09-28-an-analysis-cannot-be-recorded-or-replayed, F35 / F36).
// `PlaybookViewPanel`: steps, narration, ◀ Previous / Next ▶, jump, Save as step,
// Copy JSON — over `usePlaybook`. `HistoryViewPanel`: applied entries newest
// first with actor / step / streamed badges and a data summary, an actor filter,
// Undo / Redo — over `useHistoryEntries` + `history.entryData`. Both resolve the
// canvas from context or an optional `canvas` prop. `PlaybookPresenter` (F20) and
// `PlaybookStepper`: the same playbook presented, as the kit's `Presenter` and
// `StepperControls` over `usePlaybookStepper` (the kit's `Stepper` over
// `canvas.playbook`); steps only, no authoring.
export { PlaybookViewPanel, PlaybookPresenter, PlaybookStepper, usePlaybookStepper } from './view-panels/playbook';
export type {
  PlaybookViewPanelProps,
  PlaybookPresenterProps,
  PlaybookStepperProps,
  UsePlaybookStepperOptions,
} from './view-panels/playbook';
// Layout presets: the cards, the active preset's options, and the panel that
// holds both — the Layout popover's body (`layout-presets` widget).
export {
  LayoutPresetsViewPanel,
  LayoutPresetPicker,
  LayoutPresetOptions,
  LayoutPresetReset,
  LayoutPresetThumbnail,
  hasOverrides,
  DEFAULT_LAYOUT_PRESET_CARDS,
  DEFAULT_LAYOUT_PRESET_DEFAULTS,
  DEFAULT_LAYOUT_PRESET_OPTIONS,
} from './view-panels/layout-presets';
export type {
  LayoutPresetsViewPanelProps,
  LayoutPresetPickerProps,
  LayoutPresetOptionsProps,
  LayoutPresetResetProps,
  LayoutPresetThumbnailProps,
  LayoutPresetCard,
  LayoutPresetChoice,
  LayoutPresetOption,
  LayoutPresetPicture,
  LayoutPresetValue,
} from './view-panels/layout-presets';
// What the colours on the board mean, with live counts per type.
// ─── The board, context menu first ───────────────────────────────────────
// The mode picker (`app.mode`, from canvas-react's `<AppModes>`), the panel
// rail and its one floating panel (`app.panel`), the Layout card at the
// pointer (`app.layoutPresets`), the view dock's zoom field, and the board's
// right-click menus with their headers and per-mode entries.
export {
  AppModePicker,
  PointerTools,
  HAND_TOOL,
  POINTER_SELECT_OPTIONS,
  APP_PANEL_COMMAND,
  AppLayoutPopover,
  APP_LAYOUT_COMMAND,
  ZoomField,
  // The board as one component, and its presets for a host that composes its own.
  ExplorerApp,
  EXPLORER_MENUS,
  defaultExplorerPanels,
  GRAPH_COLLAPSE_COMMAND,
  GRAPH_EXPAND_COMMAND,
  newElementId,
  openAppPanel,
  openElementEditor,
  ANNOTATE_TOOL_KEYS,
  ANNOTATE_TOOLS,
  EXPLORER_CENTRALITY,
  APP_DOCK,
  APP_EDGE,
  EXPLORER_DOCK_ITEMS,
  EXPLORER_IDS,
  EXPLORER_SHORTCUTS,
  EXPLORER_LAYOUT_PRESETS,
  EXPLORER_MODES,
  EXPLORER_ROW_ITEMS,
  EXPLORER_VIEW_ROW_ITEMS,
  explorerConfig,
  VIEW_MODES,
  WORK_MODES,
} from './apps';
export type {
  AppModePickerProps,
  PointerToolsProps,
  PointerSelectOption,
  ZoomFieldProps,
  DefaultExplorerPanelsOptions,
  ExplorerLayoutRun,
  ExplorerInspect,
  ExplorerPolicies,
  ExplorerAppProps,
} from './apps';
// The node-template designer: the types on the left, the Template panel on the right.
export { DesignerApp, DESIGNER_APP, DESIGNER_FLOATING } from './apps';
export type { DesignerAppProps } from './apps';
export {
  LaneMapApp,
  LANE_CARD,
  LANE_CARD_STRUCTURE,
  LANE_MAP_EDGE_STYLE,
  LANE_MAP_LAYER,
  LANE_MAP_LAYOUT,
  LANE_MAP_NODE_TYPES,
  laneMapConfig,
} from './apps';
export type { LaneMapAppProps, LaneMapEdge, LaneMapLegendKey, LaneMapNode } from './apps';
// The schema (ER) board: frames of types, ELK, Detail levels as config patches,
// connect with the host's veto. `detailConfig` / `useDetailTemplates` are the
// Detail mechanism any board reuses.
export {
  ModellerApp,
  detailConfig,
  useDetailTemplates,
  renderSchemaEdge,
  renderSchemaNode,
  MODELLER_CONFIG,
  MODELLER_MENUS,
  MODELLER_DETAIL_COMMAND,
  MODELLER_NODE_TOOL_ITEM,
  MODELLER_LENS,
  MODELLER_LENS_HIDDEN_EDGE,
  MODELLER_LENS_LAYOUT,
  MODELLER_LENS_LOOP_EDGE,
  MODELLER_LENS_NODE,
  MODELLER_CONNECT_TOOL_ITEM,
  MODELLER_STAGED_COMMAND,
  MODELLER_ADD_TYPE_COMMAND,
  MODELLER_MODES,
  MODELLER_WORK_MODES,
  MODELLER_LAYOUT_PRESETS,
  SCHEMA_DEFAULT_ICON,
  TYPE_ICONS,
  TYPE_ICON_FALLBACK,
  TYPE_ICON_SET,
  typeIconId,
  type TypeIcon,
  SCHEMA_DETAIL,
  SCHEMA_FRAME_EMPTY_TYPE,
  MODELLER_CONNECT_END_STATE,
  SCHEMA_FRAME_TYPE,
  SCHEMA_LAYER,
  SCHEMA_WILDCARD,
} from './apps';
export type {
  ModellerCard,
  ModellerConnect,
  ModellerPendingConnect,
  ModellerAddType,
  ModellerIconPicker,
  ModellerPlaced,
  ModellerRailSlot,
  ModellerChangesSlot,
  ModellerSummary,
  ModellerVariant,
  ModellerAppProps,
  ModellerSelection,
  DetailConfigOptions,
  DetailStructureBuilder,
  DetailTemplates,
  DetailTemplatesState,
  UseDetailTemplatesOptions,
  SchemaEdgeData,
  SchemaDetailLevel,
} from './apps';
// The DAG board: left to right, columns seeded, tones and a legend strip, or a
// host's own templates with Detail levels; connect with the host's veto.
export {
  VisualiserApp,
  DagLegend,
  VISUALISER_CONFIG,
  DAG_LAYER,
  DAG_LAYOUT,
  DAG_TONES,
  dagEdgeStyle,
  dagNodeStyle,
} from './apps';
export type {
  VisualiserAppProps,
  VisualiserConnect,
  VisualiserSelection,
  DagLegendKey,
  DagLegendProps,
  DagLegendSpec,
  DagEdgeData,
  DagNodeData,
  DagTones,
} from './apps';
// The app's right-click menus — item lists merged by key; a menu adds `args.target`.
export { AppContextMenus, appMenuRows, HiddenStatus, newestUndoableId, useElementCommands } from './menus';

// Expand · Collapse — the host's ExpandSource contract and the board's side of it.
export {
  EXPAND_PAGE_SIZE,
  ExpandController,
  ExpandLedger,
  ExpandStatus,
  expandMenuSlots,
  memoryExpandSource,
  newRecords,
  useExpand,
} from './expand';
export type {
  CollapsePlan,
  ExpandAsk,
  ExpandControllerOptions,
  ExpandDirection,
  ExpandOption,
  ExpandOptionsState,
  ExpandPage,
  ExpandRequest,
  ExpandSource,
  ExpandStatusState,
  GraphView,
  UseExpandOptions,
  UseExpandResult,
} from './expand';
export type { AppContextMenusProps, AppMenus, AppMenuSlot, HiddenStatusProps } from './menus';
export type { MenuHeader } from './components/MenuItemList';
export { ExportViewPanel, exportGraphData } from './view-panels/export';
export type { ExportViewPanelProps, ExportedData, ExportedNode, ExportedEdge } from './view-panels/export';
export { useLayoutPresetCards } from './toolbar/chromeWidgets';
export { CanvasLegend, LegendViewPanel, useLegendTally } from './view-panels/legend';
export type {
  CanvasLegendEntry,
  CanvasLegendMarks,
  CanvasLegendProps,
  CanvasLegendSection,
  LegendTallyRow,
  LegendTallySpec,
  LegendViewPanelProps,
} from './view-panels/legend';
// A tickable tree over the canvas — hides and shows the nodes its rows name, bridging the gaps.
export { BRIDGE_KEY, TreeFilterPanel, bridgeEdges, hiddenNodeIds, isBridgeEdge } from './view-panels/tree-filter';
export type { BridgeData, TreeFilterGroup, TreeFilterItem, TreeFilterPanelProps } from './view-panels/tree-filter';
export { AnnotationsViewPanel } from './view-panels/annotations';
export type { AnnotationsViewPanelProps } from './view-panels/annotations';
// Annotations on the board — drawn in the graph; the provider, the HTML overlay for writing, and the shape a host maps its rows onto.
export {
  ANNOTATION_TOKEN,
  AnnotationsOverlay,
  AnnotationsProvider,
  DEFAULT_ANNOTATION_VIEW,
  annotationIdOf,
  useAnnotations,
  useAnnotationsOptional,
  whereOf,
} from './apps';
export type {
  AnnotationActor,
  AnnotationAuthorRef,
  AnnotationDraft,
  AnnotationHideKey,
  AnnotationKind,
  AnnotationPatch,
  AnnotationRecordRef,
  AnnotationsContextValue,
  AnnotationsOverlayProps,
  AnnotationsPanelView,
  AnnotationsProviderProps,
  AnnotationView,
  Annotation,
} from './apps';
export { HistoryViewPanel } from './view-panels/history';
export type { HistoryViewPanelProps } from './view-panels/history';

// ─── Element ─────────────────────────────────────────────────────────────────
// One drawn element, node or relationship. `ElementViewPanel` shows the element
// the user **clicked** (`ClickInspectBehaviour`, or an explicit `elementId`) —
// identity, ends, `data` properties, state, Focus — and, when `editable`, swaps
// in its `ElementEditorPanel` on *Edit* or `editElement` from a menu or a drawing
// tool. Deliberately NOT the selection: a selection holds many elements, this
// panel has room for one; `SelectionViewPanel` answers what is selected.
export {
  ElementViewPanel,
  ElementCard,
  ElementPopover,
  editElement,
  elementKey,
  isEditingNewElement,
  stopEditingElement,
  useElementEditing,
  useElementPanel,
} from './view-panels/element';
export type { ElementCardProps, ElementCardSize, ElementPopoverProps, ElementEdit, ElementFooter, ElementPanelState, ElementTarget, ElementViewPanelProps, UseElementPanelOptions } from './view-panels/element';

// Unsaved changes: the rail's Changes panel over `UnsavedChangesBehaviour` —
// added · edited · deleted, each revertible, Discard all · Save; Save runs the
// host's `unsaved.save` command. The rail badge reads `unsaved.count`.
export { ChangesViewPanel, ChangesCount, UNSAVED_SAVE_COMMAND } from './view-panels/changes';
export type { ChangesViewPanelProps } from './view-panels/changes';

// ─── Change steps ────────────────────────────────────────────────────────────
// What was done, as steps, each taken back on its own: `ChangeStepsViewPanel`
// draws any list (a host's draft), `BoardChangesViewPanel` the board's own over
// `canvas.history` (Explorer's Changes while exploring).
export { BoardChangesViewPanel, ChangeStepsViewPanel } from './view-panels/change-steps';
export type { BoardChangesViewPanelProps, ChangeStep, ChangeStepsViewPanelProps } from './view-panels/change-steps';

// ─── Per-type styling ────────────────────────────────────────────────────────
// Colour · label key · size/width for every node/edge **type the canvas is
// painting**, read reactively from `useDerivedSchema`. Controlled for
// persistence — a whole serialisable `TypeStylingPatch` out of `onChange`, which
// the host stores — and live for painting: the panel applies the patch itself as
// template field resolvers (`apply`, on by default), so later-arriving nodes are
// styled too. Distinct from the `editors/` style surfaces, which edit one
// element or one style object.
export { StylingViewPanel } from './view-panels/styling';
export type {
  StylingViewPanelProps,
  TypeStylingPatch,
  NodeTypeStyling,
  EdgeTypeStyling,
} from './view-panels/styling';

// ─── Canvas snapshots ─────────────────────────────────────────────────────────
// The saved snapshots of a canvas as a timeline — grouped by day, newest first,
// with a thumbnail, what changed, and a restore action per row. Presentational:
// the host supplies the rows and `onRestore` (a snapshot is a host record, not
// canvas state), and mounts its own lazily-loaded thumbnail through
// `renderThumbnail`. canvas-ui draws the timeline; it does not persist snapshots.
export { CanvasSnapshotsViewPanel } from './view-panels/canvas-snapshots';
export type {
  CanvasSnapshot,
  CanvasSnapshotEvents,
  CanvasSnapshotMessages,
  CanvasSnapshotsViewPanelProps,
} from './view-panels/canvas-snapshots';

// ─── Schema view ─────────────────────────────────────────────────────────────
// The graph's *schema* (its node/edge types + connectivity), derived live from a
// source `GraphCanvas` and rendered by `SchemaViewPanel` as an interactive metagraph
// in a nested engine instance — simple discs or composite ER **table** cards, with
// a top `SchemaToolbar` (nodes · layout · edges · fit). Engine-bound (takes a live
// canvas). The `deriveSchema` core + `useDerivedSchema` hook are reusable standalone.
export {
  SchemaViewPanel,
  SCHEMA_METAGRAPH_LAYER_ID,
  useDerivedSchema,
  deriveSchema,
  schemaSignature,
  schemaToMetaGraph,
  typeColor,
  defaultNodeTypeOf,
  defaultEdgeTypeOf,
} from './view-panels/schema';
export type {
  SchemaViewPanelProps,
  SchemaViewPanelBaseProps,
  UseDerivedSchemaOptions,
  GraphSchema,
  SchemaNodeType,
  SchemaEdgeType,
  SchemaEdgeConnection,
  SchemaProperty,
  SchemaMetaGraphOptions,
  DeriveSchemaOptions,
  SchemaNodeMode,
  SchemaEdgeRouting,
} from './view-panels/schema';

// ═══════════════════════════════════════════════════════════════════════════
// Shared
// ═══════════════════════════════════════════════════════════════════════════
// Colour swatch palette shared across editors, and the `0xRRGGBB` ↔ `#rrggbb`
// helpers that bridge engine colours and the design-kit colour swatch.
export { COLOR_PRESETS } from './shared/colors';
export { numberToHex, hexToNumber } from './shared/color';
// An `iconSet` for `GraphLayerOptions` built from Lucide components — rendered to
// SVG markup once, so the config that carries it is plain JSON.
export { iconSetFromLucide } from './shared/iconSet';

// ═══════════════════════════════════════════════════════════════════════════
// Application UI (moved from @invana/canvas-react)
// ═══════════════════════════════════════════════════════════════════════════
// Toolbars — the UI projection of `definition.toolbars` (declare
// panels with canvas-react's headless `<Toolbar>`; GraphCanvasApp mounts this).
export {
  Toolbars,
  HeaderToolbars,
  RegionToolbars,
  hasRegionToolbars,
  ToolbarItems,
  useToolbarItems,
  DEFAULT_TOOLBAR_ICONS,
  DEFAULT_TOOLBAR_WIDGETS,
  CHROME_TOOLBAR_WIDGETS,
  PlaybookPresentButton,
  controlWidgetOptionsSpecs,
  defineToolbarItems,
  TOOLBAR_ITEM_CATALOG,
  resolveToolbarItem,
  catalogItems,
  CANVAS_TOOLBAR_ITEMS,
  EDGE_TYPE_TOOLBAR_ITEMS,
  EDIT_TOOLBAR_ITEMS,
  EXPLORER_TOOLBAR_ITEMS,
  GRAPH_TOOLBAR_ITEMS,
  GRID_TOOLBAR_ITEMS,
  HISTORY_TOOLBAR_ITEMS,
  INPUT_TOOLBAR_ITEMS,
  LAYOUT_TOOLBAR_ITEMS,
  MODELLER_TOOLBAR_ITEMS,
  NAVIGATION_TOOLBAR_ITEMS,
  PAN_TOOLBAR_ITEMS,
  PAN_PAD_TOOLBAR_ITEMS,
  SELECT_MODE_TOOLBAR_ITEMS,
  THEME_TOOLBAR_ITEMS,
  VIEW_TOOLBAR_ITEMS,
  ZOOM_TOOLBAR_ITEMS,
  ZOOM_LEVEL_TOOLBAR_ITEMS,
  CanvasDensityProvider,
  DENSITY_ORDER,
  boardDensity,
  itemsAtDensity,
  showsAtDensity,
  useCanvasDensity,
  type BoardDensityInput,
  type CanvasDensityProviderProps,
  type ToolbarsProps,
  type HeaderToolbarsProps,
  type HeaderRegion,
  type RegionToolbarsProps,
  type ToolbarRow,
  type ToolbarItemsProps,
  type UseToolbarItemsOptions,
  type ToolbarWidget,
  type ToolbarWidgetProps,
  type PlaybookPresentButtonProps,
  type ToolbarWidgetOptionsSpec,
  type ToolHint,
  type ToolHintOptions,
  type AuthoredToolbarItemSpec,
  type ToolbarCommandName,
} from './toolbar';

// App registry — the names an app's JSON can use (panel components, icons,
// widgets), one per app via `GraphCanvasApp`'s `panels` / `icons` / `widgets`,
// merged over the built-in catalogs; `commands` go on the canvas. `AppPanel`
// draws one `PanelSpec` from it.
export { AppRegistryProvider, useAppRegistry, useRegisterCommands, AppPanel, PANEL_CATALOG } from './registry';
export type {
  AppCommand,
  AppRegistry,
  AppRegistryProviderProps,
  PanelComponent,
  PanelComponentProps,
  AppPanelProps,
} from './registry';

// The pixels: the `GraphCanvasApp` shell, assembled toolbars, dumb building-block
// components, context menus, and the two turnkey UI hooks. All built on
// `@invana/canvas-react`'s headless hooks/context.

// ─── App (batteries-included composition) ────────────────────────────────────
export { GraphCanvasApp, CanvasThemeSync, graphCanvasAppBaseConfig, graphCanvasAppLayoutPresets } from './shell';
// The engine half on its own (rfc:feat-2026-10-05-graph-canvas-app-engine-is-welded-to-its-layout):
// a root that owns + scopes the engine, and a surface that draws it — for hosts
// that lay the canvas out themselves, such as a board panel.
export { GraphCanvasAppRoot, GraphCanvasAppSurface, useGraphCanvasApp, useAppSpec, mergeAppSpec } from './shell';
export type { AppSpec, AppLayout, AppLeft, PanelEntry, RegionToolbar } from './shell';
export type { CanvasThemeSyncProps } from './shell';
export type {
  GraphCanvasAppRootProps,
  GraphCanvasAppSurfaceProps,
  GraphCanvasAppProps,
  GraphCanvasAppControlContext,
  GraphCanvasAppSectionOptions,
  RegionSlot,
  ThemeKind,
  BottomSpan,
  GraphCanvasAppHeaderOptions,
  GraphCanvasAppFooterOptions,
} from './shell';

// ─── Toolbars ──────────────────────────────────────────────────────────────
// `CanvasControlsToolbar` self-wires from context (React Flow's `<Controls>`);
// `GraphToolbar` is a turnkey layout/select/clear bar. Toolbar components carry
// the `*Toolbar` suffix.
export {
  CanvasControlsToolbar,
  SchemaToolbar,
  GraphToolbar,
  GraphControlsToolbar,
  GraphControlsToolbarLite,
  HistoryToolbar,
  EditToolbar,
  ViewToolbar,
  GridToolbar,
  GraphLayoutToolbar,
  ModellerToolbar,
  ExportImageToolbar,
  ExportStateToolbar,
  GeoToolsToolbar,
  ClearCanvasToolbar,
  ThemeToggle,
  MiniMapToggleButton,
  DevInfoToggleButton,
} from './toolbars';
export type {
  CanvasControlsToolbarProps,
  SchemaToolbarProps,
  SchemaToolbarSections,
  GraphToolbarProps,
  GraphControlsToolbarProps,
  GraphControlsSections,
  HistoryToolbarProps,
  EditToolbarProps,
  ViewToolbarProps,
  GridToolbarProps,
  GraphLayoutToolbarProps,
  ModellerToolbarProps,
  ExportImageToolbarProps,
  ExportImageFormatKey,
  ExportStateToolbarProps,
  GeoToolsToolbarProps,
  ClearCanvasToolbarProps,
  ThemeToggleProps,
  MiniMapToggleButtonProps,
  DevInfoToggleButtonProps,
} from './toolbars';

// ─── Hooks (UI-only turnkey) ─────────────────────────────────────────────────
// `useSidePanels` — an activity-bar controller for `GraphCanvasApp` side panels:
// pass panel descriptors, get the shared toolbar `items` + the active panel's
// `region` (one panel docked at a time). Keeps the shell panel-agnostic.
export { useSidePanels } from './hooks';
export type { SidePanelDef, UseSidePanelsOptions, UseSidePanelsResult } from './hooks';

// ─── UI components (building blocks) ───────────────────────────────────────
// The toolbar layer is data-driven: the `ToolbarControls` renderer compiles
// `ToolbarControl[]` (from the builder hooks) straight to `@invana/ui` chrome — no
// per-control wrapper components. `Panel` positions overlays; `Tooltipped` is
// the shared tooltip helper; the rest are standalone panels.
export {
  Panel,
  ToolbarControls,
  applyIconOverrides,
  Tooltipped,
  ExportImagePanel,
  EXPORT_IMAGE_FORMAT_OPTIONS,
  EXPORT_IMAGE_AREA_OPTIONS,
  EXPORT_IMAGE_BACKGROUND_OPTIONS,
  EXPORT_IMAGE_SCALE_OPTIONS,
  EXPORT_IMAGE_RATIO_OPTIONS,
  ExportStatePanel,
  CanvasMessageBar,
  RendererCapabilityBanner,
  GraphStatusBar,
  MessageStatus,
  RendererStatus,
  ViewStatus,
  ElementEditorPanel,
  DetailCard,
  PropertyDetailView,
  EdgeEndpoints,
  defaultPropertyRenderers,
  resolvePropertyRenderer,
  renderPropertyValue,
  isSafeHref,
  isImageUrl,
  ContextMenuOverlay,
  MenuItemList,
  HoverElementPreviewCard,
  CanvasSettingsBrowser,
  InlineNameField,
} from './components';
export type {
  PanelProps,
  PanelPosition,
  CanvasSettingsBrowserProps,
  SettingsEditorDescriptor,
  SettingsEditorContext,
  // `CanvasSettingsBrowser`'s section shape — aliased to avoid colliding with the
  // `CanvasSettingsEditorPanel` `SettingsSection` exported above.
  SettingsSection as CanvasSettingsBrowserSection,
  ToolbarControlsProps,
  ToolbarControl,
  ToolbarButtonControl,
  ToolbarToggleControl,
  ToolbarSelectControl,
  ToolbarLinkControl,
  ToolbarDividerControl,
  ToolbarCustomControl,
  TooltippedProps,
  TooltipSide,
  ExportImagePanelProps,
  ExportImagePanelValue,
  ExportImagePanelOption,
  ExportImageAreaKey,
  ExportStatePanelProps,
  CanvasMessageBarProps,
  RendererCapabilities,
  RendererCapabilityBannerProps,
  GraphStatusBarProps,
  ElementEditorPanelProps,
  ElementEditorValues,
  ElementSchemaKey,
  ElementTypeSchema,
  DetailCardProps,
  DetailRow,
  PropertyDetailViewProps,
  EdgeEndpointsProps,
  EdgeEndpoint,
  PropertyRenderer,
  PropertyRenderContext,
  PropertyKind,
  ContextMenuOverlayProps,
  MenuItemListProps,
  HoverElementPreviewCardProps,
  InlineNameFieldProps,
  InlineNameFieldRect,
  ToolbarIcon,
} from './components';

// ─── Context menus ───────────────────────────────────────────────────────────
// `GraphContextMenu` — the standard, zero-config right-click menu (node + edge:
// Focus · Select · Hide/Show), the menu equivalent of the default settings panel.
// Beneath it, the target-scoped primitives — one per target (node / edge /
// background), each wiring a `ContextMenuBehaviour` + `ContextMenuOverlay`; pass an
// `items` builder when the standard set doesn't fit. Compose freely.
export {
  GraphContextMenu,
  GraphNodeContextMenu,
  GraphEdgeContextMenu,
  GraphBackgroundContextMenu,
  commandMenuItems,
  useCommandMenuItems,
  CommandPalette,
} from './menus';
export type {
  GraphContextMenuProps,
  GraphNodeContextMenuProps,
  GraphNodeMenuContext,
  GraphEdgeContextMenuProps,
  GraphEdgeMenuContext,
  GraphBackgroundContextMenuProps,
  GraphBackgroundMenuContext,
  GraphContextMenuCommonProps,
  GraphContextMenuContext,
  GraphTargetMenuContext,
  CommandMenuRef,
  CommandMenuItemsOptions,
  CommandPaletteProps,
  CommandPaletteShortcut,
} from './menus';

// The hover-preview **behaviour** is headless and lives in `@invana/canvas-react`
// (`HoverElementPreviewBehaviour`). This package contributes only the **card** it
// renders — `HoverElementPreviewCard` (exported above). Wire it in as a render-
// prop: `<HoverElementPreviewBehaviour renderCard={(s) => <HoverElementPreviewCard card={s.card} />} />`.

// The turnkey minimap / dev-overlay toggles are now single self-wiring button
// components — `MiniMapToggleButton` / `DevInfoToggleButton` in `./toolbars`
// (each renders its own screen-fixed layer from wherever it's dropped), so there
// is no separate `useMiniMap` / `useDevTool` hook to place a `.layer` node.
export { TemplateViewPanel } from './view-panels/template';
export type { TemplateSave, TemplateViewPanelProps } from './view-panels/template';
