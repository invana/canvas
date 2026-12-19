/**
 * Graph-domain behaviours. Each composes `@invana/canvas` `Behaviour` with
 * `GraphLayer` state mutation. None auto-enable — the developer registers
 * + enables explicitly (proposal §2.2).
 */

export { HoverActivateBehaviour } from './HoverActivateBehaviour';
export type {
  GroupExclusion,
  HoverActivateBehaviourOptions,
  HoverableElement,
  HoverableElementType,
  HoverDirection,
} from './HoverActivateBehaviour';

export { ClickSelectBehaviour } from './ClickSelectBehaviour';
export type {
  ClickSelectBehaviourOptions,
  ClickSelectEventMap,
  SelectableElement,
  SelectableElementType,
  SelectDirection,
  SelectModifierKey,
  SelectionSnapshot,
} from './ClickSelectBehaviour';

export { ClickInspectBehaviour } from './ClickInspectBehaviour';
export type {
  ClickInspectBehaviourOptions,
  ClickInspectEventMap,
  InspectTarget,
} from './ClickInspectBehaviour';

export { ClickViewBehaviour } from './ClickViewBehaviour';
export type {
  ClickViewBehaviourOptions,
  ClickViewEventMap,
  ViewTarget,
} from './ClickViewBehaviour';

export { FocusBehaviour } from './FocusBehaviour';
export type { FocusBehaviourOptions } from './FocusBehaviour';

export { HoverElementPreviewBehaviour, resolvePreviewCard } from './HoverElementPreviewBehaviour';
export type {
  HoverElementPreviewBehaviourOptions,
  HoverElementPreviewCardSpec,
  HoverElementPreviewCardsByType,
  HoverElementPreviewEventMap,
  PreviewCardRow,
  PreviewFieldPath,
  PreviewImageSpec,
  PreviewPlacement,
  PreviewRowFormat,
  PreviewRowSpec,
  PreviewSnapshot,
  PreviewSubtitleSpec,
  PreviewTextSpec,
  ResolvedPreviewCard,
} from './HoverElementPreviewBehaviour';

export { ColorByBehaviour, DEFAULT_CATEGORY_PALETTE, DEFAULT_RANGE_STOPS } from './ColorByBehaviour';
export type {
  ColorByBehaviourOptions,
  ColorByLegendSection,
  ResolvedColorByOptions,
  ColorByMode,
  ColorByScale,
  ColorValueAccessor,
} from './ColorByBehaviour';

export { BrushSelectBehaviour } from './BrushSelectBehaviour';
export type {
  BrushSelectBehaviourOptions,
  BrushSelectElementType,
  BrushSelectStyle,
  BrushModifierKey,
} from './BrushSelectBehaviour';

export { LassoSelectBehaviour } from './LassoSelectBehaviour';
export type {
  LassoSelectBehaviourOptions,
  LassoSelectElementType,
  LassoSelectStyle,
  LassoModifierKey,
} from './LassoSelectBehaviour';

export { DragNodeBehaviour } from './DragNodeBehaviour';
export type { DragNodeBehaviourOptions } from './DragNodeBehaviour';

export { ContextMenuBehaviour } from './ContextMenuBehaviour';
export type {
  ContextMenuBehaviourOptions,
  ContextMenuEvent,
  ContextMenuTargetType,
} from './ContextMenuBehaviour';

export { CreateNodeBehaviour } from './CreateNodeBehaviour';
export type { CreateNodeBehaviourOptions, CreateNodePlacement } from './CreateNodeBehaviour';

export { DrawEdgeBehaviour } from './DrawEdgeBehaviour';
export type { DrawEdgeBehaviourOptions, DrawEdgeDropDescription, DrawEdgePending } from './DrawEdgeBehaviour';

export { EraseBehaviour } from './EraseBehaviour';
export type { EraseBehaviourOptions, EraseTargetKind, ErasedElement } from './EraseBehaviour';

export {
  CollapseExpandBehaviour,
  COLLAPSED_COUNT_BADGE_ID,
  GROUP_TOGGLE_SLOT,
} from './CollapseExpandBehaviour';
export type { CollapseExpandBehaviourOptions } from './CollapseExpandBehaviour';

export { NodeResizeBehaviour } from './NodeResizeBehaviour';
export type { NodeResizeBehaviourOptions } from './NodeResizeBehaviour';

export { LabelCollisionBehaviour } from './LabelCollisionBehaviour';
export type {
  LabelCollisionBehaviourOptions,
  LabelCollisionStrategy,
  LabelPriorityResolver,
} from './LabelCollisionBehaviour';

export { TextResolutionLODBehaviour } from './TextResolutionLODBehaviour';
export type { TextResolutionLODBehaviourOptions } from './TextResolutionLODBehaviour';

export { NodeScaleLODBehaviour } from './NodeScaleLODBehaviour';
export type {
  NodeScaleLODBehaviourOptions,
  NodeScaleLODConfig,
} from './NodeScaleLODBehaviour';

export { EdgeScaleLODBehaviour } from './EdgeScaleLODBehaviour';
export type {
  EdgeScaleLODBehaviourOptions,
  EdgeScaleLODConfig,
} from './EdgeScaleLODBehaviour';

export {
  ParallelEdgeBehaviour,
  centeredRanksPolicy,
} from './ParallelEdgeBehaviour';
export type {
  ParallelEdgeBasis,
  ParallelEdgeBehaviourOptions,
  ParallelEdgeDistribute,
  ParallelEdgeDistributeContext,
  ParallelEdgeGroup,
  ParallelEdgePatch,
} from './ParallelEdgeBehaviour';

export { FisheyeBehaviour } from './FisheyeBehaviour';
export type {
  FisheyeBehaviourOptions,
  FisheyeTrigger,
  FisheyeWheelModifier,
  ResolvedFisheyeOptions,
} from './FisheyeBehaviour';
export { fisheyeDisplace } from './fisheye';
export type { FisheyeDisplacement } from './fisheye';

export {
  UnsavedChangesBehaviour,
  UNSAVED_COUNT_COMMAND,
  UNSAVED_NEW_STATE,
  UNSAVED_EDITED_STATE,
} from './UnsavedChangesBehaviour';
export { adoptBackendIds, saveUnsaved, unsavedToEditOps } from './unsavedEdits';
export type { EditOp, SaveUnsavedOptions, UnsavedToEditOpsOptions } from './unsavedEdits';
export type {
  UnsavedChangesBehaviourOptions,
  UnsavedChangesSummary,
  UnsavedChangesEventMap,
} from './UnsavedChangesBehaviour';
export { NodeCentralityBehaviour } from './NodeCentralityBehaviour';
export type {
  NodeCentralityBehaviourOptions,
  NodeCentralityScale,
} from './NodeCentralityBehaviour';

export type {
  ContentLODBehaviourOptions,
  ZoomBand,
} from './ContentLODBehaviour';
export { ZoomStateBehaviour } from './ZoomStateBehaviour';
export type { ZoomStateBehaviourOptions } from './ZoomStateBehaviour';
export { TrackingBehaviour } from './TrackingBehaviour';
export type { TrackingBehaviourOptions, TrackingCameraDriver } from './TrackingBehaviour';
export type { Fix, SignalState } from './tracking/motion';
export { NodeLabelLODBehaviour } from './NodeLabelLODBehaviour';
export type { NodeLabelLODBehaviourOptions } from './NodeLabelLODBehaviour';
export { EdgeLabelLODBehaviour } from './EdgeLabelLODBehaviour';
export type { EdgeLabelLODBehaviourOptions } from './EdgeLabelLODBehaviour';
export type { LabelSizeOptions } from './labelSize';
export { IconLODBehaviour } from './IconLODBehaviour';
export type { IconLODBehaviourOptions } from './IconLODBehaviour';
export { ImageLODBehaviour } from './ImageLODBehaviour';
export type { ImageLODBehaviourOptions } from './ImageLODBehaviour';
export { EdgeLODBehaviour } from './EdgeLODBehaviour';
export type { EdgeLODBehaviourOptions, EdgeLODKeepBy } from './EdgeLODBehaviour';
export { EDGE_DENSITY, edgeAlphaForCount, edgesThinned, thinsEdges } from './edgeDensity';

export { ThemeBehaviour } from './ThemeBehaviour';
export type { ThemeBehaviourOptions } from './ThemeBehaviour';

export { EntranceBehaviour } from './EntranceBehaviour';
export type {
  EntranceBehaviourOptions,
  EntranceOrder,
  ResolvedEntranceOptions,
} from './EntranceBehaviour';
