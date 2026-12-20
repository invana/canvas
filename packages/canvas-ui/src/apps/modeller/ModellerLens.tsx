/**
 * `<ModellerLens>` — what a World sees of the models, and nothing else: the
 * body of `<ModellerApp variant="lens">`.
 *
 * Each type is a circle filled and ringed in its model's `data.hue`, named by
 * the host's `data.label` (`airport · 1,204`) and sized by its edges in the
 * lens (`degree-size`), laid out by a force layout that settles before it draws. A type the World hides is passed with
 * `data.hidden: true` and no hue: a `muted` ring, dashed; its edges are
 * `type: 'lens.hidden'`, dashed and faint. There are no tools, chrome, frames,
 * menus, selection or minimap. Every node is drawn as `MODELLER_LENS_NODE`,
 * whatever its `type` (a hover preview reads that type). A person pans, zooms with the wheel and, when
 * the host passes `renderNode`, reads a type on hover. The lens counts
 * nothing: every number is in the host's labels.
 *
 * @example
 * ```tsx
 * <ModellerApp variant="lens" data={{
 *   nodes: [
 *     { id: 'airport', type: 'type', data: { label: 'airport · 1,204', hue: 1 } },
 *     { id: 'Source', type: 'type', data: { label: 'Source · hidden', hidden: true } },
 *   ],
 *   edges: [{ id: 'e', source: 'airport', target: 'Source', type: 'lens.hidden' }],
 * }} />
 * ```
 */

import type { FitInsets } from '@invana/canvas';
import {
  BackgroundLayer,
  CanvasThemeSync,
  D3ForceLayout,
  DragPanBehaviour,
  GraphLayer,
  HoverElementPreviewBehaviour,
  LabelCollisionBehaviour,
  NodeCentralityBehaviour,
  type RenderPreference,
  ThemeBehaviour,
  useGraphCanvas,
  WheelZoomBehaviour,
} from '@invana/canvas-react';
import type { GraphCanvas, GraphData, GraphLayer as GraphLayerEngine, GraphNode } from '@invana/graph';
import { type ReactNode, useEffect, useMemo } from 'react';
import { GraphCanvasApp } from '../../shell';
import { MODELLER_LENS, MODELLER_LENS_LAYOUT, MODELLER_LENS_LOOP_EDGE, MODELLER_LENS_NODE, SCHEMA_LAYER } from './presets';

/** A lens of a few small circles opens up to this zoom, so it fills its box as the board draws it. */
const FIT_MAX_ZOOM = 1.8;
/** A lens of many types opens no smaller than this, its names readable, the rest a pan away. */
const FIT_MIN_ZOOM = 0.8;
/** A type's name outranks an edge's label; edge labels tie. */
const LABEL_PRIORITY = (kind: 'node' | 'edge') => (kind === 'node' ? 1 : 0);
/** Node and edge labels in one collision group, so an edge label gives way to a name. */
const ONE_GROUP = { nodes: 'lens', edges: 'lens' };
/** Room around the lens when it is framed, in screen px. */
const FIT_PADDING = 40;
/**
 * The force layout, settled before it draws (`animate: false`). Each type keeps clear of its
 * neighbours' names (`collide`), and a stronger pull to the centre line than across it spreads the
 * lens wide, as its box is.
 */
const FORCE = {
  animate: false,
  link: { distance: 170 },
  charge: { strength: -1600 },
  collide: { radius: 90, iterations: 3 },
  x: { strength: 0.01 },
  y: { strength: 0.05 },
};
/** A circle's radius with no edges, and with the most edges in the lens. */
const MIN_RADIUS = 12;
const MAX_RADIUS = 30;

/** The props `<ModellerApp variant="lens">` passes on. */
export interface ModellerLensProps {
  /** The types the World sees and hides, and their edges; labels carry the host's counts. */
  data: GraphData;
  /** A type on hover. Left out, no preview. */
  renderNode?: (node: GraphNode) => ReactNode;
  /** As `<ModellerApp>`'s: the library's theme (`true`), the host's tokens (`'tokens'`) or none. */
  theme?: boolean | 'tokens';
  preference?: RenderPreference;
  height?: number;
  /** Room the host's own content takes over the lens's edges, kept clear by the fit. */
  fitInsets?: FitInsets;
  onReady?: (canvas: GraphCanvas | null) => void;
}

/** A World's lens: circles in their models' hues, sized by their edges; hidden types dashed. */
export function ModellerLens({ data: given, renderNode, theme = true, preference, height, fitInsets, onReady }: ModellerLensProps) {
  // One look for every type: each node is drawn as the lens's circle, whatever `type` the host gave it;
  // an edge from a type to itself is drawn as a loop above it.
  const data = useMemo<GraphData>(
    () => ({
      ...given,
      nodes: seeded(given).map((n) => (n.type === MODELLER_LENS_NODE ? n : { ...n, type: MODELLER_LENS_NODE })),
      edges: given.edges.map((e) => (e.source === e.target && e.type !== MODELLER_LENS_LOOP_EDGE ? { ...e, type: MODELLER_LENS_LOOP_EDGE } : e)),
    }),
    [given],
  );
  return (
    <GraphCanvasApp
      data={data}
      config={MODELLER_LENS.config}
      bundle={false}
      showHeader={false}
      app={MODELLER_LENS.app}
      {...(onReady ? { onReady } : {})}
      {...(preference !== undefined ? { preference, instanceKey: preference } : {})}
      {...(height !== undefined ? { height } : {})}
    >
      <BackgroundLayer id="background" />
      <GraphLayer id={SCHEMA_LAYER} data={data} />
      {theme !== false ? <ThemeBehaviour id="theme" /> : null}
      {theme === 'tokens' ? <CanvasThemeSync source="tokens" /> : theme ? <CanvasThemeSync source="library" /> : null}
      <DragPanBehaviour id="pan" />
      <WheelZoomBehaviour id="wheel" />
      <NodeCentralityBehaviour id="degree-size" targetLayerId={SCHEMA_LAYER} minSize={MIN_RADIUS} maxSize={MAX_RADIUS} enabled />
      <D3ForceLayout id={MODELLER_LENS_LAYOUT} targetLayerId={SCHEMA_LAYER} fitPadding={null} options={FORCE} />
      <LensFit data={data} insets={fitInsets} />
      {/* Where two labels meet, the type's name stays and the edge's label steps aside. */}
      <LabelCollisionBehaviour id="lens-labels" targetLayerId={SCHEMA_LAYER} prioritise={LABEL_PRIORITY} groups={ONE_GROUP} enabled />
      {renderNode ? (
        <HoverElementPreviewBehaviour id="lens-preview" targetLayerId={SCHEMA_LAYER} renderNode={renderNode} />
      ) : null}
    </GraphCanvasApp>
  );
}

/**
 * Frames the lens each time its layout settles, between `FIT_MIN_ZOOM` and `FIT_MAX_ZOOM`: a lens of three
 * types does not fill its box with giant circles, and one of many opens readable, centred on its busiest
 * type (the one with most edges), the rest a pan away. Renders nothing.
 */
function LensFit({ data, insets }: { data: GraphData; insets: FitInsets | undefined }) {
  const canvas = useGraphCanvas();
  useEffect(() => {
    const layout = canvas.layouts.list().find((l) => l.id === MODELLER_LENS_LAYOUT);
    return layout?.events.on('end', ({ reason }) => {
      if (reason === 'stopped') return;
      canvas.fitView(FIT_PADDING, { maxZoom: FIT_MAX_ZOOM, minZoom: FIT_MIN_ZOOM, ...(insets ? { insets } : {}) });
      if (canvas.camera.scale > FIT_MIN_ZOOM + 0.001) return;
      // At the floor the lens does not fit: show its busiest type, not the middle of the layout.
      const hub = busiest(data);
      const b = hub ? canvas.layers.get<GraphLayerEngine>(SCHEMA_LAYER)?.getRenderer()?.getShapeWorldBounds(hub) : undefined;
      if (b) canvas.camera.centerOn(b.x + b.width / 2, b.y + b.height / 2);
    });
  }, [canvas, data, insets]);
  return null;
}

/** The type with the most edges, or null when the lens has none. */
function busiest(data: GraphData): string | null {
  const degree = new Map<string, number>();
  for (const e of data.edges)
    for (const end of [e.source, e.target]) degree.set(String(end), (degree.get(String(end)) ?? 0) + 1);
  let best: string | null = null;
  for (const [id, n] of degree) if (best === null || n > (degree.get(best) ?? 0)) best = id;
  return best;
}

/** Spacing of the seeds: one column per model, a row per type in it. */
const SEED_COLUMN = 420;
const SEED_ROW = 150;

/**
 * Where each type starts before the force settles it: one column per model (`data.hue`), its types down
 * the column, a hidden type (no hue) in the column of its first neighbour. Seeded this way a model's
 * types stay together, as the board draws them, and fewer edges cross a circle. A node the host placed
 * keeps its position.
 */
function seeded(data: GraphData): GraphNode[] {
  const hueOf = new Map<string, unknown>(data.nodes.map((n) => [String(n.id), (n.data as { hue?: unknown } | undefined)?.hue]));
  const near = (id: string): unknown => {
    for (const e of data.edges) {
      const other = e.source === id ? e.target : e.target === id ? e.source : null;
      if (other != null && hueOf.get(String(other)) !== undefined) return hueOf.get(String(other));
    }
    return undefined;
  };
  const columns = new Map<string, number>();
  const rows = new Map<number, number>();
  return data.nodes.map((n) => {
    if (n.position) return n;
    const key = String(hueOf.get(String(n.id)) ?? near(String(n.id)) ?? '');
    if (!columns.has(key)) columns.set(key, columns.size);
    const column = columns.get(key) as number;
    const row = rows.get(column) ?? 0;
    rows.set(column, row + 1);
    // Rows alternate either side of the centre line, so a column grows both ways.
    const y = (row % 2 === 0 ? 1 : -1) * Math.ceil(row / 2) * SEED_ROW;
    return { ...n, position: { x: column * SEED_COLUMN, y } };
  });
}
