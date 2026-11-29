/**
 * `<GraphControlsToolbar>` / `<GraphControlsToolbarLite>` — turnkey **header
 * control bars** for a graph canvas, drawn as a single data-driven
 * `<ToolbarControls>`.
 *
 * Two presets cover ~80% of cases out of the box:
 *
 *   - **`GraphControlsToolbarLite`** — read-only-explorer controls: layout picker
 *     + run, zoom / fit / lock, select-mode, grid. No history / clipboard, so no
 *     providers are mounted.
 *   - **`GraphControlsToolbar`** (full) — the lite set plus undo/redo, the
 *     edge-routing style editor, and erase/clear. It self-wraps
 *     `GraphClipboardProvider` — a bridge to the `GraphCanvas`'s own clipboard
 *     for `layerId`, or the clipboard source itself on a plain `Canvas`. Undo
 *     is `canvas.history` on any canvas.
 *
 * Both share one core, so they never drift. The controls are **control specs**
 * drawn by `useToolbarItems` — the same commands a saved toolbar runs
 * (`select.mode`, `graph.edgeType`, `history.*`, `graph.erase`, `camera.fit`,
 * `view.lock`, `background.grid`). The one exception is the factory-based
 * layout picker + Run/Stop: layout factories are closures (no serialisable
 * command can carry them) and a toolbar isn't saved, so those two items are
 * built straight from `useLayout` — with the same fields `useToolbarItems`
 * would produce. Extend for the other 20% by
 * toggling sections off (`sections={{ grid: false }}`) or injecting your own
 * items (`extraItems`), where you supply whatever icon you like per item. Need
 * something fully bespoke? Use `<ToolbarItems>` with your own specs.
 *
 * **Contract:** render where a live engine is resolvable — inside `<Canvas>`, or
 * under a lifted `GraphCanvasContext` whose value is non-null (gate on it). The
 * header apps render the toolbar only once `canvas` exists.
 *
 * Like every toolbar it renders its `<ToolbarControls>` content only, for a header
 * slot; float it with a `<Toolbar>`. (Supersedes the callback-driven
 * {@link GraphToolbar} for header use.)
 */

import type { ReactNode } from 'react';
import type { ToolbarItemSpec } from '@invana/canvas';
import type { GraphCanvas } from '@invana/graph';
import { D3ForceLayout } from '@invana/graph-layout-d3-force';

import { useGraphCanvas } from '@invana/canvas-react';
import { GraphClipboardProvider } from '@invana/canvas-react';
import { type LayoutFactory, useLayout } from '@invana/canvas-react';
import { ToolbarControls, applyIconOverrides, type ToolbarIcon, type ToolbarControl } from '../components';
import { useToolbarItems } from '../toolbar/ToolbarItems';
import { DEFAULT_TOOLBAR_ICONS } from '../toolbar/icons';
import { catalogItems } from '../toolbar/catalog';
import { joinGroups } from './joinGroups';

// ─── Defaults ─────────────────────────────────────────────────────────────────

/** Default layout-picker factory — one fresh d3-force instance per application. */
const DEFAULT_LAYOUTS: Record<string, LayoutFactory> = {
  'd3-force': () =>
    new D3ForceLayout({
      charge: { strength: -160 },
      link: { distance: 56 },
      collide: { radius: 14 },
      animate: false,
    }),
};
const DEFAULT_LAYOUT_LABEL: Record<string, string> = { 'd3-force': 'Force (d3)' };

/** Stand-in glyph when an icon name isn't registered — the button shows its text instead (as `useToolbarItems` does). */
const NoIcon: ToolbarIcon = () => null;


// ─── Props ──────────────────────────────────────────────────────────────────

/** Per-section visibility. Omitted keys default on (for that variant). */
export interface GraphControlsSections {
  /** Undo / redo (full only). */
  history?: boolean;
  /** Layout picker + run. */
  layout?: boolean;
  /** Click / brush / lasso select-mode picker. */
  selectMode?: boolean;
  /** Edge-routing style editor (full only). */
  style?: boolean;
  /** Erase / clear (full only). */
  edit?: boolean;
  /** Zoom in / out · fit · lock. */
  view?: boolean;
  /** Grid toggle. */
  grid?: boolean;
}

export interface GraphControlsToolbarProps {
  /** Graph layer id the controls target. Default `'graph'`. */
  layerId?: string;
  /** Layout-picker factories. Default a single `d3-force`. */
  layouts?: Record<string, LayoutFactory>;
  /** Labels for the layout picker. */
  layoutLabel?: Record<string, string>;
  /**
   * Apply the initial picked layout on mount. Default `false` — the host app's
   * active layout usually owns the first render; set `true` when using the
   * toolbar standalone so the graph lays out without a manual "Run" click.
   */
  applyInitialLayout?: boolean;
  /**
   * Override the baked icons, by item key. (Selects — layout / select-mode /
   * edge — carry their own per-option icons and aren't overridden here.)
   */
  icons?: Partial<
    Record<
      | 'undo'
      | 'redo'
      | 'run-layout'
      | 'erase'
      | 'fit'
      | 'lock'
      | 'grid',
      ToolbarIcon
    >
  >;
  /** Subtract sections from the variant's default set. */
  sections?: GraphControlsSections;
  /**
   * Extra items appended after the preset sections (divider-separated). Each item
   * carries its own `icon`, so this is also how you bring custom-iconed controls.
   */
  extraItems?: ToolbarControl[] | ((canvas: GraphCanvas | null) => ToolbarControl[]);
  /** Bar orientation. Default `'horizontal'` (header use). */
  orientation?: 'horizontal' | 'vertical';
  /** Class on the `<ToolbarControls>` root. */
  className?: string;
}

// ─── Shared section assembly ──────────────────────────────────────────────────

/**
 * The factory-based layout picker + Run/Stop, as plain {@link ToolbarControl}s built
 * straight from {@link useLayout}. Layout factories are closures, so no saved
 * command can carry them — and a toolbar isn't saved — so these two items skip
 * the spec renderer rather than register private commands. The fields match
 * what `useToolbarItems` produces for a `choice` + `command` spec pair, so the
 * items look and behave like every other control on the bar.
 */
function useLayoutItems(props: GraphControlsToolbarProps, segmented: boolean): ToolbarControl[] {
  const layerId = props.layerId ?? 'graph';
  const layouts = props.layouts ?? DEFAULT_LAYOUTS;
  const layoutLabel = props.layoutLabel ?? DEFAULT_LAYOUT_LABEL;
  const lay = useLayout(layouts, {
    layerId,
    labels: layoutLabel,
    initial: Object.keys(layouts)[0],
    applyInitial: props.applyInitialLayout ?? false,
  });

  const items: ToolbarControl[] = [];
  if (Object.keys(lay.layoutOptions).length > 0) {
    items.push({
      type: 'select',
      key: 'layout',
      label: 'Layout',
      value: lay.layout,
      options: lay.layoutOptions,
      ...(segmented ? { display: 'segmented' as const } : {}),
      disabled: false,
      onChange: (value: string) => {
        if (value) lay.applyLayout(value);
      },
    });
  }
  // Engine-agnostic run/stop: while any layout is applying (a live d3-force
  // sim, an async ELK solve, …) the button reads Stop and cancels the run;
  // otherwise it (re-)runs the selected layout.
  const running = lay.isRunning;
  const runLabel = running ? 'Stop layout' : 'Run layout';
  const runIcon = DEFAULT_TOOLBAR_ICONS[running ? 'stop' : 'play'];
  items.push({
    type: 'button',
    key: 'run-layout',
    icon: runIcon ?? NoIcon,
    label: runLabel,
    ...(runIcon ? {} : { text: runLabel }),
    disabled: false,
    onClick: () => (running ? lay.stopLayout() : lay.applyLayout(lay.layout)),
  });
  return items;
}

/** Click / brush / lasso picker (`select.mode`). */
function selectSpecs(segmented: boolean): ToolbarItemSpec[] {
  return [{ type: 'choice', key: 'select-mode', command: 'select.mode', label: 'Select', ...(segmented ? { display: 'segmented' as const } : {}) }];
}

/** Edge routing (`graph.edgeType`). */
function styleSpecs(layerId: string): ToolbarItemSpec[] {
  return [{ type: 'choice', key: 'edge-type', command: 'graph.edgeType', args: { layerId }, label: 'Edge' }];
}

/**
 * Draw `specs`, then the `layout` items (their own group, last), then the host's
 * `extraItems` (their own group) as one bar. Groups are divider-separated with
 * no leading / doubled divider, as {@link joinGroups} does for specs.
 */
function useBar(specs: ToolbarItemSpec[], layout: ToolbarControl[], props: GraphControlsToolbarProps): ReactNode {
  const canvas = useGraphCanvas();
  const items = useToolbarItems(specs, { canvas });
  const withLayout: ToolbarControl[] =
    layout.length > 0 ? [...items, ...(items.length > 0 ? [{ type: 'divider', key: 'd-layout' } as ToolbarControl] : []), ...layout] : items;
  const extra = typeof props.extraItems === 'function' ? props.extraItems(canvas) : (props.extraItems ?? []);
  const all: ToolbarControl[] =
    extra.length > 0
      ? [...withLayout, ...(withLayout.length > 0 ? [{ type: 'divider', key: 'd-extra' } as ToolbarControl] : []), ...extra]
      : withLayout;
  return <ToolbarControls items={applyIconOverrides(all, props.icons)} orientation={props.orientation ?? 'horizontal'} className={props.className} />;
}

// ─── Lite variant ─────────────────────────────────────────────────────────────

export function GraphControlsToolbarLite(props: GraphControlsToolbarProps): ReactNode {
  const layerId = props.layerId ?? 'graph';
  const s: Required<Pick<GraphControlsSections, 'layout' | 'selectMode' | 'view' | 'grid'>> = {
    layout: true,
    selectMode: true,
    view: true,
    grid: true,
    ...props.sections,
  };
  const layout = useLayoutItems(props, false);

  const specs = joinGroups([
    s.selectMode ? selectSpecs(false) : [],
    s.view ? catalogItems([{ key: 'fit', args: { layerId } }, 'lock']) : [],
    s.grid ? catalogItems(['grid']) : [],
  ]);
  // Layout picker + run sits at the far right of the bar.
  return useBar(specs, s.layout ? layout : [], props);
}

// ─── Full variant ─────────────────────────────────────────────────────────────

/** Inner body — mounted inside the history + clipboard providers the full set needs. */
function GraphControlsToolbarFullBody(props: GraphControlsToolbarProps): ReactNode {
  const layerId = props.layerId ?? 'graph';
  const s: Required<GraphControlsSections> = {
    history: true,
    layout: true,
    selectMode: true,
    style: true,
    edit: true,
    view: true,
    grid: true,
    ...props.sections,
  };
  const layout = useLayoutItems(props, true);

  const specs = joinGroups([
    s.history ? catalogItems(['undo', 'redo']) : [],
    s.selectMode ? selectSpecs(true) : [],
    s.style ? styleSpecs(layerId) : [],
    s.edit ? catalogItems([{ key: 'erase', args: { layerId } }]) : [],
    s.view ? catalogItems([{ key: 'fit', args: { layerId } }, 'lock']) : [],
    s.grid ? catalogItems(['grid']) : [],
  ]);
  // Layout picker + run sits at the far right of the bar.
  return useBar(specs, s.layout ? layout : [], props);
}

export function GraphControlsToolbar(props: GraphControlsToolbarProps): ReactNode {
  const layerId = props.layerId ?? 'graph';
  // The clipboard / erase commands come from this provider on a plain canvas; mount it around the body.
  return (
    <GraphClipboardProvider layerId={layerId}>
      <GraphControlsToolbarFullBody {...props} />
    </GraphClipboardProvider>
  );
}
