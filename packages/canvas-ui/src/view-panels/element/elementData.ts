// What every size of the element card reads: the element an id names, and how its
// values, title and relationships are put into words.

import { isAnnotationElement } from '@invana/graph';
import type { Canvas } from '@invana/canvas';
import type { GraphCanvas, GraphEdge, GraphLayer, GraphNode } from '@invana/graph';
import { useEffect, useMemo, useState } from 'react';

import { displayNameOf, labelOfEdge } from '../element-display';

/** The element an id names: a node, an edge, or nothing. */
export type ResolvedElement = { kind: 'node'; node: GraphNode } | { kind: 'edge'; edge: GraphEdge } | null;

/**
 * Whether node `nodeId` is in layer `layerId`'s pinned set
 * (`view.definition.pinned`), kept current as the set changes — a pin made with
 * *P*, the node menu or another card. Null-safe: with no canvas, or no node, it
 * is `false` (the card may render before its canvas is ready, where the command
 * hooks would throw).
 */
export function usePinnedNode(canvas: Canvas | GraphCanvas | null, layerId: string, nodeId: string | null): boolean {
  const [pinned, setPinned] = useState(() => isPinned(canvas, layerId, nodeId));
  useEffect(() => {
    const read = (): void => setPinned(isPinned(canvas, layerId, nodeId));
    read();
    if (!canvas) return;
    return canvas.store.view.subscribe(read);
  }, [canvas, layerId, nodeId]);
  return pinned;
}

/** Whether `nodeId` is in layer `layerId`'s pinned set right now. */
function isPinned(canvas: Canvas | GraphCanvas | null, layerId: string, nodeId: string | null): boolean {
  return !!canvas && !!nodeId && (canvas.store.view.getState().definition.pinned?.[layerId] ?? []).includes(nodeId);
}

/**
 * The node or edge `id` names in `layerId`, kept current: the store is mutable, so
 * a rename changes no dependency and a plain memo would never re-run. Resolves to
 * `null` for an id that is gone — a node can be removed while it is still the click
 * target, and a blank card would read as "this element has no data".
 */
export function useResolvedElement(
  canvas: Canvas | GraphCanvas | null,
  layerId: string,
  id: string | null,
): { layer: GraphLayer | undefined; store: GraphLayer['store'] | undefined; resolved: ResolvedElement } {
  const layer = canvas?.layers.get<GraphLayer>(layerId) ?? undefined;
  const store = layer?.store;
  const inspectedId = id;

  // A revision counter bumped (coalesced per frame) whenever the layer's data
  // changes — `GraphStore` is mutable, so a rename changes no dependency and a
  // plain memo would never re-run. Only `update` / `remove` matter here.
  const [dataRev, setDataRev] = useState(0);
  useEffect(() => {
    if (!store) return;
    let frame = 0;
    const schedule = (): void => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        setDataRev((r) => r + 1);
      });
    };
    const unsubs = [
      store.events.on('node:update', schedule),
      store.events.on('node:remove', schedule),
      store.events.on('edge:update', schedule),
      store.events.on('edge:remove', schedule),
    ];
    return () => {
      if (frame) cancelAnimationFrame(frame);
      for (const off of unsubs) off();
    };
  }, [store]);

  // Resolve the id to a node, an edge, or nothing. An id that resolves to nothing
  // is reported as such rather than rendered blank — a node can be removed while
  // it is still the click target, and a blank card would read as "this element has
  // no data".
  const resolved = useMemo<ResolvedElement>(() => {
    if (!inspectedId || !store) return null;
    const node = store.getNode(inspectedId);
    if (node) return { kind: 'node' as const, node };
    const edge = store.getEdge(inspectedId);
    if (edge) return { kind: 'edge' as const, edge };
    return null;
    // `dataRev` is a deliberate dependency — the store is mutable (see above).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inspectedId, store, dataRev]);


  return { layer, store, resolved };
}

/**
 * A property value as display text. `GraphNode.data` is `unknown` user payload, so
 * an object must be stringified rather than coerced — `String({})` is
 * `[object Object]`, which tells the reader nothing about their own data.
 * Returns `null` for absent values, which render as a muted dash.
 */
export function formatValue(v: unknown): string | null {
  if (v === null || v === undefined) return null;
  if (typeof v === 'string') return v;
  if (typeof v === 'number' || typeof v === 'boolean' || typeof v === 'bigint') return String(v);
  try {
    return JSON.stringify(v) ?? String(v);
  } catch {
    // Cyclic or otherwise unserialisable — say so rather than throwing inside render.
    return String(v);
  }
}


/** A relationship is named by its ends — `LHR → JFK`; a node by its display name. */
export function elementTitle(
  resolved: { kind: 'node'; node: GraphNode } | { kind: 'edge'; edge: GraphEdge },
  store: GraphLayer['store'] | undefined,
): string {
  if (resolved.kind === 'node') return displayNameOf(resolved.node);
  const name = (id: string) => {
    const n = store?.getNode(id);
    return n ? displayNameOf(n) : id;
  };
  return `${name(resolved.edge.source)} → ${name(resolved.edge.target)}`;
}

/** A node's drawn relationships, grouped by direction and type, out first. */
export function relationshipsOf(
  store: GraphLayer['store'],
  id: string,
): Array<{ dir: 'out' | 'in'; type: string; names: string[] }> {
  const groups = new Map<string, { dir: 'out' | 'in'; type: string; names: string[] }>();
  for (const e of store.edges()) {
    if (isAnnotationElement(e)) continue;
    const dir = e.source === id ? 'out' : e.target === id ? 'in' : null;
    if (!dir) continue;
    const other = store.getNode(dir === 'out' ? e.target : e.source);
    const type = labelOfEdge(e);
    const k = dir + ':' + type;
    if (!groups.has(k)) groups.set(k, { dir, type, names: [] });
    groups.get(k)!.names.push(other ? displayNameOf(other) : dir === 'out' ? e.target : e.source);
  }
  return [...groups.values()].sort((a, b) => (a.dir === b.dir ? a.type.localeCompare(b.type) : a.dir === 'out' ? -1 : 1));
}
