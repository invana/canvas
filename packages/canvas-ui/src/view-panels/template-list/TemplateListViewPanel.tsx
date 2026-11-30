// TemplateListViewPanel — the node types on a board, each with the structure that draws it.
//
// The Designer's left list: one row per node type — name, the structure template its binding
// names, and how many nodes wear it. Picking a row tells the host (`onPick`); the Template
// panel on the right edits that type. It reads the layer's bindings back from
// `serializeDefinition`, so a Save in the Template panel shows here on the next read.
//
// Like `FindInCanvasViewPanel` it takes a *live* `GraphCanvas`; `@invana/graph` is imported for types only.

import type { GraphCanvas, GraphLayer, NodeTypeBinding } from '@invana/graph';
import { EmptyState, cn } from '@invana/ui';
import { useEffect, useState } from 'react';

export interface TemplateListViewPanelProps {
  /** The live canvas engine. */
  canvas: GraphCanvas | null;
  /** The graph layer whose node types are listed. Default `'graph'`. */
  layerId?: string;
  /** The type shown as picked. Left out, the first type in name order — the one the Template panel opens on. */
  type?: string;
  /** A row was picked. */
  onPick?: (type: string) => void;
  className?: string;
}

/** One row: a node type, its structure, how many nodes use it. */
export interface TemplateRow {
  type: string;
  structure: string;
  count: number;
}

/** The rows of `layer`: every bound or drawn node type, sorted by name. */
export function templateRows(layer: GraphLayer | undefined): TemplateRow[] {
  if (!layer) return [];
  const bindings = ((layer.serializeDefinition() as { nodeTypes?: Record<string, NodeTypeBinding> }).nodeTypes ?? {}) as Record<string, NodeTypeBinding>;
  const counts = new Map<string, number>();
  for (const n of layer.store.nodes()) if (n.type) counts.set(n.type, (counts.get(n.type) ?? 0) + 1);
  const names = new Set<string>([...Object.keys(bindings), ...counts.keys()]);
  return [...names]
    .sort()
    .map((type) => ({ type, structure: bindings[type]?.structure ?? 'circle', count: counts.get(type) ?? 0 }));
}

export function TemplateListViewPanel({ canvas, layerId = 'graph', type, onPick, className }: TemplateListViewPanelProps) {
  const layer = canvas?.layers.get<GraphLayer>(layerId) ?? undefined;
  const [rows, setRows] = useState<TemplateRow[]>(() => templateRows(layer));

  // A canvas update (a Save writes the binding) re-reads the rows.
  useEffect(() => {
    setRows(templateRows(layer));
    if (!canvas) return;
    return canvas.store.view.subscribe(() => setRows(templateRows(layer)));
  }, [canvas, layer]);

  if (rows.length === 0) return <EmptyState title="No node types yet" className={className} />;
  const current = type ?? rows[0]!.type;
  return (
    <ul className={cn('flex flex-col gap-0.5 p-2 text-sm', className)}>
      {rows.map((row) => (
        <li key={row.type}>
          <button
            type="button"
            aria-current={row.type === current}
            onClick={() => onPick?.(row.type)}
            className={cn(
              'hover:bg-accent flex w-full items-baseline gap-2 rounded-md px-2 py-1.5 text-left',
              row.type === current && 'bg-accent',
            )}
          >
            <span className="min-w-0 flex-1 truncate font-medium">{row.type}</span>
            <span className="text-muted-foreground shrink-0 text-xs">{row.structure}</span>
            <span className="text-muted-foreground shrink-0 text-xs tabular-nums">{row.count}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
