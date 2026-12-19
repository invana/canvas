/**
 * `<GraphCanvasApp>` — one composable, batteries-included graph application.
 *
 * The engine lives in {@link GraphCanvasAppRoot} (owner + scope + lifted
 * context) and draws through {@link GraphCanvasAppSurface}; this component lays
 * them out in the `@invana/themes` **`AppLayoutV2`** shell: a **header** rail, a **main** canvas region, an
 * optional **footer** rail, and optional resizable/collapsible sections — a
 * **`left`** section (a template list), a **`right`** section (settings /
 * detail / editors, or a framed app's panels) and a **`bottom`** section (data
 * tables). Its **`app`** JSON picks the layout (`framed` · `floating` ·
 * `custom`), the toolbars in each region and the panels it can open.
 *
 * ```tsx
 * <GraphCanvasApp data={graph} />                                 // lean explorer
 * <GraphCanvasApp data={graph} style={{ height: 400 }} />         // bounded widget
 * <GraphCanvasApp data={graph} right={{ content: <Inspector/> }}/>// right panel
 * <GraphCanvasApp data={graph} bottom={{ content: <Table/> }} />  // bottom table
 * ```
 *
 * The default one-liner stays trivial; the breadth lives in **`config`** (the
 * single settings surface) plus the `header` / `footer` / `right` / `bottom` slot
 * bags. `AppLayoutV2` is viewport-height by default (`h-screen`); the orchestrator
 * wraps it in its **own sized, theme-scoped root** and forces `h-full` so the same
 * component works as a full-page app, a Storybook story, **and** a bounded /
 * embeddable widget (`width` / `height` / `style`) — not just fill-the-viewport.
 *
 * **Theme.** Light/dark + the active family are read from the host's
 * `@invana/themes` `<ThemeProvider>` (a **required ancestor** — `useTheme()`
 * throws without one): `isDark` drives the shell classes (scoped to this app's
 * layout root) while {@link CanvasThemeSync} pushes the resolved mode + theme
 * family to the engine's `ThemeBehaviour`, which republishes the palette so
 * every theme-aware layer recolours. The component does **not** self-provide a
 * theme, so an app mounts it once under its own provider and the in-app toggle
 * drives the shared theme.
 *
 * **Lifted context.** The header / footer / side regions are siblings of
 * `<Canvas>` (under the layout), outside its `CanvasContext`. The orchestrator
 * publishes the live engine — fed by Main's ready-bridge — up to a lifted
 * `CanvasContext` / `GraphCanvasContext` wrapping the whole layout, so every
 * control resolves the same instance. **`wrap`** sits *outermost* (above that
 * lifted context) so an arrangement can hoist providers above every region alike.
 */

import { type CSSProperties, type ReactNode, useCallback, useSyncExternalStore } from 'react';
import type { CanvasConfigOverride, CanvasTelemetryConfig } from '@invana/canvas';
import type { GraphCanvas, GraphData } from '@invana/graph';
import { AppLayoutV2, type BottomSpan, type SectionConfig } from '@invana/themes';
import type { RenderPreference } from '@invana/canvas-react';

import { buildHeaderNav, type GraphCanvasAppHeaderOptions } from './GraphCanvasAppHeader';
import { buildFooterNav, type GraphCanvasAppFooterOptions } from './GraphCanvasAppFooter';
import type { PanelSpec } from '@invana/canvas';
import { hasRegionToolbars } from '../toolbar';
import { AppLeftBody, FloatingAppLeft, FloatingAppPanel, FramedAppPanels, useAppPanel, useShownPanel } from './AppPanels';
import { headerShown, railRegion } from './appSpec';
import {
  GraphCanvasAppRoot,
  GraphCanvasAppSurface,
  useAppSpec,
  useGraphCanvasApp,
  type GraphCanvasAppControlContext,
  type GraphCanvasAppRootProps,
} from './GraphCanvasAppRoot';

// Re-export the layout's bottom-span union so consumers can type the `bottomSpan`
// prop without reaching into `@invana/themes` directly.
export type { BottomSpan } from '@invana/themes';

// ─── Region types ─────────────────────────────────────────────────────────────

/**
 * Content for a slot in one of the app's regions (header / footer): a static
 * node, or a render fn handed the live {@link GraphCanvasAppControlContext}.
 * Providing the slot **replaces** that region's default content (no append).
 */
export type RegionSlot = ReactNode | ((ctx: GraphCanvasAppControlContext) => ReactNode);

/**
 * Config for one of the app's **resizable side regions** (`right` / `bottom`) —
 * an `AppLayoutV2` section. `content` is the panel body (a node or a render-fn
 * handed the live {@link GraphCanvasAppControlContext}); the size fields drive the
 * initial / min / max split (percent numbers or CSS sizes) and `collapsible` lets
 * the drag handle collapse it. Providing the bag mounts the region; omitting it
 * (the default) hides it and the canvas takes the space.
 */
export interface GraphCanvasAppSectionOptions {
  /** Panel body — a node, or `(ctx) => node` (note `ctx.canvas` may be `null` before ready). */
  content?: RegionSlot;
  /** Initial size of the panel (percent number, or a CSS size string). */
  defaultSize?: number | string;
  /**
   * Minimum size the drag handle allows (percent number, or a CSS size string).
   * Defaults to `'0px'` — the panel can shrink all the way — instead of the
   * layout's built-in per-region minimum. Set it to impose a floor.
   */
  minSize?: number | string;
  /** Maximum size the drag handle allows. */
  maxSize?: number | string;
  /** Allow the drag handle to fully collapse the panel. Default `true`. */
  collapsible?: boolean;
  /** Class on the panel body wrapper. */
  className?: string;
}

/** Resolve a {@link RegionSlot} against the control context (side regions). */
function resolveSlot(slot: RegionSlot | undefined, ctx: GraphCanvasAppControlContext): ReactNode {
  return typeof slot === 'function'
    ? (slot as (c: GraphCanvasAppControlContext) => ReactNode)(ctx)
    : (slot ?? null);
}

/**
 * Map a public {@link GraphCanvasAppSectionOptions} bag → the layout's
 * {@link SectionConfig}, resolving the slot and defaulting `collapsible` on. Its
 * body is wrapped in a `h-full` div only when a `className` is supplied (else the
 * layout's own panel wrapper is enough). Returns `undefined` when no bag is given
 * so the region stays unmounted.
 */
function toSection(
  bag: GraphCanvasAppSectionOptions | undefined,
  ctx: GraphCanvasAppControlContext,
): SectionConfig | undefined {
  if (!bag) return undefined;
  const body = resolveSlot(bag.content, ctx);
  return {
    content: bag.className ? <div className={cx('h-full', bag.className)}>{body}</div> : body,
    defaultSize: toLayoutSize(bag.defaultSize),
    // Default the floor to 0 (panel can shrink fully) rather than the layout's
    // built-in per-region minimum; a consumer-set `minSize` overrides it.
    minSize: toLayoutSize(bag.minSize) ?? '0px',
    maxSize: toLayoutSize(bag.maxSize),
    collapsible: bag.collapsible ?? true,
  };
}

/**
 * A region size as the layout expects it. This app's API documents a bare
 * number as a **percent**, but `AppLayoutV2` (react-resizable-panels v4) reads
 * a bare number as **pixels** — so `24` becomes `'24%'`. Strings pass through.
 */
function toLayoutSize(size: number | string | undefined): string | undefined {
  return typeof size === 'number' ? `${size}%` : size;
}

/** Join truthy class names. */
function cx(...parts: Array<string | false | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

// ─── Orchestrator ─────────────────────────────────────────────────────────────

export interface GraphCanvasAppProps {
  /** The graph to render. Reactive — a new reference re-seeds + re-lays-out. */
  data: GraphData;
  /**
   * **The single settings surface.** Serialisable canvas config keyed by id —
   * styles, behaviour options, resolver functions, force params, the active
   * layout, which behaviours are `enabled`, … — deep-merged over the baked bundle
   * defaults (or used as-is when `bundle` is `false`). Toolbar items merge by
   * key, and a string names a catalog item (`mergeConfig`). Keep the reference stable.
   *
   * Includes the engine's `fitOnLoad` (default `true` here via the bundle) —
   * centre the graph once on load. Set `config={{ fitOnLoad: false }}` to opt out.
   */
  config?: CanvasConfigOverride;
  /**
   * Mount the default graph bundle (background · graph · colour · d3-force · the
   * camera / selection behaviours, all configured via {@link config}). Default
   * `true`. Set `false` to compose your own graph entirely from `children` — the
   * one structural decision `config` can't express (it can't register classes).
   */
  bundle?: boolean;
  /**
   * Follow the host's design-kit theme — mount the engine's `ThemeBehaviour`
   * (the single theme publisher) and `CanvasThemeSync`, which feeds it the
   * `<ThemeProvider>`'s resolved mode and the live CSS tokens, so **every**
   * theme family (and any added later) reaches the canvas: pixels, and — for a
   * `MapLayer` with `basemap: 'themed'` — the basemap.
   *
   * Defaults to {@link bundle}: the bundle always had it, `bundle={false}` apps
   * (a map demo, say) didn't. Pass `theme` there to opt in. **Don't** pass it if
   * your own `children` already register a `ThemeBehaviour` with id `theme` —
   * the duplicate id throws.
   */
  theme?: boolean;
  /** Re-key token (e.g. a streaming reset) — remounts the `<Canvas>` on change. */
  instanceKey?: string | number;
  /** Receives the live engine once every layer / behaviour has registered (or `null`). */
  onReady?: (canvas: GraphCanvas | null) => void;
  /**
   * Push per-frame performance metrics — FPS / frame-time / the CPU **phase
   * breakdown** (`camera` / `dataFlush` / `layers`) + dropped frames — to a
   * telemetry sink. Wires the kernel's `createFrameMetrics` speed-trace through
   * `new Canvas({ telemetry })`. `{ metrics: { meter } }` ships to a real backend
   * (OTLP → HyperDX via `@invana/canvas-telemetry-otel`, or `createHttpMeter`
   * for a local collector); `{ metrics: true }` prints to the console. See
   * {@link debug} for the shortcut.
   */
  telemetry?: CanvasTelemetryConfig;
  /**
   * Pin the render backend (e.g. `'webgl'` where WebGPU is known to crash).
   * Read once at init — re-key with {@link instanceKey} to change it.
   * Default: auto-resolved (WebGPU, falling back to WebGL).
   */
  preference?: RenderPreference;
  /**
   * Debug shortcut: `true` turns on **console** performance metrics — equivalent
   * to `telemetry={{ metrics: true }}`. An explicit {@link telemetry} always wins,
   * so pass that (e.g. an OTLP meter) to ship the same metrics to a backend.
   */
  debug?: boolean;

  // ── The app's JSON ─────────────────────────────────────────────────────────
  /**
   * The app's JSON — its `layout` (`framed` · `floating` · `custom`), the
   * toolbars in its `regions`, and its `panels` (a standard app's defaults).
   * The app registers `app.panel` when it has panels: one is open at a time,
   * beside the rail when it has one, else as a tab in the right section. Keep
   * the reference stable.
   */
  app?: GraphCanvasAppRootProps['app'];
  /** A host's changes to {@link app}, merged by name: regions, panels by `id`, items by `key`. */
  overrides?: GraphCanvasAppRootProps['overrides'];

  // ── Layout / sizing / theme ────────────────────────────────────────────────
  /**
   * Show the header rail (a brand shows even with no other slots). Default: on
   * when framed, off when floating, as the regions say when custom.
   */
  showHeader?: boolean;
  /**
   * Force the footer rail on/off. The footer has no default content, so it shows
   * automatically when you pass a `footer` bag or the canvas saves a visible
   * toolbar with a `footer-*` placement; set `true` to render an empty
   * rail, or `false` to suppress it even then. Default: auto.
   */
  showFooter?: boolean;
  /** Convenience width (number → px). Default: fill the parent. */
  width?: number | string;
  /** Convenience height (number → px). Default: fill the parent. */
  height?: number | string;
  /** Inline style on the layout root (merged over the size defaults). */
  style?: CSSProperties;
  /** Class on the layout root. */
  className?: string;

  // ── Chrome slot bags ───────────────────────────────────────────────────────
  /** Header region — `title` + `left` / `center` / `right` slots. */
  header?: GraphCanvasAppHeaderOptions;
  /** Footer region — `left` / `center` / `right` slots. Auto-shown when given. */
  footer?: GraphCanvasAppFooterOptions;

  // ── Side regions (resizable / collapsible `AppLayoutV2` sections) ───────────
  /**
   * The **left** section — a resizable/collapsible panel before the canvas, such
   * as a designer's template list. Omit to hide it.
   */
  left?: GraphCanvasAppSectionOptions;
  /**
   * The **right** section — a resizable/collapsible panel beside the canvas, the
   * natural home for settings / node-edge detail / editors. Omit to hide it (the
   * canvas takes the width). A framed app's open panel takes it while open.
   */
  right?: GraphCanvasAppSectionOptions;
  /**
   * The **bottom** region — a resizable/collapsible panel under the canvas, e.g. a
   * data table projecting the graph's `DataStore`. Omit to hide it. Spans per
   * {@link bottomSpan}.
   */
  bottom?: GraphCanvasAppSectionOptions;
  /**
   * Which columns the {@link bottom} panel spans: `'main-right'` (default — under
   * the canvas **and** the right panel), `'main'` (canvas only; right panel full
   * height beside it), or `'full'` (entire width). `'left-main'` is also accepted
   * but equals `'main'` here since there's no left region.
   */
  bottomSpan?: BottomSpan;

  // ── Escape hatches ─────────────────────────────────────────────────────────
  /**
   * Wrap the whole app (above the lifted context) — hoist providers here. Note
   * the required `<ThemeProvider>` must sit *above* `<GraphCanvasApp>` itself
   * (the component reads `useTheme` before `wrap` runs), so it can't be supplied
   * through `wrap` — use `wrap` for any *other* providers the chrome consumes.
   */
  wrap?: (node: ReactNode) => ReactNode;
  /**
   * Extra in-canvas children. With the default bundle they're **appended**; with
   * `bundle={false}` they're the replacement graph.
   */
  children?: ReactNode;
  /**
   * Panel components the app's panels may name (`PanelSpec.component`), merged
   * by name over the panel catalog.
   */
  panels?: GraphCanvasAppRootProps['panels'];
  /**
   * Commands registered on the canvas while the app is mounted — a full
   * command, or just its `run`: `{ 'studio.score-risk': (canvas, args) => … }`.
   * Keep the reference stable.
   */
  commands?: GraphCanvasAppRootProps['commands'];
  /** Icons the app's items may name, merged by name over the default icons. */
  icons?: GraphCanvasAppRootProps['icons'];
  /** Toolbar widgets the app's items may name, merged by name over the default widgets. */
  widgets?: GraphCanvasAppRootProps['widgets'];
  /**
   * A host's own card drawn **in place of** panel `panel` while that panel is
   * open: its rail icon stays lit, but the panel's registered body is not drawn —
   * `content` is, beside the rail (floating) or over the canvas's top right
   * (framed, where it replaces the panel's tab). `content` brings its own chrome
   * and width, as a `FloatingPanel` does. `null` draws the panel as usual.
   */
  panelCard?: { panel: string; content: ReactNode } | null;
}

/**
 * Whether the canvas saves a visible toolbar placed in the footer rail —
 * re-read on view-store writes; `false` until the engine is ready.
 */
function useHasFooterPanels(canvas: GraphCanvas | null): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => (canvas ? canvas.store.view.subscribe(onChange) : () => {}),
    [canvas],
  );
  const read = useCallback(
    () => (canvas ? hasRegionToolbars(canvas.store.view.getState().definition.toolbars, 'footer') : false),
    [canvas],
  );
  return useSyncExternalStore(subscribe, read, read);
}

/**
 * The layout half: `AppLayoutV2` with the surface in its main cell. Rendered
 * inside the root, so it reads the live engine + theme from {@link useGraphCanvasApp}.
 */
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
  children,
}: Pick<
  GraphCanvasAppProps,
  'showHeader' | 'showFooter' | 'header' | 'footer' | 'left' | 'right' | 'bottom' | 'bottomSpan' | 'panelCard' | 'children'
>) {
  const ctx = useGraphCanvasApp();
  const hasFooterPanels = useHasFooterPanels(ctx.canvas);
  const spec = useAppSpec();
  const showHeader = showHeaderProp ?? headerShown(spec);

  // The open panel: beside the rail when the app has one, else a tab in the right section.
  const panels = (spec.panels ?? []) as PanelSpec[];
  const [open] = useAppPanel(ctx.canvas, panels, spec.defaultPanel);
  const shown = useShownPanel(ctx.canvas, panels, open);
  const rail = railRegion(spec);
  // A host's card stands in for the open panel it names (`panelCard`).
  const card = panelCard && shown?.id === panelCard.panel ? panelCard.content : null;
  const floatingPanel =
    shown && ctx.canvas && (rail || card != null) ? (
      <FloatingAppPanel canvas={ctx.canvas} panel={shown} rail={rail ?? 'top-right'} card={card} edge={!rail} />
    ) : null;
  const framedPanels =
    shown && !rail && card == null && ctx.canvas ? <FramedAppPanels canvas={ctx.canvas} panels={panels} open={shown.id} /> : null;

  // `AppLayoutV2.header` is required — when hidden, hand it a display-`hidden`
  // bar rather than omitting it. When shown, the header builder folds the slot
  // bag (+ the default brand) into the balanced `NavHorizontal` bar.
  const headerNav = showHeader
    ? buildHeaderNav(header ?? {}, ctx)
    : { className: 'hidden' as const };
  // Footer is auto: shown when a `footer` bag is given or a saved panel is placed
  // in it, unless `showFooter` forces it. When hidden, hand `AppLayoutV2` a
  // display-`hidden` bar rather than letting it fall back to an empty 25px rail
  // (its `footer ?? {…}` default always paints).
  const footerNav = (showFooter ?? (footer !== undefined || hasFooterPanels))
    ? buildFooterNav(footer ?? {}, ctx)
    : { className: 'hidden' };

  // Map the side-region bags → `AppLayoutV2` sections (undefined ⇒ region hidden).
  // A `left` prop wins; else the app's own `left`, floating over the canvas or in the layout's section.
  const appLeft = !left && spec.left && ctx.canvas ? spec.left : null;
  const floatingLeft = appLeft && spec.layout === 'floating';
  const leftSection = toSection(
    left ??
      (appLeft && !floatingLeft
        ? {
            content: (
              <div className="flex h-full min-h-0 flex-col">
                {appLeft.title ? <div className="border-b px-3 py-2 text-sm font-medium">{appLeft.title}</div> : null}
                <div className="min-h-0 flex-1 overflow-y-auto">
                  <AppLeftBody canvas={ctx.canvas!} left={appLeft} />
                </div>
              </div>
            ),
            defaultSize: appLeft.defaultSize ?? 18,
            ...(appLeft.minSize !== undefined ? { minSize: appLeft.minSize } : {}),
            ...(appLeft.maxSize !== undefined ? { maxSize: appLeft.maxSize } : {}),
          }
        : undefined),
    ctx,
  );
  const rightSection = framedPanels ? toSection({ content: framedPanels, defaultSize: 28 }, ctx) : toSection(right, ctx);
  const bottomSection = toSection(bottom, ctx);

  return (
    // `AppLayoutV2` is `h-screen` by default; force `h-full` (tailwind-merge lets
    // the later `h-full` win) so it fills the root's sized box instead.
    <AppLayoutV2
      className="h-full"
      header={headerNav}
      footer={footerNav}
      // `AppLayoutV2` wraps the main region in an `overflow-auto` container
      // (built for scrollable editor content). The canvas manages its own
      // pan/zoom, so clip here (`overflow-hidden`, exact `h-full w-full`):
      // otherwise a trackpad wheel/pinch the viewport doesn't fully swallow —
      // or a sub-pixel canvas overflow — scrolls the whole shell instead.
      mainSection={{
        content: (
          <div className="relative h-full w-full overflow-hidden">
            <GraphCanvasAppSurface>{children}</GraphCanvasAppSurface>
            {floatingPanel}
            {appLeft && floatingLeft && ctx.canvas ? <FloatingAppLeft canvas={ctx.canvas} left={appLeft} /> : null}
          </div>
        ),
      }}
      leftSection={leftSection}
      rightSection={rightSection}
      bottomSection={bottomSection}
      bottomSpan={bottomSpan}
    />
  );
}

export function GraphCanvasApp({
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
  bottomSpan = 'main-right',
  wrap,
  panels,
  commands,
  icons,
  widgets,
  panelCard,
  children,
}: GraphCanvasAppProps) {
  return (
    <GraphCanvasAppRoot
      data={data}
      config={config}
      bundle={bundle}
      theme={theme}
      instanceKey={instanceKey}
      onReady={onReady}
      telemetry={telemetry}
      preference={preference}
      debug={debug}
      app={app}
      overrides={overrides}
      panels={panels}
      commands={commands}
      icons={icons}
      widgets={widgets}
      width={width}
      height={height}
      style={style}
      className={className}
      wrap={wrap}
    >
      <GraphCanvasAppLayout
        showHeader={showHeader}
        showFooter={showFooter}
        header={header}
        footer={footer}
        left={left}
        right={right}
        bottom={bottom}
        bottomSpan={bottomSpan}
        panelCard={panelCard}
      >
        {children}
      </GraphCanvasAppLayout>
    </GraphCanvasAppRoot>
  );
}
