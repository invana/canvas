/**
 * `<LaneMapApp>` — a graph read left to right in titled **lanes**: every node
 * pinned to its lane's column, each edge drawn by its type, and one node
 * selected lights its path and dims the rest.
 *
 * ```tsx
 * <LaneMapApp
 *   lanes={[{ key: 'source', title: 'SOURCES' }, { key: 'sink', title: 'SINKS' }]}
 *   nodes={[{ id: 'a', lane: 'source', title: 'orders', subtitle: 'table', hue: 1 }, …]}
 *   edges={[{ id: 'e1', source: 'a', target: 'b', type: 'feeds' }]}
 *   edgeTypes={{ feeds: { strokeColor: 0x2563eb, strokeWidth: 1.25 } }}
 *   legend={[{ type: 'feeds', label: 'Feeds' }]}
 *   selectedId={selected}
 *   onSelect={setSelected}
 * />
 * ```
 *
 * | Piece | Engine part |
 * |---|---|
 * | columns | `ElkLayout`'s `partition` over `data.lane` |
 * | bands and titles | `LanesLayer` behind the graph |
 * | edge looks | `GraphLayer`'s `edgeTypes` |
 * | the path | `FocusBehaviour`: the path is focused, everything else dimmed |
 *
 * **The path.** By default a node's path is every node it reaches and every
 * node that reaches it, following the edges' direction. A host whose path means
 * something else passes `pathOf`.
 *
 * **Colours.** A card's hue is a categorical slot or the theme accent, so the
 * cards follow the theme. Edge colours are the host's `edgeTypes` — a host
 * that reads them off its theme passes new ones on a theme change and the
 * board restyles in place.
 */

import type { CanvasConfig } from '@invana/canvas';
import {
  BackgroundLayer,
  CanvasThemeSync,
  ClickSelectBehaviour,
  DragPanBehaviour,
  FocusBehaviour,
  GraphLayer,
  LanesLayer,
  TextResolutionLODBehaviour,
  ThemeBehaviour,
  WheelZoomBehaviour,
} from '@invana/canvas-react';
import { ElkLayout } from '@invana/canvas-react/elk';
import type { ClickSelectBehaviour as ClickSelect, EdgeStyle, GraphCanvas, GraphData, Lane } from '@invana/graph';
import { Legend, LegendItem } from '@invana/ui';
import { type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { GraphCanvasApp } from '../../shell';
import {
  LANE_CARD,
  LANE_CARD_STRUCTURE,
  LANE_MAP_EDGE_STYLE,
  LANE_MAP_LAYER,
  LANE_MAP_LAYOUT,
  LANE_MAP_NODE_TYPES,
  laneMapConfig,
} from './presets';

/** One node: the lane it sits in, and what its card says. */
export interface LaneMapNode {
  id: string;
  /** A {@link Lane.key}. */
  lane: string;
  title: string;
  subtitle?: string;
  /** The card's colour: a categorical slot (`1`…`8`), or `'accent'`. Default `1`. */
  hue?: number | 'accent';
}

/** One edge, drawn by its `type`'s style. */
export interface LaneMapEdge {
  id: string;
  source: string;
  target: string;
  /** A key of the board's `edgeTypes`. */
  type: string;
}

/** One legend key: an edge type and what it means. */
export interface LaneMapLegendKey {
  type: string;
  label: string;
}

export interface LaneMapAppProps {
  /** The lanes, left to right. */
  lanes: readonly Lane[];
  nodes: readonly LaneMapNode[];
  edges: readonly LaneMapEdge[];
  /** Each edge type's look. Keep the reference stable; a new one restyles in place. */
  edgeTypes: Readonly<Record<string, Partial<EdgeStyle>>>;
  /** The strip along the bottom: one key per edge type, its swatch drawn from `edgeTypes`. */
  legend?: readonly LaneMapLegendKey[];
  /** Lane band and title colour, `0xRRGGBB`. */
  laneColor?: number;
  /** The selected node; `null` clears the path. */
  selectedId?: string | null;
  /** A node was clicked (`id`) or the empty canvas was (`null`). */
  onSelect?: (id: string | null) => void;
  /** The node ids lit when `id` is selected. Default: every node `id` reaches and every node that reaches it. */
  pathOf?: (id: string) => readonly string[];
  /** Shown in place of a board with no nodes. */
  emptyHint?: string;
  /** `true` themes from the library, `'tokens'` from the host page's CSS tokens, `false` leaves it to the host. Default `true`. */
  theme?: boolean | 'tokens';
  /** For a host that gives no height of its own; default fills the parent. */
  height?: number;
  onReady?: (canvas: GraphCanvas | null) => void;
  /** Rendered inside the canvas, after the board's own pieces. */
  children?: ReactNode;
}

const FIT = { padding: 48, maxZoom: 1 };

const hex = (n: number) => `#${n.toString(16).padStart(6, '0')}`;

/** Every node `id` reaches, and every node that reaches it, along the edges' direction. */
function closure(id: string, edges: readonly LaneMapEdge[]): string[] {
  const out = new Map<string, string[]>();
  const into = new Map<string, string[]>();
  for (const e of edges) {
    (out.get(e.source) ?? out.set(e.source, []).get(e.source)!).push(e.target);
    (into.get(e.target) ?? into.set(e.target, []).get(e.target)!).push(e.source);
  }
  const seen = new Set([id]);
  for (const step of [out, into]) {
    const queue = [id];
    while (queue.length > 0) {
      for (const next of step.get(queue.pop()!) ?? []) {
        if (seen.has(next)) continue;
        seen.add(next);
        queue.push(next);
      }
    }
  }
  return [...seen];
}

export function LaneMapApp({
  lanes,
  nodes,
  edges,
  edgeTypes,
  legend,
  laneColor,
  selectedId = null,
  onSelect,
  pathOf,
  emptyHint = 'Nothing to draw yet.',
  theme = true,
  height,
  onReady: onReadyProp,
  children,
}: LaneMapAppProps) {
  const [canvas, setCanvas] = useState<GraphCanvas | null>(null);
  const lanesKey = JSON.stringify(lanes);
  const config = useMemo(() => laneMapConfig(lanes), [lanesKey]); // eslint-disable-line react-hooks/exhaustive-deps
  const data = useMemo<GraphData>(
    () => ({
      nodes: nodes.map((n) => ({
        id: n.id,
        type: LANE_CARD,
        data: { lane: n.lane, title: n.title, hue: n.hue ?? 1, ...(n.subtitle ? { subtitle: n.subtitle } : {}) },
      })),
      edges: edges.map((e) => ({ id: e.id, source: e.source, target: e.target, type: e.type })),
    }),
    [nodes, edges],
  );

  // The layer mounts on the first `edgeTypes`; a new one (a theme change) restyles in place.
  const [mountEdgeTypes] = useState(edgeTypes);
  const applied = useRef(edgeTypes);
  useEffect(() => {
    if (!canvas || edgeTypes === applied.current) return;
    applied.current = edgeTypes;
    canvas.update({ layers: { [LANE_MAP_LAYER]: { edgeTypes } } } as unknown as Partial<CanvasConfig>);
  }, [canvas, edgeTypes]);

  // Every settled run is framed, capped at 100%.
  useEffect(() => {
    if (!canvas) return;
    return canvas.events.on('layout:run:end', ({ reason }) => {
      if (reason === 'settled') requestAnimationFrame(() => canvas.fitView(FIT.padding, { maxZoom: FIT.maxZoom }));
    });
  }, [canvas]);

  const selectRef = useRef(onSelect);
  selectRef.current = onSelect;
  const selectedRef = useRef(selectedId);
  selectedRef.current = selectedId;
  useEffect(() => {
    const select = canvas?.behaviours.get<ClickSelect>('click-select');
    if (!select) return;
    return select.events.on('selection:change', (snapshot) => {
      const next = snapshot.shapeIds.length === 1 ? (snapshot.shapeIds[0] as string) : null;
      if (next !== selectedRef.current) selectRef.current?.(next);
    });
  }, [canvas]);

  // The selection drives both the select ring and the lit path.
  const pathRef = useRef(pathOf);
  pathRef.current = pathOf;
  useEffect(() => {
    if (!canvas) return;
    const select = canvas.behaviours.get<ClickSelect>('click-select');
    if (!selectedId || !canvas.layers.get(LANE_MAP_LAYER)) {
      select?.clearSelection();
      canvas.store.actions.focus.clear();
      return;
    }
    select?.select(selectedId, 'shape');
    canvas.store.actions.focus.set(pathRef.current?.(selectedId) ?? closure(selectedId, edges), true);
  }, [canvas, selectedId, edges]);

  const onReady = useCallback(
    (c: GraphCanvas | null) => {
      setCanvas(c);
      onReadyProp?.(c);
    },
    [onReadyProp],
  );

  if (nodes.length === 0) {
    return <div className="flex h-full w-full items-center justify-center p-6 text-center text-muted-foreground">{emptyHint}</div>;
  }

  return (
    <div className={height === undefined ? 'relative h-full w-full' : 'relative w-full'}>
      <GraphCanvasApp
        data={data}
        config={config}
        onReady={onReady}
        bundle={false}
        showHeader={false}
        showFooter={false}
        {...(height !== undefined ? { height } : {})}
      >
        <BackgroundLayer id="background" />
        <LanesLayer graphLayerId={LANE_MAP_LAYER} laneBy="data.lane" lanes={lanes} {...(laneColor !== undefined ? { color: laneColor } : {})} />
        <GraphLayer
          id={LANE_MAP_LAYER}
          data={data}
          edge={{ style: LANE_MAP_EDGE_STYLE }}
          nodeStructureTemplates={{ [LANE_CARD]: LANE_CARD_STRUCTURE }}
          nodeTypes={LANE_MAP_NODE_TYPES}
          edgeTypes={mountEdgeTypes}
        />
        {theme !== false ? <ThemeBehaviour id="theme" /> : null}
        {theme === 'tokens' ? <CanvasThemeSync source="tokens" /> : theme ? <CanvasThemeSync source="library" /> : null}
        <DragPanBehaviour id="pan" />
        <WheelZoomBehaviour id="wheel" />
        <ClickSelectBehaviour id="click-select" targetLayerId={LANE_MAP_LAYER} />
        {/* A state with no look: the path keeps its own colours, the rest dims. */}
        <FocusBehaviour id="focus" targetLayerId={LANE_MAP_LAYER} focusState="on-path" />
        {/* The board's own run fits, capped at 100%; the layout's uncapped fit stays off. */}
        <ElkLayout id={LANE_MAP_LAYOUT} targetLayerId={LANE_MAP_LAYER} fitPadding={null} />
        <TextResolutionLODBehaviour id="label-resolution" targetLayerId={LANE_MAP_LAYER} />
        {legend && legend.length > 0 ? (
          <div className="pointer-events-none absolute bottom-2 left-2 rounded-sm border border-border bg-card/90 px-2 py-1.5 backdrop-blur">
            <Legend className="text-muted-foreground">
              {legend.map((key) => {
                const style = edgeTypes[key.type];
                const dashed = !!style?.strokeDashArray && style.strokeDashArray.some((v) => v > 0);
                return (
                  <LegendItem
                    key={key.type}
                    kind={dashed ? 'dashed' : 'line'}
                    color={typeof style?.strokeColor === 'number' ? hex(style.strokeColor) : 'var(--muted-foreground)'}
                    label={key.label}
                  />
                );
              })}
            </Legend>
          </div>
        ) : null}
        {children}
      </GraphCanvasApp>
    </div>
  );
}
