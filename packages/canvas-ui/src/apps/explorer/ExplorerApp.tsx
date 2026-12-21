/**
 * `<ExplorerApp>` — the board as one component: a graph, its modes, its rows
 * and dock, its right-click menus and its panel rail.
 *
 * ```tsx
 * <ExplorerApp data={graph} />                                      // a full board
 * <ExplorerApp data={graph} styling={s} onStylingChange={setS} />   // styling kept by the host
 * <ExplorerApp data={graph} expand={neighbourSource}
 *   menus={{ node: [{ type: 'command', key: 'more', command: 'studio.openDialog', label: 'Expand…' }] }}
 *   panels={(rail) => [...rail.slice(0, 3), versions, ...rail.slice(3)]}
 *   panelOptions={{ changes: { onSave: save, saveDisabledReason } }} />
 * ```
 *
 * | Where | What | From |
 * |---|---|---|
 * | top-left | the mode picker, Select ▾ · Hand, Layout ▾ (the preset cards), then the mode's tools | {@link EXPLORER_ROW_ITEMS} · {@link EXPLORER_VIEW_ROW_ITEMS} |
 * | top-right | the rail — Legend · Filter · Styling · Element · Pinned · Annotations · Changes (board steps exploring, unsaved content editing) · Export | {@link defaultExplorerPanels} |
 * | over the graph | the annotations on the records it has loaded — cards, highlights, groups | {@link AnnotationsOverlay} |
 * | bottom-left | the minimap over zoom · fit · lock | {@link EXPLORER_DOCK_ITEMS} |
 * | bottom | in Present, the step's question and answer | `PlaybookPresenter` |
 * | right-click | board · node · relationship · selection | {@link EXPLORER_MENUS} |
 *
 * **What the board does on its own** (each switchable through `policies`):
 * leaving Edit puts its tools down; the minimap shows only in work modes;
 * Present opens on step 1; a click opens the Element panel; leaving the page
 * with unsaved changes asks first.
 *
 * **What it asks of its host** — anything that needs the host's backend is a
 * seam: `expand` (an {@link ExpandSource} — counts and pages of neighbours;
 * the board draws Expand · Collapse, merges, keeps the ledger and undo),
 * `panelOptions.changes.onSave`
 * (persist edits), `onLayoutStart` / `onLayoutEnd` (telemetry), `onSlowLayout`
 * (a toast). The board imports no toaster, telemetry, auth or HTTP.
 *
 * Renders its children inside the canvas, after its own pieces — a host's
 * extra layer or behaviour.
 */

import type { Canvas, CanvasConfig, PanelSpec, PlaybookSpec } from '@invana/canvas';
import { deepMerge, mergeConfig, mergeItems } from '@invana/canvas';
import {
  BackgroundLayer,
  type AppModeSpec,
  APP_MODE_COMMAND,
  AppModes,
  AppToolKeys,
  BrushSelectBehaviour,
  CanvasThemeSync,
  ClickInspectBehaviour,
  ClickSelectBehaviour,
  ClickViewBehaviour,
  HoverElementPreviewBehaviour,
  Toolbar,
  CreateNodeBehaviour,
  D3ForceLayout,
  DragNodeBehaviour,
  DragPanBehaviour,
  DrawEdgeBehaviour,
  EdgeLODBehaviour,
  FocusBehaviour,
  GraphLayer,
  HoverActivateBehaviour,
  KeyboardShortcutsBehaviour,
  LassoSelectBehaviour,
  MiniMapLayer,
  NodeCentralityBehaviour,
  PinchZoomBehaviour,
  type RenderPreference,
  TextResolutionLODBehaviour,
  ThemeBehaviour,
  UnsavedChangesBehaviour,
  UnsavedGhostLayer,
  useAppMode,
  useCanvasEvent,
  useGraphCanvas,
  useUnsavedGuard,
  useViewContext,
  WheelZoomBehaviour,
} from '@invana/canvas-react';
import { ElkLayout } from '@invana/canvas-react/elk';
import {
  type ClickInspectBehaviour as ClickInspect,
  DEFAULT_EDGE_STATES,
  EDGE_DENSITY,
  edgeAlphaForCount,
  type GraphCanvas,
  type GraphData,
  type GraphEdge,
  type GraphLayer as GraphLayerEngine,
  type GraphNode,
  isAnnotationElement,
  thinsEdges,
  UNKNOWN_TYPE,
} from '@invana/graph';
import { type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { ToolbarWidget } from '../../toolbar';
import { resolveToolbarItem } from '../../toolbar/catalog';
import { AppContextMenus, type AppMenus } from '../../menus/AppContextMenus';
import { useCanvasDensity } from '../../toolbar/density';
import { PlaybookPresenter } from '../../view-panels/playbook';
import { GraphCanvasApp } from '../../shell';
import type { PanelComponent } from '../../registry/AppRegistry';
import type { AppSpec } from '../../shell/appSpec';
import { CanvasMessageBar, GraphStatusBar } from '../../components';
import { typeColor } from '../../view-panels/schema';
import type { TypeStylingPatch } from '../../view-panels/styling/types';
import { useApplyTypeStyling } from '../../view-panels/styling/useApplyTypeStyling';
import { AnnotationsOverlay } from '../../annotations/AnnotationsOverlay';
import { AnnotationsBridgeContext, AnnotationsBridgeSource, type AnnotationsContextValue } from '../../annotations/AnnotationsProvider';
import { ElementCard, ElementPopover } from '../../view-panels/element';
import { AnnotationsCountCommand } from '../../annotations/AnnotationsCountCommand';
import { AnnotationsProjection } from '../../annotations/AnnotationsProjection';
import { AnnotationsProvider } from '../../annotations/AnnotationsProvider';
import type { AnnotationActor, AnnotationDraft, AnnotationPatch, AnnotationView, Annotation } from '../../annotations/types';
import { AppLayoutPopover } from '../../shell/AppLayoutPopover';
import { newElementId, openAppPanel, openElementEditor } from '../../menus/elementCommands';
import type { ExpandSource } from '../../expand/types';
import { ExpandStatus, useExpand } from '../../expand/useExpand';
import { HiddenStatus } from '../../menus/HiddenStatus';
import { type DefaultExplorerPanelsOptions, defaultExplorerPanels } from './defaultExplorerPanels';
import { HandCursor, NOT_HAND, SPACE_HAND } from '../tools';
import {
  ANNOTATE_TOOL_KEYS,
  EXPLORER_CENTRALITY,
  EXPLORER_DOCK_ITEMS,
  EXPLORER_IDS,
  EXPLORER_LAYOUT_PRESETS,
  EXPLORER_APP,
  EXPLORER_MENUS,
  EXPLORER_MODES,
  EXPLORER_ROW_ITEMS,
  EXPLORER_SHORTCUTS,
  EXPLORER_VIEW_ROW_ITEMS,
  explorerConfig,
  VIEW_MODES,
  WORK_MODES,
} from './presets';
import { APP_DOCK, APP_EDGE } from '../dock';

/** What a click on an element opens — see {@link ExplorerPolicies.inspect}. */
export type ExplorerInspect = 'popover' | 'panel' | 'none';

/** What the board does on its own; every one on by default. */
export interface ExplorerPolicies {
  /**
   * What a click on an element opens. `'popover'` (default): in Explore, a node's
   * Element card at the node ({@link ElementPopover}), which *Open in panel* moves to
   * the rail; an edge, and every other mode, opens the rail's Element panel. `'panel'`:
   * always the rail. `'none'`: nothing. Edit always opens the rail — editing needs the form.
   */
  inspect?: ExplorerInspect;
  /** Leaving the page while anything is unsaved asks first. */
  unsavedGuard?: boolean;
  /** Leaving Edit puts its tools down; the minimap shows only in work modes; Present opens on step 1. */
  modeTidy?: boolean;
}

/** A layout run of the board's active layout. */
export interface ExplorerLayoutRun {
  readonly nodeCount: number;
}

export interface ExplorerAppProps {
  /** What the graph layer holds. A new reference replaces it and lays it out. */
  data: GraphData;
  /** Deep-merged over the board's config ({@link explorerConfig}), keyed by {@link EXPLORER_IDS}. */
  config?: CanvasConfig;
  /** Render backend. Changing it remounts the board. */
  preference?: RenderPreference;
  className?: string;
  /** A type's colour — nodes, relationships, the legend. Default: a stable hash onto the board palette. */
  colorForType?: (type: string, kind: 'node' | 'edge') => number | undefined;
  /** Per-type styling. Controlled with {@link onStylingChange}; uncontrolled without. */
  styling?: TypeStylingPatch;
  onStylingChange?: (next: TypeStylingPatch) => void;
  /**
   * Follow the host page's theme — background, labels, borders, the minimap —
   * through `ThemeBehaviour` + `CanvasThemeSync` (a `@invana/themes`
   * `ThemeProvider` ancestor is required). `true` (default) takes the canvas
   * library's palette for the host's theme family; `'tokens'` reads the host
   * page's own CSS tokens; `false` leaves the canvas to the host.
   */
  theme?: boolean | 'tokens';
  /** Size each node by its connection count, from the start. Default `false`; the Styling panel toggles it. */
  sizeByConnections?: boolean;
  /** Hover lights a node's neighbours (`1`) or the node alone (`0`). Default `1`. */
  hoverDegree?: 0 | 1;
  /**
   * The app's JSON — layout, regions, panels. Default {@link EXPLORER_APP}
   * (floating: every control over the canvas). Keep the reference stable.
   */
  app?: AppSpec;
  /**
   * A host's changes to the app's JSON. `{ layout: 'framed' }` is the one prop
   * that moves the mode picker and the tools into a header and the view dock
   * into a footer with the status bar, leaving the canvas to the graph.
   */
  overrides?: AppSpec;
  /** The board's modes. Default {@link EXPLORER_MODES}. */
  modes?: readonly AppModeSpec[];
  /**
   * Changes to the right-click menus, per target, merged by key over
   * {@link EXPLORER_MENUS}: add a row (a command the host registered, which reads
   * `args.target`), hide one (`hidden: true`), or move one (`before` / `after`).
   */
  menus?: AppMenus;
  /** Props for the default rail panels. */
  panelOptions?: Omit<DefaultExplorerPanelsOptions, 'styling' | 'onStylingChange'>;
  /** Reshape the rail — insert, drop or reorder. Receives the default panels. */
  panels?: (defaults: PanelSpec[]) => PanelSpec[];
  /** Components a host's own panels name (`PanelSpec.component`), merged by name over the panel catalog. */
  panelComponents?: Record<string, PanelComponent>;
  /** The rail panel open when the board opens. Default `'legend'`. */
  defaultPanel?: string | null;
  /** Rail panel width, px — each default panel takes it, and the annotations keep clear of it. Default `320`. */
  panelWidth?: number;
  /**
   * Where neighbours come from. Given, the board offers Expand · Expand out ·
   * Expand in · Expand along ▸ · Collapse on a node, Expand along on a
   * relationship and Expand all · Collapse all on a selection (`graph.expand` /
   * `graph.collapse`); without it none of those rows show.
   */
  expand?: ExpandSource;
  /** The id `expand` is asked with — the board canvas's. Default `'canvas'`. */
  canvasId?: string;
  /** How a type reads in the right-click menus — "Hide every airport" for `AirRoutes.airport`. The type itself when absent. */
  typeName?: (type: string) => string;
  /** The steps Present walks through. */
  playbook?: PlaybookSpec<CanvasConfig>;
  /**
   * What is said about the records — drawn beside the ones loaded, listed in
   * the Annotations panel. Controlled with the callbacks below; without them
   * the board keeps its own.
   */
  annotations?: readonly Annotation[];
  onAnnotationCreate?: (draft: AnnotationDraft) => void | Promise<unknown>;
  onAnnotationUpdate?: (id: string, patch: AnnotationPatch) => void | Promise<unknown>;
  onAnnotationDelete?: (id: string) => void | Promise<unknown>;
  /** *Load* on an annotation whose records are not on the board. */
  onLoadRecords?: (ids: string[]) => void;
  /** How annotations show — the Legend's switches and density. Saved by the host with the board. */
  annotationView?: AnnotationView;
  onAnnotationViewChange?: (next: AnnotationView) => void;
  /** Who is looking: may they annotate, may they save the board's view. */
  annotationActor?: AnnotationActor;
  /** Beside the presenter's narration. */
  narrationIcon?: ReactNode;
  policies?: ExplorerPolicies;
  /** The live engine once every piece registered; `null` on teardown. */
  onReady?: (canvas: GraphCanvas | null) => void;
  /** The clicked element's id, or `null`. */
  onViewTargetChange?: (id: string | null) => void;
  /** The active layout started a run. */
  onLayoutStart?: (run: ExplorerLayoutRun) => void;
  /** The active layout's run ended — `settled`, or `stopped` (cancelled or superseded). */
  onLayoutEnd?: (run: ExplorerLayoutRun & { reason: string }) => void;
  /**
   * The run is still going after `slowLayoutMs`: say so, with `cancel`. Return
   * a function to take the notice down; the board calls it when the run ends.
   */
  onSlowLayout?: (run: ExplorerLayoutRun & { cancel: () => void }) => (() => void) | void;
  /** Default `400`. */
  slowLayoutMs?: number;
  /** Inside the canvas, after the board's own pieces. */
  children?: ReactNode;
}

/** Edges stay opaque while looked at, however faded the rest. */
const EDGE_STATES = {
  hovered: { ...DEFAULT_EDGE_STATES.hovered, strokeAlpha: 1 },
  selected: { ...DEFAULT_EDGE_STATES.selected, strokeAlpha: 1 },
  highlighted: { ...DEFAULT_EDGE_STATES.highlighted, strokeAlpha: 1 },
  proposed: { ...DEFAULT_EDGE_STATES.proposed, strokeAlpha: 1 },
  staged: { ...DEFAULT_EDGE_STATES.staged, strokeAlpha: 1 },
  added: { ...DEFAULT_EDGE_STATES.added, strokeAlpha: 1 },
  drift: { ...DEFAULT_EDGE_STATES.drift, strokeAlpha: 1 },
};

const defaultColor = (type: string) => typeColor(type);

/** The theme publisher reads the host page's theme; the accent follows `--color-primary`. */
const THEME_CONFIG: CanvasConfig = {
  behaviours: { theme: { enabled: true, mode: 'document', active: 'default', accent: 'css-var' } },
} as CanvasConfig;

export function ExplorerApp({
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
  defaultPanel = 'legend',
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
  children,
}: ExplorerAppProps) {
  // The live engine, set a commit after the root applied `config`, so styling
  // reads the configured template as the one it falls back to.
  const [canvas, setCanvas] = useState<GraphCanvas | null>(null);
  // On a board (`<CanvasDensityProvider>` above), how much chrome to draw; `null` elsewhere.
  const density = useCanvasDensity();
  // The annotations, out to the rail's panels: the shell draws them outside the provider.
  const [bridged, setBridged] = useState<AnnotationsContextValue | null>(null);
  const ready = useCallback(
    (c: GraphCanvas | null) => {
      setCanvas(c);
      c?.setLayoutPresets(EXPLORER_LAYOUT_PRESETS);
      onReady?.(c);
    },
    [onReady],
  );

  // The colour resolvers read the latest `colorForType` without re-configuring.
  const colorRef = useRef(colorForType ?? defaultColor);
  colorRef.current = colorForType ?? defaultColor;
  const merged = useMemo(
    () =>
      mergeConfig(
        deepMerge(explorerConfig((type, kind) => colorRef.current(type, kind)), theme ? THEME_CONFIG : {}) as CanvasConfig,
        config ?? {},
        resolveToolbarItem,
      ),
    [config, theme],
  );

  const [ownStyling, setOwnStyling] = useState<TypeStylingPatch>({});
  const styling = stylingProp ?? ownStyling;
  const setStyling = onStylingChange ?? setOwnStyling;
  useApplyTypeStyling(canvas, EXPLORER_IDS.graph, styling, true);

  // Edges fade as the graph grows.
  const edgeCount = data.edges.length;
  useEffect(() => {
    canvas?.layers
      .get<GraphLayerEngine>(EXPLORER_IDS.graph)
      ?.setEdgeDefaults({ strokeAlpha: edgeAlphaForCount(edgeCount) });
  }, [canvas, edgeCount]);

  const explorerMenus = useMemo<AppMenus>(
    () =>
      menus
        ? {
            canvas: mergeItems(EXPLORER_MENUS.canvas, menus.canvas ?? []),
            node: mergeItems(EXPLORER_MENUS.node, menus.node ?? []),
            edge: mergeItems(EXPLORER_MENUS.edge, menus.edge ?? []),
            selection: mergeItems(EXPLORER_MENUS.selection, menus.selection ?? []),
          }
        : EXPLORER_MENUS,
    [menus],
  );
  // A person who may not annotate sees Annotate in the picker, off, with why.
  const canAnnotate = annotationActor?.canWrite !== false;
  const whyNot = annotationActor?.whyNot;
  const explorerModes = useMemo(
    () =>
      (modes as AppModeSpec[]).map((m) =>
        m.id === 'annotate' && !canAnnotate
          ? { ...m, disabled: true, description: whyNot ?? 'You can view annotations — ask an admin to annotate' }
          : m,
      ),
    [modes, canAnnotate, whyNot],
  );
  const rail = useMemo(() => {
    const defaults = defaultExplorerPanels({ width: panelWidth, ...panelOptions, styling, onStylingChange: setStyling });
    return panels ? panels(defaults) : defaults;
  }, [panelOptions, panelWidth, styling, setStyling, panels]);
  const widgets = useMemo<Record<string, ToolbarWidget>>(
    () => ({
      presenter: ({ canvas: c }) => (
        <PlaybookPresenter
          canvas={c}
          variant="compact"
          className="w-[540px] shadow-lg"
          {...(narrationIcon ? { narrationIcon } : {})}
        />
      ),
    }),
    [narrationIcon],
  );

  const framed = (overrides?.layout ?? app?.layout ?? EXPLORER_APP.layout) === 'framed';
  const appSpec = useMemo<AppSpec>(
    () => ({ ...(app ?? EXPLORER_APP), panels: rail, ...(defaultPanel ? { defaultPanel } : {}) }),
    [app, rail, defaultPanel],
  );

  return (
    <AnnotationsBridgeContext.Provider value={bridged}>
    <GraphCanvasApp
      data={data}
      app={appSpec}
      {...(overrides ? { overrides } : {})}
      config={merged}
      bundle={false}
      theme={false}
      widgets={widgets}
      {...(panelComponents ? { panels: panelComponents } : {})}
      {...(preference ? { preference, instanceKey: preference } : {})}
      {...(className ? { className } : {})}
      {...(framed
        ? { header: { left: null }, footer: { left: <GraphStatusBar />, right: <CanvasMessageBar /> } }
        : { showHeader: false })}
    >
      <AnnotationsProvider
        {...(annotations ? { annotations } : {})}
        {...(onAnnotationCreate ? { onCreate: onAnnotationCreate } : {})}
        {...(onAnnotationUpdate ? { onUpdate: onAnnotationUpdate } : {})}
        {...(onAnnotationDelete ? { onDelete: onAnnotationDelete } : {})}
        {...(onLoadRecords ? { onLoadRecords } : {})}
        {...(annotationView ? { view: annotationView } : {})}
        {...(onAnnotationViewChange ? { onViewChange: onAnnotationViewChange } : {})}
        {...(annotationActor ? { actor: annotationActor } : {})}
      >
      {theme && (
        <>
          <ThemeBehaviour id="theme" />
          <CanvasThemeSync source={theme === 'tokens' ? 'tokens' : 'library'} />
        </>
      )}
      <BackgroundLayer id={EXPLORER_IDS.background} />
      <GraphLayer id={EXPLORER_IDS.graph} data={data} edge={{ state: EDGE_STATES }} />
      <D3ForceLayout id={EXPLORER_IDS.layout} targetLayerId={EXPLORER_IDS.graph} />
      <ElkLayout id={EXPLORER_IDS.elk} targetLayerId={EXPLORER_IDS.graph} />
      <NodeCentralityBehaviour
        id={EXPLORER_IDS.sizeByConnections}
        targetLayerId={EXPLORER_IDS.graph}
        enabled={sizeByConnections}
        minSize={EXPLORER_CENTRALITY.minSize}
        maxSize={EXPLORER_CENTRALITY.maxSize}
      />
      <EdgeLODBehaviour
        id={EXPLORER_IDS.edgeThin}
        targetLayerId={EXPLORER_IDS.graph}
        enabled={thinsEdges(edgeCount)}
        minZoom={EDGE_DENSITY.thinBelowZoom}
        keepFraction={EDGE_DENSITY.thinKeep}
        keepBy="sample"
      />

      <DragPanBehaviour id="pan" />
      <DragNodeBehaviour id="drag-node" targetLayerId={EXPLORER_IDS.graph} modes={NOT_HAND} />
      <WheelZoomBehaviour id="wheel" />
      <PinchZoomBehaviour id="pinch" />
      {/* Draws `interaction.focus`: the focused nodes lit, the rest dimmed on request, framed on a `focus` camera intent. */}
      <FocusBehaviour id="focus" targetLayerId={EXPLORER_IDS.graph} />
      <HoverActivateBehaviour id="hover" targetLayerId={EXPLORER_IDS.graph} degree={hoverDegree} state="highlighted" />
      <ClickSelectBehaviour id={EXPLORER_IDS.clickSelect} targetLayerId={EXPLORER_IDS.graph} multiple />
      <BrushSelectBehaviour id="brush-select" targetLayerId={EXPLORER_IDS.graph} modes={NOT_HAND} />
      <LassoSelectBehaviour id="lasso-select" targetLayerId={EXPLORER_IDS.graph} modes={NOT_HAND} />
      <ClickViewBehaviour id="click-view" targetLayerId={EXPLORER_IDS.graph} />
      <KeyboardShortcutsBehaviour id={EXPLORER_IDS.keys} bindings={EXPLORER_SHORTCUTS} />
      <ExplorerHoverCard inspect={policies?.inspect ?? 'popover'} />
      <TextResolutionLODBehaviour id="label-lod" targetLayerId={EXPLORER_IDS.graph} />

      <AppModes modes={explorerModes} escapeTo="explore" />
      <AppToolKeys />
      <ClickInspectBehaviour id={EXPLORER_IDS.clickInspect} targetLayerId={EXPLORER_IDS.graph} />
      <EditTools />
      <UnsavedChangesBehaviour />
      <UnsavedGhostLayer />
      <AppToolKeys mode="annotate" keys={ANNOTATE_TOOL_KEYS} hold={null} />
      <AppToolKeys mode={WORK_MODES} keys={NO_KEYS} hold={SPACE_HAND} />
      <HandCursor />
      <AnnotationsProjection />
      <AnnotationsCountCommand />
      <AnnotationsBridgeSource onValue={setBridged} />
      <AnnotationsOverlay panelWidth={panelWidth} />
      <MiniMapLayer
        id={EXPLORER_IDS.minimap}
        backgroundLayerId={EXPLORER_IDS.background}
        position="bottom-left"
        width={APP_DOCK.width}
        height={APP_DOCK.minimapHeight}
        margin={{ x: APP_EDGE, y: APP_EDGE + (framed ? 0 : APP_DOCK.barHeight) }}
      />

      <Toolbar
        id="row"
        region={framed ? 'header-left' : 'top-left'}
        offset={APP_EDGE}
        surface="hairline"
        modes={[...WORK_MODES]}
        items={[...EXPLORER_ROW_ITEMS]}
      />
      <Toolbar
        id="row-view"
        region={framed ? 'header-left' : 'top-left'}
        offset={APP_EDGE}
        surface="hairline"
        modes={[...VIEW_MODES]}
        fade="idle"
        items={[...EXPLORER_VIEW_ROW_ITEMS]}
      />
      <Toolbar
        id="dock"
        region={framed ? 'footer-center' : 'bottom-left'}
        offset={APP_EDGE}
        {...(framed ? {} : { width: APP_DOCK.width })}
        surface="hairline"
        modes={[...WORK_MODES]}
        items={[...EXPLORER_DOCK_ITEMS]}
      />
      <Toolbar
        id="presenter"
        region="bottom"
        offset={APP_EDGE}
        surface={false}
        modes={['present']}
        items={[{ type: 'widget', widget: 'presenter', density: 'full' }]}
      />
      {density !== null && (
        // Quiet's one control: the legend, opened from a chip, on a board only.
        <Toolbar
          id="legend-chip"
          region="bottom-right"
          offset={APP_EDGE}
          surface="hairline"
          modes={[...WORK_MODES]}
          items={[{ type: 'panel', key: 'legend-chip', panel: 'legend', icon: 'legend', label: 'Legend', text: 'Legend', density: 'quiet' }]}
        />
      )}

      <ExplorerMenus menus={explorerMenus} expand={expand} canvasId={canvasId} typeName={typeName} />
      <AppLayoutPopover />
      <ApplyExplorerPolicies {...(policies ?? {})} playbook={playbook} />
      <ExplorerElementInspect inspect={policies?.inspect ?? 'popover'} />
      <LayoutProgress
        onLayoutStart={onLayoutStart}
        onLayoutEnd={onLayoutEnd}
        onSlowLayout={onSlowLayout}
        slowLayoutMs={slowLayoutMs}
      />
      {onViewTargetChange && <ViewTarget onChange={onViewTargetChange} />}

      {children}
      {/* Last child: publishes the engine once everything registered. */}
      <ExplorerReady onReady={ready} />
      </AnnotationsProvider>
    </GraphCanvasApp>
    </AnnotationsBridgeContext.Provider>
  );
}

/** The right-click menus, with the expand rows and the expand status line when the board has a source. */
function ExplorerMenus({
  menus,
  expand,
  canvasId,
  typeName,
}: {
  menus: AppMenus;
  expand: ExpandSource | undefined;
  canvasId: string | undefined;
  typeName: ((type: string) => string) | undefined;
}) {
  const canvas = useGraphCanvas();
  const { controller, slots, version } = useExpand(canvas, expand, {
    ...(canvasId !== undefined ? { canvasId } : {}),
    layerId: EXPLORER_IDS.graph,
    selectId: EXPLORER_IDS.clickSelect,
  });
  return (
    <>
      <AppContextMenus menus={menus} {...(slots ? { slots, version } : {})} {...(typeName ? { typeName } : {})} />
      {controller && <ExpandStatus controller={controller} />}
      <HiddenStatus canvas={canvas} />
    </>
  );
}

/** Publishes the live engine — the last child. */
function ExplorerReady({ onReady }: { onReady: (canvas: GraphCanvas | null) => void }) {
  const canvas = useGraphCanvas();
  useEffect(() => {
    onReady(canvas);
    return () => onReady(null);
  }, [canvas, onReady]);
  return null;
}

/** Edit's drawing: a dropped node, a drawn relationship — each opens as new in the Element panel. */
function EditTools() {
  const canvas = useGraphCanvas();
  return (
    <>
      <CreateNodeBehaviour
        id="create-node"
        targetLayerId={EXPLORER_IDS.graph}
        modes={['add']}
        createNode={(at: { x: number; y: number }): GraphNode => ({
          id: newElementId(),
          type: UNKNOWN_TYPE,
          position: { x: at.x, y: at.y },
          locked: true,
        })}
        onNodeCreate={(n: GraphNode) => openElementEditor(canvas, 'node', n.id, true)}
      />
      <DrawEdgeBehaviour
        id="draw-edge"
        targetLayerId={EXPLORER_IDS.graph}
        modes={['connect']}
        createEdge={(source: string, target: string): GraphEdge => ({
          id: newElementId(),
          type: UNKNOWN_TYPE,
          source,
          target,
        })}
        onEdgeCreate={(e: GraphEdge) => openElementEditor(canvas, 'edge', e.id, true)}
      />
    </>
  );
}

/** The board's own conduct — see {@link ExplorerPolicies}. */
function ApplyExplorerPolicies({
  unsavedGuard = true,
  modeTidy = true,
  playbook,
}: ExplorerPolicies & Pick<ExplorerAppProps, 'playbook'>) {
  const canvas = useGraphCanvas();
  const mode = useAppMode(canvas);
  useUnsavedGuard({ enabled: unsavedGuard }, canvas);

  useEffect(() => {
    // A node press either moves the node or draws from it — never both.
    canvas.behaviours.get('drag-node')?.setModes?.(['select', 'add', 'delete']);
  }, [canvas]);


  useEffect(() => {
    if (playbook) void canvas.playbook.load(playbook);
  }, [canvas, playbook]);

  useEffect(() => {
    if (!modeTidy || !mode) return;
    tidyForMode(canvas, mode);
  }, [canvas, mode, modeTidy]);

  // On a board the minimap belongs to the maximised view, whatever the mode.
  const density = useCanvasDensity();
  useEffect(() => {
    if (density === null) return;
    canvas.layers.get(EXPLORER_IDS.minimap)?.setVisible(density === 'full' && (!mode || WORK_MODES.includes(mode)));
  }, [canvas, mode, density]);
  return null;
}

/**
 * Who it is, beside the node the pointer rests on — the Element card's smallest
 * size. Live in the work modes only: Focus and Present keep the board clear.
 */
function ExplorerHoverCard({ inspect }: { inspect: ExplorerInspect }): ReactNode {
  const canvas = useGraphCanvas();
  const mode = useAppMode(canvas);
  return (
    <HoverElementPreviewBehaviour
      id={EXPLORER_IDS.hoverPreview}
      targetLayerId={EXPLORER_IDS.graph}
      enabled={mode !== null && WORK_MODES.includes(mode)}
      renderCard={(snapshot) =>
        // The node whose card is open at it shows no hover card on top of that card.
        inspect === 'popover' &&
        mode === 'explore' &&
        canvas.behaviours.get<ClickInspect>(EXPLORER_IDS.clickInspect)?.getTarget()?.id === snapshot.id ? null : (
          <div className="bg-popover text-popover-foreground border-border pointer-events-none w-56 rounded-md border shadow-md">
            <ElementCard canvas={canvas} elementId={snapshot.id} size="hover" />
          </div>
        )
      }
    />
  );
}

/**
 * What a click on an element opens ({@link ExplorerPolicies.inspect}): the Element
 * card at the node in Explore — the card's popover size, following the node — else
 * the rail's Element panel. The card closes on its ✕, Esc, a click on empty canvas,
 * the node leaving the board or being hidden, or leaving Explore.
 */
function ExplorerElementInspect({ inspect }: { inspect: ExplorerInspect }): ReactNode {
  const canvas = useGraphCanvas();
  const mode = useAppMode(canvas);
  const [nodeId, setNodeId] = useState<string | null>(null);
  // Read at effect time, not render time: the inspect behaviour registers in its own effect.
  const inspector = useCallback(() => canvas.behaviours.get<ClickInspect>(EXPLORER_IDS.clickInspect), [canvas]);

  useEffect(() => {
    if (inspect === 'none') return;
    return inspector()?.events.on('inspect:change', (t) => {
      if (t === null) {
        setNodeId(null);
        return;
      }
      // An annotation's card, pill or frame opens in the Annotations panel, never as data.
      const layer = canvas.layers.get<GraphLayerEngine>(EXPLORER_IDS.graph);
      const el = t.kind === 'edge' ? layer?.store.getEdge(t.id) : layer?.store.getNode(t.id);
      if (isAnnotationElement(el)) return;
      // The mode now, from the command — a render may not have caught up with it yet.
      const now = canvas.commands.value(APP_MODE_COMMAND) ?? 'explore';
      if (inspect === 'popover' && now === 'explore' && t.kind === 'node') {
        setNodeId(t.id);
        return;
      }
      setNodeId(null);
      openAppPanel(canvas, 'element');
    });
  }, [canvas, inspect, inspector]);

  const close = useCallback(() => {
    setNodeId(null);
    inspector()?.clear();
  }, [inspector]);

  // Leaving Explore puts the card away — and the inspection with it, so a click on
  // the same node back in Explore opens the card again.
  const openRef = useRef(false);
  openRef.current = nodeId !== null;
  useEffect(() => {
    if (mode !== 'explore' && openRef.current) close();
  }, [mode, close]);

  // The node leaving the board, or being hidden, closes its card.
  useEffect(() => {
    if (nodeId === null) return;
    const store = canvas.layers.get<GraphLayerEngine>(EXPLORER_IDS.graph)?.store;
    if (!store) return;
    const offs = [
      store.events.on('node:remove', (e) => {
        if (e.nodeId === nodeId) close();
      }),
      store.events.on('node:visibility', (e) => {
        if (e.nodeId === nodeId && e.hidden) close();
      }),
    ];
    return () => {
      for (const off of offs) off();
    };
  }, [canvas, nodeId, close]);

  // The rail's Element panel reads the same inspected element.
  const openPanel = useCallback(() => {
    setNodeId(null);
    openAppPanel(canvas, 'element');
  }, [canvas]);

  if (inspect !== 'popover') return null;
  return <ElementPopover canvas={canvas} nodeId={nodeId} layerId={EXPLORER_IDS.graph} onClose={close} onOpenPanel={openPanel} />;
}


const NO_KEYS = {};

/** Leaving a mode puts its tools down: back to Select, the minimap only where there are tools, Present on step 1. */
function tidyForMode(canvas: Canvas, mode: string): void {
  if (mode !== 'edit') void canvas.commands.run('tool.active', { value: 'select' });
  canvas.layers.get(EXPLORER_IDS.minimap)?.setVisible(WORK_MODES.includes(mode));
  if (mode === 'present' && canvas.playbook.index < 0 && canvas.playbook.steps.length > 0) void canvas.playbook.next();
}

/**
 * Says why the board is empty while its active layout solves off-screen: the
 * message line counts the solve (`Laying out 912 nodes · 140 / 150`), then
 * *Graph ready*. A run still going after `slowLayoutMs` calls `onSlowLayout`
 * with a `cancel` that stops it and draws the nodes where they are.
 */
function LayoutProgress({
  onLayoutStart,
  onLayoutEnd,
  onSlowLayout,
  slowLayoutMs,
}: Pick<ExplorerAppProps, 'onLayoutStart' | 'onLayoutEnd' | 'onSlowLayout'> & { slowLayoutMs: number }) {
  const canvas = useGraphCanvas();
  const nodeCount = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dismiss = useRef<(() => void) | null>(null);
  const userStopped = useRef(false);

  const clearSlow = useCallback(() => {
    if (timer.current !== null) clearTimeout(timer.current);
    timer.current = null;
    dismiss.current?.();
    dismiss.current = null;
  }, []);
  useEffect(() => clearSlow, [clearSlow]);

  useCanvasEvent('layout:run:start', (e) => {
    if (e.id !== EXPLORER_IDS.layout) return;
    const n = e.nodeCount ?? 0;
    nodeCount.current = n;
    userStopped.current = false;
    canvas.showMessage(`Laying out ${n} nodes…`);
    onLayoutStart?.({ nodeCount: n });
    clearSlow();
    if (!onSlowLayout) return;
    timer.current = setTimeout(() => {
      timer.current = null;
      dismiss.current =
        onSlowLayout({
          nodeCount: n,
          cancel: () => {
            userStopped.current = true;
            canvas.stopLayout();
          },
        }) ?? null;
    }, slowLayoutMs);
  });
  useCanvasEvent('layout:run:progress', (e) => {
    if (e.id !== EXPLORER_IDS.layout) return;
    canvas.showMessage(`Laying out ${nodeCount.current} nodes · ${e.done} / ${e.total}`);
  });
  useCanvasEvent('layout:run:end', (e) => {
    if (e.id !== EXPLORER_IDS.layout) return;
    clearSlow();
    onLayoutEnd?.({ nodeCount: nodeCount.current, reason: e.reason ?? 'stopped' });
    // A run superseded by the next ends "stopped" too; that one's start has
    // already taken the message line, so only a settle or a cancel speaks.
    if (e.reason === 'settled') canvas.showMessage('Graph ready', 3000);
    else if (userStopped.current) canvas.showMessage('Layout cancelled — nodes drawn where they were', 4000);
  });
  return null;
}

/** Tells the host which element was clicked. */
function ViewTarget({ onChange }: { onChange: (id: string | null) => void }) {
  const ctx = useViewContext();
  const id = ctx?.id ?? null;
  useEffect(() => onChange(id), [id, onChange]);
  return null;
}
