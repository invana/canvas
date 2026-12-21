import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PanelHeaderActions, usePanelExpand, usePanelHeader, type PanelRendererProps } from '@invana/boards';
import type { PanelSpec } from '@invana/canvas';
import type { GraphCanvas } from '@invana/graph';
import { Button } from '@invana/ui';
import { SlidersHorizontal } from 'lucide-react';

import { ExplorerApp } from '../explorer/ExplorerApp';
import { ModellerApp } from '../modeller/ModellerApp';
import { VisualiserApp } from '../visualiser/VisualiserApp';
import { CanvasDensityProvider, boardDensity } from '../../toolbar/density';
import type { TypeStylingPatch } from '../../view-panels/styling/types';
import { useAppPanelsContext } from './provider';
import { DEFAULT_CANVAS_ID, type AppCanvasPanelOptions } from './types';

/** A panel this wide or narrower stays quiet: its Controls opens the maximised view. */
const NARROW_PX = 480;

/**
 * `kind: "canvas"` — one app as a panel of a kit board, sized by the panel:
 * `ExplorerApp` by default, or `ModellerApp` / `VisualiserApp` by `app`.
 *
 * Resolves its graph from `dataRef` and registers its engine under `canvasId`,
 * so host code finds it with `usePanelApp(canvasId)`. It has no height of its
 * own: put it in a `fill` row and it takes what the board's other rows leave.
 *
 * An Explorer panel expands through the provider's `expand`, asked with this
 * panel's `canvasId`, and its right-click menus take the provider's `menus`.
 *
 * Explorer's `styling` is where the panel starts — each type's colour and
 * label, an edge type dashed. What a viewer changes in the Styling rail stays
 * on this panel and is not written back to the spec.
 *
 * **Density.** An Explorer panel is quiet — the graph and a legend chip — until
 * `density` says more or the viewer asks: the panel's header holds *Controls*
 * (the condensed row and the icon rail), and the board's own *Maximise* grows
 * the panel to the whole screen and draws the app's whole layout — the same engine,
 * never remounted, so moved nodes and the board's story carry over; Esc
 * returns. A panel with no title has no header and no Maximise, so Controls
 * floats at the top right of its body instead.
 * A click on a node opens its Element card at the node in every density
 * ({@link ExplorerPolicies.inspect} `'popover'`), and nothing while the panel is narrow.
 * `panels` names the rail's panels. Modeller and Visualiser panels
 * draw their whole app, as before.
 */
export function AppCanvasPanel({ options }: PanelRendererProps<AppCanvasPanelOptions>) {
  const { resolveData, register, expand, typeName, menus } = useAppPanelsContext('canvas');
  const canvasId = options.canvasId ?? DEFAULT_CANVAS_ID;
  const data = useMemo(() => resolveData(options.dataRef), [resolveData, options.dataRef]);
  const onReady = useCallback((canvas: GraphCanvas | null) => register(canvasId, canvas), [register, canvasId]);

  // The spec's styling seeds the panel; a new spec styling replaces the viewer's.
  const seed = JSON.stringify(options.styling ?? {});
  const [styling, setStyling] = useState<TypeStylingPatch>(() => options.styling ?? {});
  useEffect(() => setStyling(JSON.parse(seed) as TypeStylingPatch), [seed]);

  // The rail's panels, by id, in the spec's order.
  const railKey = options.panels?.join('\u0000');
  const pickPanels = useMemo(() => {
    const ids = railKey === undefined ? null : railKey.split('\u0000');
    return ids ? (defaults: PanelSpec[]) => ids.flatMap((id) => defaults.filter((p) => p.id === id)) : undefined;
  }, [railKey]);

  // Density: what the spec asks for, Controls on top, then the panel's width and the pointer.
  const rest = options.density ?? 'quiet';
  const [controls, setControls] = useState(rest === 'on');
  useEffect(() => setControls(rest === 'on'), [rest]);
  const { expanded: maximised, setExpanded } = usePanelExpand();
  const { hasHeader } = usePanelHeader();
  // Maximise is the board's, and needs the header that holds its Restore.
  const canMaximise = hasHeader && setExpanded != null;
  const [pointerOver, setPointerOver] = useState(false);
  const [narrow, setNarrow] = useState(false);
  const footprint = useRef<HTMLDivElement>(null);
  const maximisedRef = useRef(maximised);
  maximisedRef.current = maximised;
  useEffect(() => {
    const el = footprint.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const watch = new ResizeObserver(([entry]) => {
      if (entry && !maximisedRef.current) setNarrow(entry.contentRect.width <= NARROW_PX);
    });
    watch.observe(el);
    return () => watch.disconnect();
  }, []);
  const density = boardDensity({
    density: controls ? 'on' : rest === 'on' ? 'quiet' : rest,
    maximised,
    narrow,
    pointerOver,
  });

  if (!data) {
    return (
      <p className="text-muted-foreground p-3 text-base">
        No graph for <span className="font-mono">{options.dataRef}</span>.
      </p>
    );
  }

  const shared = {
    data,
    onReady,
    ...(options.config ? { config: options.config } : {}),
    ...(options.preference ? { preference: options.preference } : {}),
  };
  const app = options.app ?? 'explorer';
  if (app === 'modeller') {
    return (
      <div className="min-h-0 flex-1">
        <ModellerApp {...shared} />
      </div>
    );
  }
  if (app === 'visualiser') {
    return (
      <div className="min-h-0 flex-1">
        <VisualiserApp {...shared} />
      </div>
    );
  }
  // Controls lives in the panel's header; a panel with no title has no header, so it floats over the top right of
  // its body. Maximised, the app's own layout has every control, so Controls steps aside. Narrow, Controls opens
  // the full view — and where the panel cannot be maximised it would do nothing, so it is not drawn.
  const controlsButton =
    maximised || (narrow && !canMaximise) ? null : (
      <Button
        variant="ghost"
        size="icon-xs"
        aria-label="Controls"
        aria-pressed={controls && !narrow}
        title={narrow ? 'Controls — opens the full view' : 'Controls'}
        onClick={() => (narrow ? setExpanded?.(true) : setControls((on) => !on))}
      >
        <SlidersHorizontal />
      </Button>
    );
  const headerActions = !controlsButton ? null : hasHeader ? (
    <PanelHeaderActions>{controlsButton}</PanelHeaderActions>
  ) : (
    <div className="absolute top-1 right-1 z-10 flex items-center gap-1">{controlsButton}</div>
  );

  return (
    <div
      ref={footprint}
      className="relative min-h-0 flex-1"
      onPointerEnter={() => setPointerOver(true)}
      onPointerLeave={() => setPointerOver(false)}
    >
      <div className="flex h-full flex-col">
        {headerActions}
        <div className="min-h-0 flex-1">
          <CanvasDensityProvider density={density}>
            <ExplorerApp
              {...shared}
              styling={styling}
              onStylingChange={setStyling}
              defaultPanel={options.defaultPanel ?? null}
              canvasId={canvasId}
              // A click opens the node's card at the node in every density — quiet has no
              // rail, so it is the only way to read a node there; too narrow, nothing opens.
              policies={{ inspect: narrow ? 'none' : 'popover' }}
              {...(expand ? { expand } : {})}
              {...(typeName ? { typeName } : {})}
              {...(menus ? { menus } : {})}
              {...(pickPanels ? { panels: pickPanels } : {})}
            />
          </CanvasDensityProvider>
        </div>
      </div>
    </div>
  );
}

/** Every canvas panel on a board can be maximised, unless its spec says `expandable: false`. */
AppCanvasPanel.expandable = true;
