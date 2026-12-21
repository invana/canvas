// PinnedViewPanel — the nodes the user pinned, and the two acts that go with them.
//
// The rail's **Pinned** panel over the board's pinned set (`view.definition.pinned`,
// which the `graph.pin` command writes; saved with the board, never a position
// lock): each pinned node in the data is a row — name, type — that frames it when
// clicked, and its pin button unpins it (`graph.pin` on that node). The head holds
// **Show all pinned** (`graph.fitPinned`: the camera fits the pinned nodes) and
// **Only pinned** (`graph.onlyPinned`: everything else dims). Both are commands,
// so a menu, a key or a story drives the same thing.
//
// Like `FindInCanvasViewPanel` it takes a *live* `GraphCanvas` and reads its
// `GraphLayer` store; `@invana/graph` is imported for types only.

import type { GraphCanvas, GraphLayer, GraphNode } from '@invana/graph';
import { Button, EmptyState, cn } from '@invana/ui';
import { useCommandStates } from '@invana/canvas-react';
import { Crosshair, Pin, PinOff } from 'lucide-react';
import { useEffect, useState } from 'react';

import { displayNameOf, labelOfNode } from '../element-display';

export interface PinnedViewPanelProps {
  /** The live canvas engine; `null` until it is ready (the panel says so meanwhile). */
  canvas: GraphCanvas | null;
  /** The graph layer whose pinned nodes this lists. Default `'graph'`. */
  layerId?: string;
  /** Minimum zoom a row click zooms in to. Default `2`. */
  focusZoom?: number;
  className?: string;
}

/** The pinned nodes of `layer` that are in the data, in the order they were pinned. */
function pinnedNodes(canvas: GraphCanvas, layer: GraphLayer): GraphNode[] {
  const out: GraphNode[] = [];
  for (const id of canvas.store.view.getState().definition.pinned?.[layer.id] ?? []) {
    const node = layer.store.getNode(id);
    if (node) out.push(node);
  }
  return out;
}

/**
 * The pinned nodes of a graph layer, with *Show all pinned* and *Only pinned*.
 * Until `canvas` is ready, or when it has no layer `layerId`, it says there is
 * no graph here — a region renders its content before the engine exists, and
 * the command hooks below need a live canvas.
 */
export function PinnedViewPanel({ canvas, layerId = 'graph', ...rest }: PinnedViewPanelProps) {
  const layer = canvas?.layers.get<GraphLayer>(layerId) ?? undefined;
  if (!canvas || !layer) return <EmptyState title="No graph here" description="Pinned nodes need a graph layer." />;
  return <PinnedBody canvas={canvas} layer={layer} layerId={layerId} {...rest} />;
}

interface PinnedBodyProps extends Omit<PinnedViewPanelProps, 'canvas'> {
  canvas: GraphCanvas;
  layer: GraphLayer;
  layerId: string;
}

/** The panel once the canvas and its graph layer exist. */
function PinnedBody({ canvas, layer, layerId, focusZoom = 2, className }: PinnedBodyProps) {
  const store = layer.store;
  const [nodes, setNodes] = useState<GraphNode[]>(() => pinnedNodes(canvas, layer));
  const args = { layerId };
  const { states, run } = useCommandStates(
    [
      { command: 'graph.fitPinned', args },
      { command: 'graph.onlyPinned', args },
    ],
    canvas,
  );
  const [fit, only] = states;

  // Follow the set and the data: a pin, an unpin, a node leaving or returning —
  // coalesced to one read per frame.
  useEffect(() => {
    let frame = 0;
    const recompute = (): void => setNodes(pinnedNodes(canvas, layer));
    const schedule = (): void => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        recompute();
      });
    };
    recompute();
    const offs = [
      store.events.on('node:add', schedule),
      store.events.on('node:remove', schedule),
      canvas.store.view.subscribe(schedule),
    ];
    return () => {
      if (frame) cancelAnimationFrame(frame);
      for (const off of offs) off();
    };
  }, [canvas, store, layer]);

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          disabled={!fit?.enabled}
          onClick={() => run('graph.fitPinned', args)}
          className="gap-1.5 [&_svg]:size-3.5"
        >
          <Crosshair /> Show all pinned
        </Button>
        <Button
          variant={only?.active ? 'default' : 'outline'}
          size="sm"
          aria-pressed={only?.active ?? false}
          onClick={() => run('graph.onlyPinned', args)}
          className="gap-1.5 [&_svg]:size-3.5"
        >
          <Pin /> Only pinned
        </Button>
      </div>
      {nodes.length === 0 ? (
        <EmptyState title="Nothing pinned" description="Right-click a node and choose Pin, or press P, to keep it here." />
      ) : (
        <ul className="flex flex-col">
          {nodes.map((node) => (
            <li key={node.id} className="hover:bg-muted flex items-center gap-1 rounded-md pr-1">
              <button
                type="button"
                onClick={() => layer.focusNode(node.id, { zoom: focusZoom })}
                className="flex min-w-0 flex-1 flex-col items-start px-2 py-1.5 text-left"
              >
                <span className="w-full truncate text-sm">{displayNameOf(node)}</span>
                <span className="text-muted-foreground text-xs">{labelOfNode(node)}</span>
              </button>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label={`Unpin ${displayNameOf(node)}`}
                onClick={() => run('graph.pin', { layerId, target: { kind: 'node', id: node.id } })}
              >
                <PinOff />
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
